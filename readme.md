# This is a simple implementation of a blog to integrate inertia infine scroll
cp .env.example .env
npm install
composer install
php artisan key:generate
php artisan migrate:fresh --seed
