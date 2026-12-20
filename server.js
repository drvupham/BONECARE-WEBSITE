/**
 * BONECARE – Website phòng khám Cơ Xương Khớp
 * Node.js + Express + EJS. Chạy: npm start  → http://localhost:3000
 */
const fs = require('fs');
const path = require('path');
const express = require('express');
const compression = require('compression');
const site = require('./data/site');
const { icon } = require('./data/icons');
const { guessSpecialty } = require('./data/symptoms');

const app = express();
const PORT = process.env.PORT || 3000;
const SITE_URL = (process.env.SITE_URL || 'https://phongkhamcoxuongkhopbonecare.com').replace(/\/$/, '');
const IS_PROD = process.env.NODE_ENV === 'production';

app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));
app.set('trust proxy', 1);
app.disable('x-powered-by');

app.use(compression());

// Header bảo mật cơ bản
app.use((req, res, next) => {
  res.setHeader('X-Content-Type-Options', 'nosniff');
  res.setHeader('X-Frame-Options', 'SAMEORIGIN');
  res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
  res.setHeader('Permissions-Policy', 'camera=(), microphone=(), geolocation=()');
  next();
});

app.use(
  express.static(path.join(__dirname, 'public'), {
    maxAge: IS_PROD ? '7d' : 0,
    etag: true,
  })
);

// Biến dùng chung cho mọi trang
const formatDate = (iso) => {
  const [y, m, d] = iso.split('-');
  return `${d}/${m}/${y}`;
};
app.locals.site = site;
app.locals.icon = icon;
// Vòng tròn chuyên khoa: dùng ảnh minh hoạ nếu có (s.art), nếu chưa có thì dùng icon nét mảnh
app.locals.specArt = (s, size = 46) =>
  s.art
    ? `<img class="spec-art" src="${s.art}" alt="" width="${size * 2}" height="${size * 2}" loading="lazy" decoding="async">`
    : icon(s.icon, { size });
// Ô "Dịch vụ thế mạnh": dùng ảnh minh hoạ nếu tệp đã có trong public/, chưa có thì dùng icon
const hasPublic = (url) => !!url && fs.existsSync(path.join(__dirname, 'public', url));
// Phiên bản tệp CSS/JS: đổi mỗi lần nội dung tệp đổi, để trình duyệt tải bản mới thay vì dùng bản lưu cũ
const crypto = require('crypto');
const assetHash = (rel) => crypto.createHash('md5').update(fs.readFileSync(path.join(__dirname, 'public', rel))).digest('hex').slice(0, 8);
const assetVersions = {};
app.locals.asset = (rel) => {
  if (IS_PROD && assetVersions[rel]) return `/${rel}?v=${assetVersions[rel]}`;
  try { assetVersions[rel] = assetHash(rel); } catch { return `/${rel}`; }
  return `/${rel}?v=${assetVersions[rel]}`;
};
app.locals.serviceArt = (s) =>
  hasPublic(s.art)
    ? `<picture>${hasPublic(s.artStatic) ? `<source srcset="${app.locals.asset(s.artStatic.slice(1))}" media="(prefers-reduced-motion: reduce)">` : ''}<img class="expertise__art" src="${app.locals.asset(s.art.slice(1))}" alt="" width="84" height="84" loading="lazy" decoding="async"></picture>`
    : `<span class="expertise__svc">${icon(s.icon, { size: 72 })}</span>`;
app.locals.formatDate = formatDate;
app.locals.SITE_URL = SITE_URL;
app.locals.year = new Date().getFullYear();

app.use((req, res, next) => {
  res.locals.path = req.path;
  res.locals.canonical = SITE_URL + (req.path === '/' ? '/' : req.path.replace(/\/$/, ''));
  next();
});

// ===== Trang =====
app.get('/', (req, res) =>
  res.render('pages/home', {
    meta: {
      title: `${site.clinic.fullName} | Khám & điều trị xương khớp`,
      description:
        'BONECARE – phòng khám chuyên khoa cơ xương khớp: khớp gối, khớp háng, cột sống, chấn thương, y học thể thao. Bác sĩ chấn thương chỉnh hình khám trực tiếp, siêu âm khớp tại chỗ. Đặt lịch qua Zalo.',
    },
  })
);

app.get('/chuyen-khoa', (req, res) =>
  res.render('pages/specialties', {
    meta: {
      title: 'Các chuyên khoa | BONECARE',
      description: 'Các chuyên khoa sâu tại BONECARE: khớp háng, khớp gối, cột sống, khớp vai, chấn thương – gãy xương, bàn tay – bàn chân, y học thể thao, phục hồi chức năng.',
    },
  })
);

