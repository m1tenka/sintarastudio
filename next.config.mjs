// BASE_PATH=/sintarastudio для выкладки на m1tenka.github.io/sintarastudio
const base = process.env.BASE_PATH || '';
export default {
  output: 'export',
  // адреса как у старого сайта: ru.html, projects.html, case-*.html
  trailingSlash: false,
  basePath: base,
  env: { NEXT_PUBLIC_BASE: base },
  images: { unoptimized: true },
  reactStrictMode: false,
};
