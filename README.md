# BONECARE – Website Phòng khám Chuyên khoa Cơ Xương Khớp

Website Node.js (Express + EJS), giao diện navy + vàng đồng, tiếng Việt, đặt lịch qua Zalo.

## Chạy trên máy

```bash
npm install
npm run dev      # tự khởi động lại khi sửa file
# hoặc
npm start
```

Mở http://localhost:3000

## Cấu trúc

```
server.js            Máy chủ Express, các route, sitemap, robots
data/site.js         TOÀN BỘ NỘI DUNG: thông tin phòng khám, bác sĩ, chuyên khoa, bảng giá, bài viết
data/icons.js        Bộ icon SVG
views/partials/      Header, footer, hero trang con, thẻ bài viết, khối bản đồ
views/pages/         Các trang: home, chuyen-khoa, bac-si, gioi-thieu, bang-gia, kien-thuc, dat-lich, lien-he
public/css/style.css Toàn bộ giao diện (biến màu ở đầu file)
public/js/main.js    Menu di động, hiệu ứng cuộn, form đặt lịch → Zalo
```

## Các trang

| Đường dẫn | Nội dung |
|---|---|
| `/` | Trang chủ (hero, dịch vụ thế mạnh, 6 chuyên khoa, số liệu, quy trình, bác sĩ, cảm nhận, bài viết, FAQ, bản đồ) |
| `/chuyen-khoa`, `/chuyen-khoa/:slug` | Danh sách và chi tiết 6 chuyên khoa |
| `/bac-si` | Đội ngũ bác sĩ |
| `/gioi-thieu` | Giới thiệu, giá trị, trang thiết bị |
| `/bang-gia` | Bảng giá tham khảo |
| `/kien-thuc`, `/kien-thuc/:slug` | Blog kiến thức |
| `/dat-lich` | Form đặt lịch → soạn sẵn tin nhắn, sao chép, mở Zalo |
| `/lien-he` | Liên hệ, bản đồ |
| `/sitemap.xml`, `/robots.txt` | SEO |

## Sửa nội dung

Mọi chữ, số điện thoại, Zalo, địa chỉ, bác sĩ, giá, bài viết đều nằm trong **`data/site.js`**.
⚠️ Nội dung hiện tại là **mẫu**: thay bằng thông tin thật trước khi chạy chính thức.

- **Số Zalo**: `clinic.zalo` (viết liền, ví dụ `0909123456`).
- **Ảnh**: đang dùng ảnh Unsplash. Để dùng ảnh thật, chép ảnh vào `public/img/` rồi thay `photo('...')` bằng `'/img/ten-anh.jpg'`.
- **Thêm bài viết**: thêm một mục vào mảng `posts`.
- **Màu sắc**: sửa biến `--navy-*`, `--bronze*` ở đầu `public/css/style.css`.

## Biến môi trường

| Biến | Ý nghĩa |
|---|---|
| `PORT` | Cổng chạy (Hostinger tự cấp) |
| `SITE_URL` | Tên miền chính thức, ví dụ `https://phongkhamcoxuongkhopbonecare.com` (dùng cho canonical, sitemap) |
| `NODE_ENV` | Đặt `production` khi chạy thật để bật cache file tĩnh |

Hướng dẫn đưa lên GitHub và Hostinger: xem [DEPLOY.md](DEPLOY.md).