app.get('/chuyen-khoa/:slug', (req, res, next) => {
  const item = site.specialties.find((s) => s.slug === req.params.slug);
  if (!item) return next();
  let related = site.posts.filter((p) => p.specialty === item.slug).slice(0, 2);
  if (!related.length) related = site.posts.slice(0, 2);
  res.render('pages/specialty', {
    item,
    related,
    meta: { title: `${item.name} | Chuyên khoa BONECARE`, description: `${item.name}: ${item.short} Khám và điều trị tại BONECARE.`, image: item.image },
  });
});

app.get('/bac-si', (req, res) =>
  res.render('pages/doctors', {
    meta: { title: 'Bác sĩ | BONECARE', description: 'ThS.BS Phạm Thanh Vủ, hơn 10 năm trong lĩnh vực chấn thương chỉnh hình, cơ xương khớp, trực tiếp khám tại BONECARE.' },
  })
);

app.get('/gioi-thieu', (req, res) =>
  res.render('pages/about', {
    meta: { title: 'Giới thiệu | BONECARE', description: 'Câu chuyện, giá trị và trang thiết bị của Phòng khám Chuyên khoa Cơ Xương Khớp BONECARE.', image: site.images.about },
  })
);

app.get('/bang-gia', (req, res) =>
  res.render('pages/pricing', {
    meta: { title: 'Bảng giá dịch vụ | BONECARE', description: 'Bảng giá tham khảo khám, chẩn đoán hình ảnh, thủ thuật và phục hồi chức năng tại BONECARE. Minh bạch chi phí trước khi điều trị.' },
  })
);

app.get('/kien-thuc', (req, res) =>
  res.render('pages/blog', {
    meta: { title: 'Kiến thức cơ xương khớp | BONECARE', description: 'Bài viết từ bác sĩ BONECARE về thoái hóa khớp, đau lưng, loãng xương, gout, chấn thương thể thao.' },
  })
);

app.get('/kien-thuc/:slug', (req, res, next) => {
  const post = site.posts.find((p) => p.slug === req.params.slug);
  if (!post) return next();
  const more = site.posts.filter((p) => p.slug !== post.slug).slice(0, 3);
  res.render('pages/post', {
    post,
    more,
    meta: { title: `${post.title} | BONECARE`, description: post.excerpt, image: post.image, type: 'article' },
  });
});

app.get('/js/symptoms.js', (req, res) => res.type('application/javascript').sendFile(path.join(__dirname, 'data/symptoms.js')));

app.get('/dat-lich', (req, res) => {
  const symptom = String(req.query.trieu_chung || '').slice(0, 500);
  // Ưu tiên chuyên khoa đoán từ triệu chứng; nếu không đoán được mới dùng tham số chuyen_khoa
  const preselect = guessSpecialty(symptom) || String(req.query.chuyen_khoa || '');
  res.render('pages/booking', {
    preselect,
    symptom,
    match: site.specialties.find((s) => s.slug === preselect) || null,
    meta: { title: 'Đặt lịch khám | BONECARE', description: 'Đặt lịch khám cơ xương khớp tại BONECARE nhanh qua Zalo hoặc hotline. Xác nhận lịch trong 15 phút giờ hành chính.' },
  });
});

app.get('/lien-he', (req, res) =>
  res.render('pages/contact', {
    meta: { title: 'Liên hệ | BONECARE', description: `Địa chỉ, giờ làm việc, hotline của ${site.clinic.fullName}.` },
  })
);

// ===== SEO =====
app.get('/robots.txt', (req, res) => {
  res.type('text/plain').send(`User-agent: *\nAllow: /\nSitemap: ${SITE_URL}/sitemap.xml\n`);
});

app.get('/sitemap.xml', (req, res) => {
  const urls = [
    '/', '/chuyen-khoa', '/bac-si', '/gioi-thieu', '/bang-gia', '/kien-thuc', '/dat-lich', '/lien-he',
    ...site.specialties.map((s) => `/chuyen-khoa/${s.slug}`),
    ...site.posts.map((p) => `/kien-thuc/${p.slug}`),
  ];
  const body = urls.map((u) => `  <url><loc>${SITE_URL}${u}</loc></url>`).join('\n');
  res.type('application/xml').send(`<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${body}\n</urlset>\n`);
});

app.get('/health', (req, res) => res.json({ ok: true }));

// ===== 404 & lỗi =====
app.use((req, res) => {
  res.status(404).render('pages/404', { meta: { title: 'Không tìm thấy trang | BONECARE', description: 'Trang bạn tìm không tồn tại.', noindex: true } });
});

app.use((err, req, res, next) => {
  console.error(err);
  res.status(500).send('Đã có lỗi xảy ra. Vui lòng thử lại sau hoặc gọi hotline ' + site.clinic.phone);
});

app.listen(PORT, () => {
  console.log(`BONECARE đang chạy tại http://localhost:${PORT}`);
});
