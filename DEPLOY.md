# Hướng dẫn đưa website BONECARE lên GitHub và Hostinger

## Bước 0. Trước khi đưa lên mạng

1. Mở `data/site.js`, thay **toàn bộ nội dung mẫu**: số điện thoại, số Zalo, địa chỉ, email, giấy phép, bác sĩ, số liệu, bảng giá, cảm nhận bệnh nhân.
2. Chạy thử trên máy: `npm install` rồi `npm start`, mở http://localhost:3000 kiểm tra.

## Bước 1. Đẩy code lên GitHub

Dự án đã được `git init` và có sẵn commit đầu tiên.

1. Vào https://github.com/new, tạo repository mới, ví dụ `bonecare-website`.
   Chọn **Private** nếu không muốn công khai mã nguồn. **Không** tick "Add a README".
2. Trong Terminal, tại thư mục dự án, chạy (thay `TEN-TAI-KHOAN` bằng tài khoản GitHub của bạn):

```bash
git remote add origin https://github.com/TEN-TAI-KHOAN/bonecare-website.git
```

```bash
git push -u origin main
```

Mỗi lần sửa nội dung sau này:

```bash
git add -A && git commit -m "Cập nhật nội dung" && git push
```

## Bước 2. Deploy lên Hostinger

Website cần gói Hostinger **có hỗ trợ Node.js** (các gói Business / Cloud có mục *Node.js Apps* trong hPanel), hoặc một **VPS**. Gói Web Hosting thường (chỉ PHP) không chạy được Node.js.

### Cách A – Gói Business/Cloud: Node.js App kết nối GitHub (khuyên dùng)

1. Đăng nhập **hPanel** → **Websites** → **Add website** → chọn **Node.js Apps**.
2. Chọn **Import Git repository**, kết nối tài khoản GitHub và chọn repo `bonecare-website`, nhánh `main`.
3. Cấu hình build (Hostinger thường tự nhận diện là Express):
   - **Node.js version**: 20.x hoặc 22.x
   - **Entry file**: `server.js`
   - **Install/Build command**: `npm install`
   - **Start command**: `npm start`
4. Thêm **Environment variables**:
   - `NODE_ENV` = `production`
   - `SITE_URL` = `https://ten-mien-cua-ban.vn`
   (Không cần đặt `PORT`, Hostinger tự cấp.)
5. Bấm **Deploy**. Khi xong, gắn tên miền của bạn cho app và bật **SSL** (miễn phí) trong hPanel.
6. Lần sau chỉ cần `git push`, rồi bấm **Redeploy** (hoặc bật tự động deploy nếu hPanel có tuỳ chọn).

Nếu không muốn nối GitHub, có thể chọn **Upload files**: nén thư mục dự án thành `.zip` (**bỏ** thư mục `node_modules`) và tải lên, các bước cấu hình giống trên.

### Cách B – VPS Hostinger (Ubuntu)

```bash
# Trên VPS, cài Node.js 22 và PM2
curl -fsSL https://deb.nodesource.com/setup_22.x | sudo -E bash -
sudo apt-get install -y nodejs git nginx
sudo npm i -g pm2

# Lấy code
git clone https://github.com/TEN-TAI-KHOAN/bonecare-website.git
cd bonecare-website && npm install --omit=dev

# Chạy nền, tự khởi động lại khi VPS reboot
NODE_ENV=production SITE_URL=https://ten-mien-cua-ban.vn PORT=3000 pm2 start server.js --name bonecare
pm2 save && pm2 startup
```

Cấu hình Nginx chuyển tiếp tên miền vào cổng 3000 (`/etc/nginx/sites-available/bonecare`):

```nginx
server {
  server_name ten-mien-cua-ban.vn www.ten-mien-cua-ban.vn;
  location / {
    proxy_pass http://127.0.0.1:3000;
    proxy_set_header Host $host;
    proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
    proxy_set_header X-Forwarded-Proto $scheme;
  }
}
```

```bash
sudo ln -s /etc/nginx/sites-available/bonecare /etc/nginx/sites-enabled/
sudo nginx -t && sudo systemctl reload nginx
sudo apt-get install -y certbot python3-certbot-nginx && sudo certbot --nginx
```

Cập nhật code trên VPS: `git pull && npm install --omit=dev && pm2 restart bonecare`.

## Bước 3. Sau khi website chạy

- Kiểm tra `https://ten-mien-cua-ban.vn/health` trả về `{"ok":true}`.
- Khai báo website với **Google Search Console**, gửi `https://ten-mien-cua-ban.vn/sitemap.xml`.
- Tạo / cập nhật **Google Business Profile** với cùng địa chỉ, số điện thoại.
- Thử form đặt lịch trên điện thoại: bấm gửi → mở Zalo → dán tin nhắn.
