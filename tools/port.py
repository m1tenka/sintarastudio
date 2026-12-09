# Переносит разметку старых страниц (../site/*.html) в JSX один в один: python tools/port.py
# Картинки → next/image с размерами из файла. Скрипты страниц не переносит — они в legacy/ и Boot.jsx.
import json, re, pathlib
from html.parser import HTMLParser
from PIL import Image as PIL

HERE = pathlib.Path(__file__).resolve().parent.parent
SITE = HERE.parent / 'site'
BLOCK = {'section', 'div', 'header', 'main', 'nav', 'ul', 'ol', 'li', 'figure', 'p', 'h1', 'h2', 'h3', 'form', 'footer', 'dialog', 'table', 'thead', 'tbody', 'tr', 'dl', 'dt', 'dd', 'label', 'canvas', 'iframe', 'video', 'svg', 'button', 'textarea', 'input', 'a'}
VOID = {'img', 'br', 'input', 'hr', 'source', 'meta', 'link', 'wbr', 'area', 'col', 'embed', 'track'}
REN = {'class': 'className', 'for': 'htmlFor', 'tabindex': 'tabIndex', 'autocomplete': 'autoComplete', 'novalidate': 'noValidate',
       'playsinline': 'playsInline', 'viewbox': 'viewBox', 'readonly': 'readOnly', 'maxlength': 'maxLength', 'colspan': 'colSpan',
       'rowspan': 'rowSpan', 'crossorigin': 'crossOrigin', 'srcset': 'srcSet', 'enterkeyhint': 'enterKeyHint', 'inputmode': 'inputMode'}
SVG_ATTR = re.compile(r'^(stroke|fill|clip|font|text|stop|stroke)-')

def camel(k):
    return k if k.startswith('--') else re.sub(r'-([a-z])', lambda m: m[1].upper(), k[1:].capitalize() if k.startswith('-') else k)

def style_obj(s):
    out = {}
    for part in re.split(r';(?![^(]*\))', s):
        if ':' in part:
            k, v = part.split(':', 1)
            out[camel(k.strip().lower() if not k.strip().startswith('--') else k.strip())] = v.strip()
    return '{' + json.dumps(out, ensure_ascii=False) + '}'

def js(s): return '{' + json.dumps(s, ensure_ascii=False) + '}'

class P(HTMLParser):
    def __init__(s, eager):
        super().__init__(convert_charrefs=True); s.out = []; s.skip = 0; s.imgs = 0; s.eager = eager; s.depth = 2
    def nl(s, tag):  # перенос строки между тегами JSX не даёт пробела — настоящие пробелы идут строками {"..."}
        return chr(10) + '  ' * s.depth if tag in BLOCK else ''
    def attrs(s, tag, attrs):
        a = []
        for k, v in attrs:
            if tag == 'img' and k in ('width', 'height', 'loading', 'decoding'): continue
            name = REN.get(k, k)
            if SVG_ATTR.match(k): name = camel(k)
            if v is None: a.append(name); continue
            if k == 'style': a.append(f'{name}={style_obj(v)}'); continue
            a.append(f'{name}={json.dumps(v, ensure_ascii=False)}' if '{' not in v else f'{name}={js(v)}')
        return a
    def img(s, attrs):
        d = dict(attrs); src = d['src']; path = SITE / src.split('?')[0]
        w, h = (int(d['width']), int(d['height'])) if d.get('width') else PIL.open(path).size
        a = s.attrs('img', [(k, v) for k, v in attrs if k != 'src'])
        a += [f'src={{BASE + {json.dumps("/" + src)}}}', f'width={{{w}}}', f'height={{{h}}}', 'data-sz']
        s.imgs += 1
        if s.eager and s.imgs == 1 or d.get('loading') == 'eager': a.append('priority')
        elif 'decoding' in d: a.append('decoding="async"')
        return '<Image ' + ' '.join(a) + ' />'
    def handle_starttag(s, tag, attrs, end=False):
        if s.skip or tag == 'script': s.skip += tag == 'script'; return
        if tag == 'img': s.out.append(s.nl('div') + s.img(attrs)); return
        a = s.attrs(tag, attrs)
        t = {'lineargradient': 'linearGradient', 'clippath': 'clipPath'}.get(tag, tag)
        s.out.append(s.nl(tag) + f'<{t}{" " + " ".join(a) if a else ""}' + (' />' if tag in VOID or end else '>'))
        if tag in BLOCK and not (tag in VOID or end): s.depth += 1
    def handle_startendtag(s, tag, attrs): s.handle_starttag(tag, attrs, True)
    def handle_endtag(s, tag):
        if tag == 'script': s.skip -= 1; return
        if s.skip or tag in VOID: return
        if tag in BLOCK: s.depth -= 1
        s.out.append(f'</{ {"lineargradient": "linearGradient", "clippath": "clipPath"}.get(tag, tag) }>')
    def handle_data(s, d):
        if s.skip or not d: return
        s.out.append(d if re.fullmatch(r'[^{}<>&\n]*', d) and d.strip() == d and d else js(d))

def body(file, eager):
    html = (SITE / file).read_text(encoding='utf-8')
    inner = re.search(r'<body>(.*)</body>', html, re.S)[1]
    inner = re.sub(r'<!--.*?-->', '', inner, flags=re.S)
    p = P(eager); p.feed(inner); return ''.join(p.out).strip()

PAGES = {  # файл: (папка маршрута, страница для Boot, заголовок берём из <title>)
    'index.html': ('app/(en)', 'en'),
    'ru.html': ('app/(ru)/ru', 'ru'),
    'projects.html': ('app/(case)/projects', 'projects'),
    'case-sintara-rent.html': ('app/(case)/case-sintara-rent', 'case-rent'),
    'case-logistics.html': ('app/(case)/case-logistics', 'case-logistics'),
    'case-sklad.html': ('app/(case)/case-sklad', 'case-sklad'),
}
for file, (route, page) in PAGES.items():
    html = (SITE / file).read_text(encoding='utf-8')
    title = re.search(r'<title>(.*?)</title>', html)[1]
    jsx = body(file, eager=page not in ('en', 'ru'))
    d = HERE / route; d.mkdir(parents=True, exist_ok=True)
    (d / 'page.jsx').write_text(f'''// Разметка перенесена из ../site/{file} генератором tools/port.py
import Image from 'next/image';
import {{ BASE }} from '@/lib';
import Boot from '@/components/Boot';

export const metadata = {{ title: {json.dumps(title, ensure_ascii=False)} }};

export default function Page() {{
  return (<>
    {jsx}
    <Boot page="{page}" />
</>);
}}
''', encoding='utf-8')
    print(file, '->', route)
