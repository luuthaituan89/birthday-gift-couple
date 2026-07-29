# 🎁 Trang web bất ngờ sinh nhật

Flow: Mở trang → thấy **bàn tay đang tặng bó hoa**, nút "🌷 Nhận hoa từ anh" nằm ngay trên tay → bấm vào → mở ra **sân khấu** với rèm đỏ → bấm "Mở màn" → rèm kéo ra, hiện **lời chúc + hoa rơi + confetti + bóng bay**.

---

## 🐳 Cách nhanh nhất: chạy bằng Docker (khuyên dùng)

Chỉ cần máy đã cài **Docker** và **Docker Compose** (Docker Desktop có sẵn cả hai).

```bash
cd birthday-surprise
docker compose up --build
```

Đợi vài giây cho MySQL khởi động xong, sau đó mở: **http://localhost:5000**

Lệnh này tự động:
- Build image cho app Flask
- Khởi động container MySQL, tự chạy `schema.sql` để tạo bảng + dữ liệu mặc định
- Kết nối app với MySQL qua network nội bộ của Docker

**Đổi lời chúc** (không cần build lại):
```bash
docker compose exec db mysql -uroot -pbirthday123 birthday_surprise -e "
UPDATE settings SET partner_name='Tên người yêu', birthday_message='Lời chúc của bạn...' WHERE id=1;"
```
(nếu bạn đổi mật khẩu MySQL qua biến môi trường `MYSQL_ROOT_PASSWORD`, nhớ thay `birthday123` cho đúng)

**Dừng lại:**
```bash
docker compose down          # dừng, giữ lại dữ liệu MySQL
docker compose down -v       # dừng và xoá luôn dữ liệu MySQL
```

**Tuỳ chỉnh nhanh qua biến môi trường** — tạo file `.env` cạnh `docker-compose.yml`:
```env
MYSQL_ROOT_PASSWORD=matkhau_cua_ban
PARTNER_NAME=Tên người yêu
THEME_COLOR=#ff5d8f
```
rồi chạy lại `docker compose up --build`.

---

## 🧑‍💻 Cách chạy không dùng Docker (cài Python thủ công)

### 1. Cài đặt

```bash
cd birthday-surprise
python3 -m venv venv
source venv/bin/activate          # Windows: venv\Scripts\activate
pip install -r requirements.txt
```

## 2. (Tuỳ chọn nhưng nên dùng) Cài MySQL

Nếu không setup MySQL, trang vẫn chạy bình thường với nội dung mặc định trong `config.py`.
Muốn dùng MySQL để dễ đổi lời chúc mà không sửa code, và để lưu lại lịch sử "người ấy đã xem lúc nào":

```bash
mysql -u root -p < schema.sql
```

Sau đó set biến môi trường (hoặc sửa `config.py`):

```bash
export DB_HOST=localhost
export DB_USER=root
export DB_PASSWORD=your_password
export DB_NAME=birthday_surprise
```

**Đổi lời chúc:** sửa trực tiếp trong bảng `settings` bằng lệnh SQL, ví dụ:

```sql
UPDATE settings SET
  partner_name = 'Tên người yêu',
  birthday_message = 'Lời chúc của bạn ở đây...',
  theme_color = '#ff5d8f',
  birthday_date = '20/08'
WHERE id = 1;
```

## 3. Chạy thử trên máy

```bash
python3 app.py
```

Mở trình duyệt: http://localhost:5000

## 4. Để người yêu quét được QR bằng điện thoại

QR code được sinh động, trỏ vào chính domain bạn đang truy cập — nên bạn cần **một trong hai cách**:

**Cách A — Cùng mạng WiFi (đơn giản nhất, dùng thử tại nhà):**
1. Tìm IP máy tính: `ipconfig` (Windows) hoặc `ifconfig` / `ip a` (Mac/Linux)
2. Đảm bảo điện thoại và máy tính cùng WiFi
3. Trên máy tính mở: `http://<IP-máy-tính>:5000` (không phải `localhost`, vì QR sẽ nhúng đúng địa chỉ này)

**Cách B — Deploy công khai (để gửi được ở bất cứ đâu, khuyên dùng cho "bất ngờ" thật sự):**
- Deploy lên các dịch vụ miễn phí như Render, Railway, PythonAnywhere, hoặc VPS riêng.
- Dùng MySQL do dịch vụ cung cấp (hoặc PlanetScale/FreeSQLDatabase), set biến môi trường tương ứng.
- Sau khi deploy, mở đúng domain thật (vd. `https://ten-mien.onrender.com`) — QR sẽ tự nhúng đúng URL đó.

## 5. Cấu trúc thư mục

```
birthday-surprise/
├── Dockerfile           # Build image cho app Flask
├── docker-compose.yml   # Chạy app + MySQL cùng lúc
├── .dockerignore
├── app.py               # Flask backend
├── config.py            # Nội dung mặc định + cấu hình DB
├── schema.sql            # Bảng MySQL: settings, visit_logs
├── requirements.txt
├── templates/
│   ├── landing.html      # Trang 1: bàn tay tặng hoa + nút bấm
│   └── reveal.html       # Trang 2: sân khấu kéo màn
└── static/
    ├── css/style.css      # Toàn bộ style + animation
    └── js/
        ├── landing.js     # Hiệu ứng trái tim bay ở trang chủ
        └── reveal.js      # Kéo màn (GSAP), confetti, hoa rơi
```

## 6. Ý tưởng mở rộng thêm

- Thêm nhạc nền nhẹ nhàng phát khi mở màn (`<audio autoplay>`)
- Thêm ảnh chung của hai người thay cho / kèm lời chúc
- Thêm đếm ngược "chúng mình đã bên nhau bao lâu" bằng JS
- Trang `/api/visits` (đã có sẵn) giúp bạn xem người ấy đã mở lúc nào — có thể ẩn route này nếu không cần
