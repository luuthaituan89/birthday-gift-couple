CREATE DATABASE IF NOT EXISTS birthday_surprise
    CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

USE birthday_surprise;

CREATE TABLE IF NOT EXISTS settings (
    id INT AUTO_INCREMENT PRIMARY KEY,
    partner_name VARCHAR(100) NOT NULL,
    birthday_message TEXT NOT NULL,
    theme_color VARCHAR(20) DEFAULT '#ff5d8f',
    birthday_date VARCHAR(20) DEFAULT '',
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS visit_logs (
    id INT AUTO_INCREMENT PRIMARY KEY,
    visited_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    user_agent VARCHAR(255)
);

-- Đổi nội dung bên dưới thành tên / lời chúc thật của bạn nhé!
INSERT INTO settings (partner_name, birthday_message, theme_color, birthday_date)
VALUES (
    'Em yêu',
    'Chúc mừng sinh nhật em! Cảm ơn em đã đến bên anh, và cảm ơn vì mỗi ngày có em đều là một điều đặc biệt. Chúc em mãi xinh đẹp, mãi vui vẻ và mãi là cô gái anh yêu nhất trần đời 💖',
    '#ff5d8f',
    '20/08'
);
