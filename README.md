# Gestion de bibliothèque (API REST Laravel + interface Web)


## Backend
```bash
cd backend
composer install
cp .env.example .env
php artisan key:generate
```
Créer la base `bibliotheque` dans phpMyAdmin, puis configurer dans `.env` :
`DB_CONNECTION=mariadb`, `DB_DATABASE=bibliotheque`, `DB_USERNAME=root`, `DB_PASSWORD=`
```bash
php artisan migrate
php artisan serve
```
API : http://127.0.0.1:8000/api/livres

## Frontend
Ouvrir `frontend/index.html` avec Live Server (http://127.0.0.1:5500).

## Routes API
GET /api/livres, GET /api/livres/{id}, POST /api/livres,
PUT /api/livres/{id}, PATCH /api/livres/{id}, DELETE /api/livres/{id}