// Dựng website tĩnh vào thư mục dist/. Không cần cài thư viện.
const fs = require('fs');
const path = require('path');
const { build } = require('./src/pages');
const pro = require('./src/theme-pro');
const fresh = require('./src/theme-fresh');

const root = __dirname;
const dist = path.join(root, 'dist');
const write = (file, text) => { const f = path.join(dist, file); fs.mkdirSync(path.dirname(f), { recursive: true }); fs.writeFileSync(f, text); };

// Windows có thể còn giữ file video khi máy chủ xem thử đang chạy: thử lại, không được thì ghi đè.
try { fs.rmSync(dist, { recursive: true, force: true, maxRetries: 5, retryDelay: 200 }); }
catch (e) { console.warn('Không xóa được dist cũ, ghi đè lên:', e.code); }
fs.cpSync(path.join(root, 'public'), dist, { recursive: true });
fs.cpSync(path.join(root, 'src', 'styles'), path.join(dist, 'assets', 'css'), { recursive: true });
write('assets/js/app.js', fs.readFileSync(path.join(root, 'src', 'client.js'), 'utf8'));

// Mặc định: website chính dùng phong cách chuyên nghiệp (đã chọn ngày 02/12/2026).
// "npm run compare" dựng lại cả hai phong cách để đối chiếu.
const compare = process.argv.includes('--compare');
let count = 0;
const emit = (theme, prefix) => { for (const [file, html] of Object.entries(build(theme))) { write(prefix + file, html); count++; } };
if (!compare) {
  emit(pro, '');
} else {
pro.other = fresh;
fresh.other = pro;
for (const theme of [pro, fresh]) emit(theme, `${theme.dir}/`);

// Trang chọn phong cách
const choice = (t, title, text, cls) => `<a class="${cls}" href="${t.dir}/index.html"><h2>${title}</h2><p>${text}</p><span>Mở bản demo</span></a>`;
write('index.html', `<!doctype html><html lang="vi"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><meta name="robots" content="noindex, nofollow"><title>Vilavi | Chọn phong cách website</title>
<link href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@500;800&display=swap" rel="stylesheet">
<style>*{box-sizing:border-box;margin:0;padding:0}body{font-family:'Plus Jakarta Sans',system-ui,sans-serif;min-height:100vh;display:flex;flex-direction:column;background:#f4f8fc;color:#071736}header{padding:28px 24px;text-align:center}header img{height:40px;margin:0 auto 14px;display:block}h1{font-size:22px}main{flex:1;display:grid;grid-template-columns:1fr 1fr}a{display:flex;flex-direction:column;justify-content:center;align-items:flex-start;gap:16px;padding:8vw 6vw;color:#fff;text-decoration:none;min-height:320px}a:focus-visible{outline:4px solid #071736;outline-offset:-8px}h2{font-size:clamp(28px,4vw,52px);line-height:1.1}p{max-width:420px;line-height:1.6}span{border:2px solid;padding:11px 22px;font-weight:800}.a{background:linear-gradient(160deg,#1d5bb5,#0c2c66 60%,#071736)}.b{background:linear-gradient(150deg,#7447f0,#e064b4 52%,#ffa24a)}@media(max-width:700px){main{grid-template-columns:1fr}}</style></head>
<body><header><img src="assets/brand/vilavi.png" alt="Vilavi"><h1>Chọn phong cách website để xem thử</h1></header><main>
${choice(pro, 'Chuyên nghiệp, đáng tin', 'Xanh Vilavi, bố cục chững chạc, nhấn vào hành trình hàng chính ngạch.', 'a')}
${choice(fresh, 'Trẻ trung, sống động', 'Nhiều màu theo hương vị, chữ lớn, sân khấu sản phẩm đổi màu.', 'b')}
</main></body></html>`);
count++;
}
write('.nojekyll', '');
console.log(`Đã dựng ${count} trang vào dist/`);
