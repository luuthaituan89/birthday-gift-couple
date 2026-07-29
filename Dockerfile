FROM python:3.11-slim

WORKDIR /app

# Cài dependencies trước để tận dụng cache của Docker
COPY requirements.txt .
RUN pip install --no-cache-dir -r requirements.txt

# Copy toàn bộ source code
COPY . .

EXPOSE 5000

# Dùng gunicorn cho ổn định hơn dev server của Flask
CMD ["gunicorn", "--bind", "0.0.0.0:5000", "--workers", "2", "app:app"]
