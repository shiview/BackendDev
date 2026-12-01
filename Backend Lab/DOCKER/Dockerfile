FROM python:3.12-slim

WORKDIR /app

COPY requirements.txt .

RUN PIP_CONFIG_FILE=/dev/null python -m pip install --no-cache-dir -r requirements.txt

COPY . .

EXPOSE 8000

CMD ["sh", "-c", "python manage.py migrate && python manage.py runserver 0.0.0.0:8000"]