# StudentSync — Laravel 13 + React Native (Expo)

Finals Project for **Free Elec. 104 - Integrative Programming and Technologies 2**.
**StudentSync** extends the existing Laravel 13 Student Portal with a Laravel Sanctum REST API (`routes/api.php`) and a cross-platform React Native (Expo) mobile companion app (`mobile/`).

## Features
- **Token-based Authentication:** Register, Login, Logout via Laravel Sanctum with persistent device token storage using `expo-secure-store`.
- **Real-time Database Sync:** Changes made in the mobile app (adding, editing, changing status, deleting subjects, or updating student profile) immediately reflect on the Laravel web portal.
- **Full CRUD + Search & Filter:** Browse subjects, view detailed subject cards, create/edit/delete subjects, quick status updates (`enrolled`, `completed`, `dropped`), and edit student profile.
- **State & Error Handling:** Loading indicators, pull-to-refresh, inline Laravel JSON validation feedback, and configurable API Server URL for local Wi-Fi demos.

---

## Setup Guide

### 1. Laravel Backend
```cmd
composer install
composer require laravel/sanctum
if not exist .env copy .env.example .env
php artisan key:generate
if not exist database\database.sqlite type nul > database\database.sqlite
php artisan migrate:fresh --seed
php artisan serve --host=0.0.0.0 --port=8000
```

> **Note:** Check your laptop's Wi-Fi IPv4 address using `ipconfig`. Make sure your phone and laptop are connected to the same Wi-Fi network.

### 2. React Native (Expo) Mobile App
```cmd
cd mobile
npm install
npx expo install expo-asset expo-font
npx expo start -c
```

Update `mobile/src/config/api.js` (or tap **Change Laravel API URL** on the Login screen) to your laptop's IPv4 address:
```js
export const DEFAULT_API_URL = 'http://YOUR_LAPTOP_IPV4:8000/api';
```

Scan the QR code using **Expo Go** on your physical device.

---

## Demo Account Credentials
- **Email:** `oliver@student.test`
- **Password:** `password`

---

## API Documentation

**Base URL:** `http://<LAPTOP_IPV4>:8000/api`
**Default Headers:**
- `Accept: application/json`
- `Content-Type: application/json`
- `Authorization: Bearer <token>` *(required on protected endpoints)*

| Method | Endpoint | Auth | Payload / Query | Description |
| :--- | :--- | :--- | :--- | :--- |
| `GET` | `/api/health` | Public | None | Checks API connectivity |
| `POST` | `/api/register` | Public | `name`, `email`, `password`, `course?`, `year_level?` | Registers a new student and returns Sanctum token |
| `POST` | `/api/login` | Public | `email`, `password` | Authenticates student and returns Sanctum token |
| `POST` | `/api/logout` | Bearer | None | Revokes current Sanctum access token |
| `GET` | `/api/profile` | Bearer | None | Fetches authenticated student profile and subject stats |
| `PUT` | `/api/profile` | Bearer | `name`, `course`, `year_level`, `bio?` | Updates authenticated student profile |
| `GET` | `/api/subjects` | Bearer | `?status=enrolled\|completed\|dropped`, `?search=` | Lists authenticated student's subjects and summary counts |
| `POST` | `/api/subjects` | Bearer | `code`, `title`, `instructor?`, `schedule?`, `units?`, `status?`, `notes?` | Creates a new subject |
| `GET` | `/api/subjects/{id}` | Bearer | None | Fetches details for a single owned subject |
| `PUT` | `/api/subjects/{id}` | Bearer | Any updatable subject fields (`code`, `title`, `status`, etc.) | Updates an existing owned subject |
| `DELETE` | `/api/subjects/{id}` | Bearer | None | Deletes an owned subject |
