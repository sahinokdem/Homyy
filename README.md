# Homyy — Öğrenciler ve Ev Sahipleri için Konut, Ev Arkadaşı ve Eşya Platformu

Airbnb'den ilham alan, öğrencilere ve ev sahiplerine yönelik ilan platformu MVP'si.

## Hızlı Başlangıç

```bash
docker compose up --build
```

- Frontend: http://localhost:3000
- Backend API: http://localhost:8080/api
- PostgreSQL: localhost:5432 (homyy / homyy_secret)

## Demo Hesaplar (seed verisi)

| Rol       | E-posta             | Şifre    |
|-----------|---------------------|----------|
| Öğrenci   | ayse@ogrenci.com    | 123456   |
| Öğrenci   | mehmet@ogrenci.com  | 123456   |
| Ev Sahibi | kemal@evsahibi.com  | 123456   |
| Ev Sahibi | fatma@evsahibi.com  | 123456   |

## Mimari

- **Backend:** Spring Boot 3 (Java 17), modüler monolit — `controller / service / repository / model` katmanları
- **Depolama:** `StorageService` arayüzü + `LocalStorageService` adaptörü (S3 adaptörüne hazır)
- **Auth:** Stateless JWT (HS256)
- **Frontend:** React (Vite) + Tailwind CSS, react-hot-toast bildirimleri
- **DB:** PostgreSQL 16

## Yerel Geliştirme (Docker'sız)

```bash
# Backend
cd backend && ./mvnw spring-boot:run

# Frontend
cd frontend && npm install && npm run dev   # http://localhost:5173
```
