import os

# ==== Nội dung mặc định (dùng khi chưa kết nối được MySQL) ====
# Bạn có thể đổi trực tiếp ở đây, hoặc set biến môi trường, hoặc sửa trong bảng `settings` của MySQL.
DEFAULT_PARTNER_NAME = os.environ.get("PARTNER_NAME", "Em yêu")
DEFAULT_MESSAGE = os.environ.get(
    "BIRTHDAY_MESSAGE",
    "Chúc mừng sinh nhật em! Cảm ơn em đã đến bên anh, "
    "và cảm ơn vì mỗi ngày có em đều là một điều đặc biệt. "
    "Chúc em mãi xinh đẹp, mãi vui vẻ và mãi là cô gái anh yêu nhất trần đời 💖",
)
DEFAULT_THEME_COLOR = os.environ.get("THEME_COLOR", "#ff5d8f")
DEFAULT_BIRTHDAY_DATE = os.environ.get("BIRTHDAY_DATE", "")  # vd: "20/08"

# ==== Cấu hình kết nối MySQL ====
DB_CONFIG = dict(
    host=os.environ.get("DB_HOST", "localhost"),
    user=os.environ.get("DB_USER", "root"),
    password=os.environ.get("DB_PASSWORD", ""),
    database=os.environ.get("DB_NAME", "birthday_surprise"),
    port=int(os.environ.get("DB_PORT", 3306)),
)
