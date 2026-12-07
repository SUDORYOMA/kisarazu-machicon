// ビルド後処理：ブログの各 URL に対応する HTML を out/ に生成する。
//
// GitHub Pages は存在しないパスを 404.html（ステータス 404）で返すため、SPA のままだと
// /blog/xxx が検索エンジンに「404 ページ」として扱われる。記事ごとに index.html を置き、
// title / description / canonical / OGP をその記事の値に差し替えておくことで 200 で返し、
// シェア時のプレビューも記事のものになる。React は同じバンドルをそのまま読み込んで動く。
import { readdirSync, readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

const SITE_URL = "https://kazusacon.com";
const OUT = process.env.OUT_DIR ?? "out";
const CONTENT = "src/content/blog";

const escapeHtml = (s) =>
  s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

function parseFrontmatter(raw) {
  const m = raw.match(/^---\r?\n([\s\S]*?)\r?\n---/);
  const meta = {};
  if (!m) return meta;
  for (const line of m[1].split(/\r?\n/)) {
    const i = line.indexOf(":");
    if (i === -1) continue;
    meta[line.slice(0, i).trim()] = line.slice(i + 1).trim().replace(/^["']|["']$/g, "");
  }
  return meta;
}

const posts = readdirSync(CONTENT)
  .filter((f) => f.endsWith(".md"))
  .map((f) => ({ slug: f.replace(/\.md$/, ""), ...parseFrontmatter(readFileSync(join(CONTENT, f), "utf8")) }))
  .sort((a, b) => (a.date < b.date ? 1 : -1));

const template = readFileSync(join(OUT, "index.html"), "utf8");

function pageHtml({ title, description, path, image }) {
  const url = `${SITE_URL}${path}`;
  const t = escapeHtml(title);
  const d = escapeHtml(description);
  let html = template;
  if (image) {
    const img = `${SITE_URL}${image}`;
    html = html
      .replace(/(<meta property="og:image" content=")[^"]*(")/, `$1${img}$2`)
      .replace(/(<meta property="og:image:width" content=")[^"]*(")/, `$11200$2`)
      .replace(/(<meta property="og:image:height" content=")[^"]*(")/, `$1675$2`)
      .replace(/(<meta name="twitter:image" content=")[^"]*(")/, `$1${img}$2`);
  }
  return html
    .replace(/<title>[^<]*<\/title>/, `<title>${t}</title>`)
    .replace(/(<meta name="description" content=")[^"]*(")/, `$1${d}$2`)
    .replace(/(<link rel="canonical" href=")[^"]*(")/, `$1${url}$2`)
    .replace(/(<meta property="og:title" content=")[^"]*(")/, `$1${t}$2`)
    .replace(/(<meta property="og:description" content=")[^"]*(")/, `$1${d}$2`)
    .replace(/(<meta property="og:url" content=")[^"]*(")/, `$1${url}$2`)
    .replace(/(<meta name="twitter:title" content=")[^"]*(")/, `$1${t}$2`)
    .replace(/(<meta name="twitter:description" content=")[^"]*(")/, `$1${d}$2`);
}

function write(path, html) {
  const dir = join(OUT, path);
  mkdirSync(dir, { recursive: true });
  writeFileSync(join(dir, "index.html"), html);
}

// /blog
write("blog", pageHtml({
  title: "ブログ・お知らせ｜木更津街コン",
  description: "木更津街コンの開催レポート、次回イベントのご案内、初めて参加する方向けの情報をお届けします。",
  path: "/blog",
}));

// /privacy
write("privacy", pageHtml({
  title: "プライバシーポリシー｜木更津街コン",
  description: "木更津街コン（株式会社SIXMATE）における個人情報の取り扱いについて。取得する情報、利用目的、第三者提供、お問い合わせ窓口を記載しています。",
  path: "/privacy",
}));

// /preview（試作の確認用。検索には出さない。採用が決まったら消す）
write("preview", pageHtml({
  title: "試作：当日の3時間｜木更津街コン",
  description: "試作ページです。",
  path: "/preview",
}).replace("</head>", '  <meta name="robots" content="noindex,nofollow">\n  </head>'));

// /blog/<slug>
for (const p of posts) {
  write(`blog/${p.slug}`, pageHtml({
    title: `${p.title}｜木更津街コン`,
    description: p.excerpt ?? "",
    path: `/blog/${p.slug}`,
    image: p.thumbnail,
  }));
}

// sitemap.xml（トップ＋ブログ一覧＋各記事）
const today = new Date().toISOString().slice(0, 10);
const urls = [
  { loc: `${SITE_URL}/`, lastmod: today, changefreq: "weekly", priority: "1.0" },
  { loc: `${SITE_URL}/blog`, lastmod: posts[0]?.date ?? today, changefreq: "weekly", priority: "0.7" },
  { loc: `${SITE_URL}/privacy`, lastmod: today, changefreq: "yearly", priority: "0.3" },
  ...posts.map((p) => ({ loc: `${SITE_URL}/blog/${p.slug}`, lastmod: p.date, changefreq: "monthly", priority: "0.6" })),
];
writeFileSync(
  join(OUT, "sitemap.xml"),
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n` +
    urls.map((u) => `  <url>\n    <loc>${u.loc}</loc>\n    <lastmod>${u.lastmod}</lastmod>\n    <changefreq>${u.changefreq}</changefreq>\n    <priority>${u.priority}</priority>\n  </url>`).join("\n") +
    `\n</urlset>\n`,
);

console.log(`prerender: /blog + ${posts.length} posts, sitemap.xml (${urls.length} urls)`);
