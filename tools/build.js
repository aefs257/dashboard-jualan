// Menyisipkan template website toko & ilustrasi produk contoh ke index.html.
// Jalankan setelah mengubah tools/toko-template.html atau tools/product-art.js:  node tools/build.js
const fs = require("fs"), path = require("path");
const root = path.join(__dirname, ".."), file = path.join(root, "index.html");
const tpl = fs.readFileSync(path.join(__dirname, "toko-template.html"));
const art = require("./product-art.js");
const artUrls = Object.fromEntries(Object.entries(art).map(([k, v]) => [k, "data:image/svg+xml," + encodeURIComponent(v)]));
const block = `/*BUILD:toko*/\nconst TOKO_TPL = "${tpl.toString("base64")}";\nconst DEMO_ART = ${JSON.stringify(artUrls)};\n/*END:toko*/`;
let s = fs.readFileSync(file, "utf8");
if (!/\/\*BUILD:toko\*\/[\s\S]*?\/\*END:toko\*\//.test(s)) throw new Error("penanda BUILD:toko tidak ditemukan");
s = s.replace(/\/\*BUILD:toko\*\/[\s\S]*?\/\*END:toko\*\//, () => block);
fs.writeFileSync(file, s);
console.log("index.html diperbarui:", (s.length / 1024).toFixed(0) + " KB");
