# LUXE STORE - Premium Ecommerce Platform

A production-grade luxury ecommerce website for selling Watches, Glasses, and AirPods with a modern, premium UI.

## Features

- **Modern Luxury Design**: Premium dark theme with amber accents and smooth animations
- **Product Management**: Full CRUD operations for products via secure admin panel
- **WhatsApp Integration**: Direct customer inquiries via WhatsApp
- **Real-time Updates**: Instant product updates across all devices
- **Secure Authentication**: JWT-based admin authentication with Supabase
- **Responsive Design**: Fully responsive across all devices (mobile-first)
- **Category Filtering**: Easy filtering by Watches, Glasses, and AirPods
- **Social Media Integration**: Facebook, Instagram, and TikTok links

## Tech Stack

### Frontend
- React 18 with TypeScript
- Vite (build tool)
- Tailwind CSS (styling)
- Lucide React (icons)

### Backend & Database
- Supabase (PostgreSQL database)
- Supabase Auth (JWT authentication)
- Row Level Security (RLS) for data protection

## Getting Started

### Prerequisites
- Node.js 18+ installed
- Supabase account and project

### Installation

1. Clone the repository
```bash
git clone <repository-url>
cd luxe-store
```

2. Install dependencies
```bash
npm install
```

3. Configure environment variables

Create a `.env` file in the root directory:

```env
VITE_SUPABASE_URL=your_supabase_project_url
VITE_SUPABASE_ANON_KEY=your_supabase_anon_key
VITE_WHATSAPP_NUMBER=923075516313
VITE_FACEBOOK_URL=https://facebook.com/yourpage
VITE_INSTAGRAM_URL=https://instagram.com/yourpage
VITE_TIKTOK_URL=https://tiktok.com/@yourpage
```

4. Set up Supabase

The database migration has already been applied. You need to create an admin user:

a. Go to your Supabase Dashboard
b. Navigate to Authentication > Users
c. Click "Add user" and create an admin account with email/password

Example:
- Email: admin@luxestore.com
- Password: Jawad@09

5. Run the development server
```bash
npm run dev
```

The application will be available at `http://localhost:5173`

## Usage

### Public Website (Customer Side)

- **Home Page**: Browse premium products with luxury hero section
- **Product Filtering**: Filter by categories (Watches, Glasses, AirPods)
- **WhatsApp Contact**: Click any product's "Contact on WhatsApp" button to inquire
- **Responsive**: Works perfectly on mobile, tablet, and desktop

### Admin Panel

1. Navigate to Admin Login (click "Admin Login" in header)
2. Sign in with your admin credentials
3. Access the Admin Dashboard to:
   - Add new products
   - Edit existing products
   - Delete products
   - Upload product images (via URL)
   - Set prices and descriptions

### Product Image URLs

For product images, use:
- [Pexels](https://www.pexels.com) - Free stock photos
- [Unsplash](https://www.unsplash.com) - High-quality free images

Right-click on any image and copy the image URL to use in the admin panel.

## Database Schema

### Products Table

```sql
- id: UUID (primary key)
- name: TEXT (required)
- description: TEXT
- category: TEXT (Watches | Glasses | AirPods)
- price: NUMERIC
- image_url: TEXT
- created_at: TIMESTAMP
- updated_at: TIMESTAMP
```

### Security

- Row Level Security (RLS) enabled
- Public can view products (read-only)
- Only authenticated admins can create, update, or delete products

## Deployment

### Frontend Deployment (Vercel/Netlify)

1. Build the project:
```bash
npm run build
```

2. Deploy to Vercel:
```bash
npx vercel
```

Or deploy to Netlify:
```bash
npx netlify deploy --prod
```

3. Set environment variables in your hosting platform's dashboard

### Database (Supabase)

Supabase is already hosted and managed. No additional deployment needed.

## Customization

### Change WhatsApp Number

Update `VITE_WHATSAPP_NUMBER` in `.env` file:
```env
VITE_WHATSAPP_NUMBER=your_whatsapp_number
```

### Update Social Media Links

Update social links in `.env` file:
```env
VITE_FACEBOOK_URL=https://facebook.com/yourpage
VITE_INSTAGRAM_URL=https://instagram.com/yourpage
VITE_TIKTOK_URL=https://tiktok.com/@yourpage
```

### Change Brand Name

Edit the brand name in:
- `src/components/Header.tsx` (line 21)
- `src/components/Footer.tsx` (line 13)

### Modify Colors

The site uses an amber/gold color scheme. To change:
- Edit Tailwind classes in components (replace `amber-500` with your color)
- Primary colors: `bg-amber-500`, `text-amber-500`, `border-amber-500`

## Project Structure

```
luxe-store/
├── src/
│   ├── components/
│   │   ├── Header.tsx          # Navigation header
│   │   ├── Footer.tsx          # Footer with social links
│   │   └── ProductCard.tsx     # Product display card
│   ├── pages/
│   │   ├── Home.tsx            # Public home page
│   │   ├── AdminLogin.tsx      # Admin login page
│   │   └── AdminDashboard.tsx  # Admin product management
│   ├── contexts/
│   │   └── AuthContext.tsx     # Authentication context
│   ├── lib/
│   │   └── supabase.ts         # Supabase client
│   ├── App.tsx                 # Main app component
│   ├── main.tsx                # App entry point
│   └── index.css               # Global styles
├── .env.example                # Environment variables template
├── package.json
└── README.md
```

## Support

For issues or questions:
- Contact via WhatsApp: +923075516313
- Email: admin@luxestore.com

## License

This project is proprietary and confidential. All rights reserved.

---

Built with modern web technologies for premium ecommerce experiences.
