import { BASE } from '@/lib';

export default function Root({ lang, className = 'typo-a font-1', eye = true, children }) {
  return (
    <html lang={lang} className={className} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: 'document.documentElement.classList.add("js")' }} />
        {eye && <link rel="preload" as="image" href={BASE + '/img/eye-frames.webp'} />}
        <link rel="icon" href={BASE + '/img/logo-mark.png'} />
      </head>
      <body>{children}</body>
    </html>
  );
}
