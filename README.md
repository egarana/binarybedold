# BinaryBed - Property Management System

A modern, full-stack multi-tenant vacation rental and hospitality management platform built with Laravel 12 and Vue 3. This enterprise-grade system provides comprehensive tools for managing properties, reservations, vendors, and guest experiences.

## 🌟 Features

### Core Functionality
- **Multi-Tenant Architecture** - Support for multiple vendors and brands with isolated data
- **Property Management** - Comprehensive unit/villa management with features, amenities, and media
- **Reservation System** - Full booking lifecycle with check-in/check-out, pricing, and guest management
- **Availability Calendar** - Interactive calendar for managing unit availability and dynamic pricing
- **Vendor Management** - Multi-vendor support with user assignments and brand-specific customization
- **Role-Based Access Control** - Granular permissions and role management using Spatie Permission
- **Activity Logging** - Complete audit trail of all system actions
- **Multi-Domain Support** - Brand-specific frontends with custom theming

### Admin Features
- Dashboard with analytics and insights
- User management with role assignments
- System and activity logs
- PDF report generation
- Drag-and-drop interfaces
- Real-time notifications

### Public Frontend
- Property showcase pages
- Booking information
- About, Contact, and Policy pages
- Nearby attractions and amenities
- Brand-specific customization (AmayaVillas, BinaryBed, etc.)

## 🛠️ Tech Stack

### Backend
- **Framework:** Laravel 12
- **PHP:** 8.2+
- **Database:** SQLite (configurable for MySQL/PostgreSQL)
- **API Pattern:** Inertia.js (Server-side rendered SPAs)
- **Authentication:** Laravel built-in auth + Spatie Permissions
- **Testing:** Pest PHP

### Frontend
- **Framework:** Vue 3 (Composition API)
- **Language:** TypeScript 5.2
- **Styling:** Tailwind CSS 4.1
- **UI Components:** Reka UI (Headless components)
- **Build Tool:** Vite 6
- **State Management:** Inertia.js props
- **Icons:** Lucide Vue

### Key Libraries
- **Spatie Laravel Permission** - RBAC implementation
- **Spatie Activity Log** - Audit trails
- **Laravel DomPDF** - PDF generation
- **TanStack Table** - Advanced data tables
- **Day.js** - Date manipulation
- **Ziggy** - Laravel routes in JavaScript

## 📋 Requirements

- PHP 8.2 or higher
- Composer 2.x
- Node.js 18.x or higher
- npm or yarn
- SQLite/MySQL/PostgreSQL

## 🚀 Installation

### 1. Clone the Repository
```bash
git clone https://github.com/yourusername/binarybedold.git
cd binarybedold
```

### 2. Install PHP Dependencies
```bash
composer install
```

### 3. Install Node Dependencies
```bash
npm install
```

### 4. Environment Configuration
```bash
cp .env.example .env
php artisan key:generate
```

### 5. Database Setup
```bash
# Create database (if using SQLite, it will be created automatically)
php artisan migrate

# Seed database with sample data (optional)
php artisan db:seed
```

### 6. Build Frontend Assets
```bash
# Development
npm run dev

# Production
npm run build
```

## ⚙️ Configuration

### Environment Variables
Edit `.env` file to configure:

```env
APP_NAME=BinaryBed
APP_ENV=local
APP_URL=http://localhost

DB_CONNECTION=sqlite
# For MySQL/PostgreSQL, configure:
# DB_HOST=127.0.0.1
# DB_PORT=3306
# DB_DATABASE=binarybedold
# DB_USERNAME=root
# DB_PASSWORD=

CACHE_STORE=database
SESSION_DRIVER=database
QUEUE_CONNECTION=database
```

### Multi-Domain Setup
Configure your web server to point different domains to the application:
- `admin.yourdomain.com` → Admin panel
- `www.yourdomain.com` → Public frontend

## 💻 Development

### Running the Application

**Option 1: Development Server**
```bash
# Terminal 1: Start Laravel server
php artisan serve

# Terminal 2: Start Vite dev server
npm run dev

# Terminal 3: Run queue worker (optional)
php artisan queue:work
```

**Option 2: Using Laravel Sail (Docker)**
```bash
./vendor/bin/sail up
./vendor/bin/sail npm run dev
```

### Code Quality

**PHP Code Style (Laravel Pint)**
```bash
./vendor/bin/pint
```

**PHP CS Fixer**
```bash
./vendor/bin/php-cs-fixer fix
```

**ESLint (JavaScript/TypeScript)**
```bash
npm run lint
```

**Prettier (Code Formatting)**
```bash
npm run format
```

## 🧪 Testing

```bash
# Run all tests
php artisan test

# Run with Pest
./vendor/bin/pest

# Run with coverage
php artisan test --coverage
```

## 📁 Project Structure

```
.
├── app/                      # Laravel application code
│   ├── Http/Controllers/     # 17+ Controllers
│   ├── Models/               # Eloquent models
│   ├── Policies/             # Authorization policies
│   └── Listeners/            # Event listeners
├── resources/
│   ├── js/                   # Vue 3 TypeScript frontend
│   │   ├── pages/            # 471+ Vue components
│   │   ├── components/       # Reusable UI components
│   │   ├── composables/      # Vue composables
│   │   └── lib/              # Utility functions
│   └── views/                # Blade templates
├── routes/                   # Route definitions
│   ├── web.php              # Main routes
│   ├── auth.php             # Authentication routes
│   └── settings.php         # Settings routes
├── database/
│   ├── migrations/          # Database migrations
│   ├── factories/           # Model factories
│   └── seeders/             # Database seeders
├── tests/                   # Test files
└── public/                  # Public assets
```

## 📚 Key Models

- **Unit** - Properties/accommodations
- **Reservation** - Booking records
- **User** - System users
- **Vendor** - Property vendors
- **Role & Permission** - Access control
- **ActivityLog** - Audit trails
- **Rate** - Pricing information
- **Availability** - Calendar availability

## 🔐 Default Roles

The system includes the following default roles:
- **Super Admin** - Full system access
- **Admin** - Administrative access
- **Vendor Manager** - Vendor-specific management
- **Staff** - Limited operational access

## 🌐 API Routes

All routes are defined using Inertia.js for seamless SPA experience:
- `/dashboard` - Admin dashboard
- `/units` - Property management
- `/reservations` - Booking management
- `/vendors` - Vendor management
- `/users` - User management
- `/roles` - Role & permission management
- `/calendar` - Availability calendar
- `/activity-logs` - Activity logging
- `/system-logs` - System logs

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

### Coding Standards
- Follow PSR-12 for PHP code
- Use Laravel best practices
- Follow Vue 3 Composition API patterns
- Write tests for new features
- Run code formatters before committing

## 📝 License

This project is proprietary software. All rights reserved.

## 🐛 Bug Reports & Feature Requests

Please use the GitHub issue tracker to report bugs or request features.

## 📧 Support

For support and questions, please contact the development team.

---

**Built with ❤️ using Laravel & Vue**
