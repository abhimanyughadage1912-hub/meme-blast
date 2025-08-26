const fs = require("fs");
const path = require("path");

// 🔥 Trending topics (later we can replace with API-generated keywords)
const topics = ["programming", "funny", "gaming", "cats", "dogs", "sports", "movies"];

const template = fs.readFileSync("template.html", "utf8");

// make "dist" folder
const distDir = path.join(__dirname, "dist");
if (!fs.existsSync(distDir)) {
  fs.mkdirSync(distDir);
}

let sitemapEntries = [];

// Generate one HTML per topic
topics.forEach(topic => {
  const topicDir = path.join(distDir, topic);
  if (!fs.existsSync(topicDir)) {
    fs.mkdirSync(topicDir, { recursive: true });
  }

  const page = template
    .replace(/{{TOPIC}}/g, topic.charAt(0).toUpperCase() + topic.slice(1));

  fs.writeFileSync(path.join(topicDir, "index.html"), page);

  sitemapEntries.push(`
    <url>
      <loc>https://yourusername.github.io/meme-blast/${topic}/</loc>
      <changefreq>daily</changefreq>
      <priority>0.8</priority>
    </url>
  `);
});

// Generate sitemap.xml
const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  ${sitemapEntries.join("\n")}
</urlset>`;

fs.writeFileSync(path.join(distDir, "sitemap.xml"), sitemap);

console.log("✅ Build complete! Check the 'dist' folder.");