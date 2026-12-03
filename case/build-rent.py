# Живая главная Sintara Rent для страницы кейса: собирает D:\Project\Coding\auto-crm-dashboard в case/rent,
# переводит пути картинок из «/assets/…» в относительные (работает из подпапки сайта)
# и добавляет режим ?still — экран сразу готовый, без повторной анимации появления.
# Запуск: python case/build-rent.py
import pathlib, re, subprocess
src = pathlib.Path(r'D:\Project\Coding\auto-crm-dashboard')
out = pathlib.Path(__file__).parent / 'rent'
subprocess.run(f'npx vite build --base=./ --outDir "{out}" --emptyOutDir', cwd=src, shell=True, check=True)
for js in (out / 'assets').glob('*.js'):
    s = js.read_text(encoding='utf-8')
    t = s.replace('"/assets/', '"./assets/').replace('`/assets/', '`./assets/').replace("'/assets/", "'./assets/").replace('url(/assets/', 'url(./assets/')
    t = re.sub(r'(\w+)=\{played:!1\}', lambda m: m.group(1) + '={played:/[?&]still/.test(location.search)}', t)
    if t != s:
        js.write_text(t, encoding='utf-8')
        print('fixed:', js.name)
# экраны на сайте — только по-английски: переводчик интерфейса из копии CRM для роликов (sintara-rent-crm-en)
import shutil
shutil.copy(r'D:\Project\Coding\sintara-rent-crm-en\public\en-overlay.js', out / 'en-overlay.js')
idx = out / 'index.html'; h = idx.read_text(encoding='utf-8')
if 'en-overlay.js' not in h: idx.write_text(h.replace('</body>', '<script src="../en-rent.js"></script><script src="./en-overlay.js"></script></body>'), encoding='utf-8')
