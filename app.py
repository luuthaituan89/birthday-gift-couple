from datetime import datetime

import pymysql
from flask import Flask, render_template, request, url_for

import config

app = Flask(__name__)


def get_db_connection():
    """Trả về kết nối MySQL, hoặc None nếu không kết nối được (app vẫn chạy bình thường)."""
    try:
        return pymysql.connect(
            **config.DB_CONFIG,
            cursorclass=pymysql.cursors.DictCursor,
            connect_timeout=3,
        )
    except Exception as e:  # noqa: BLE001
        print(f"[DB] Không kết nối được MySQL, dùng nội dung mặc định. Lỗi: {e}")
        return None


def get_settings():
    """Lấy nội dung (tên, lời chúc, màu chủ đạo) từ MySQL, fallback về config mặc định."""
    defaults = {
        "partner_name": config.DEFAULT_PARTNER_NAME,
        "birthday_message": config.DEFAULT_MESSAGE,
        "theme_color": config.DEFAULT_THEME_COLOR,
        "birthday_date": config.DEFAULT_BIRTHDAY_DATE,
    }
    conn = get_db_connection()
    if conn is None:
        return defaults
    try:
        with conn.cursor() as cur:
            cur.execute(
                "SELECT partner_name, birthday_message, theme_color, birthday_date "
                "FROM settings ORDER BY id DESC LIMIT 1"
            )
            row = cur.fetchone()
            return row if row else defaults
    except Exception as e:  # noqa: BLE001
        print(f"[DB] Lỗi truy vấn settings: {e}")
        return defaults
    finally:
        conn.close()


def log_visit():
    """Ghi lại mỗi lần trang bất ngờ được mở (để bạn xem lại lúc nào người ấy đã xem)."""
    conn = get_db_connection()
    if conn is None:
        return
    try:
        with conn.cursor() as cur:
            cur.execute(
                "INSERT INTO visit_logs (visited_at, user_agent) VALUES (%s, %s)",
                (datetime.now(), request.headers.get("User-Agent", "")[:255]),
            )
        conn.commit()
    except Exception as e:  # noqa: BLE001
        print(f"[DB] Lỗi ghi visit_logs: {e}")
    finally:
        conn.close()


@app.route("/")
def landing_page():
    """Trang đầu tiên: bàn tay tặng hoa với nút bấm to."""
    reveal_url = url_for("reveal_page")
    return render_template("landing.html", reveal_url=reveal_url)


@app.route("/reveal")
def reveal_page():
    """Trang sân khấu: kéo màn -> hiện lời chúc, hoa, hiệu ứng."""
    log_visit()
    settings = get_settings()
    return render_template("reveal.html", **settings)


@app.route("/api/visits")
def api_visits():
    """(Tuỳ chọn) API nhỏ để bạn tự xem người ấy đã xem chưa, khi nào."""
    conn = get_db_connection()
    if conn is None:
        return {"connected": False, "visits": []}
    try:
        with conn.cursor() as cur:
            cur.execute("SELECT visited_at, user_agent FROM visit_logs ORDER BY id DESC LIMIT 50")
            rows = cur.fetchall()
        return {"connected": True, "visits": rows}
    finally:
        conn.close()


if __name__ == "__main__":
    # host="0.0.0.0" để có thể mở từ điện thoại/container khác
    app.run(host="0.0.0.0", port=5000, debug=True)
