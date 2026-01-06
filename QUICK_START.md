# Quick Start Guide

Get your LUXE STORE running in 5 minutes!

## 1. Install Dependencies (1 minute)

```bash
npm install
```

## 2. Configure Environment (2 minutes)

Copy `.env.example` to `.env`:

```bash
cp .env.example .env
```

Edit `.env` and add your Supabase credentials (already available in your environment).

## 3. Create Admin User (1 minute)

1. Go to your Supabase Dashboard
2. Authentication → Users → Add user
3. Email: `admin@luxestore.com`
4. Password: `Jawad@09` (or your secure password)
5. Click "Create user"

## 4. Start the Server (1 minute)

```bash
npm run dev
```

Open http://localhost:5173

## 5. Add Your First Product (Optional)

1. Click "Admin Login"
2. Sign in with your admin credentials
3. Click "Add Product"
4. Fill in the details:
   - Name: Rolex Submariner
   - Description: Iconic luxury dive watch
   - Category: Watches
   - Price: 12500
   - Image URL: `https://images.pexels.com/photos/190819/pexels-photo-190819.jpeg`
5. Click "Add Product"

## Common Commands

```bash
# Development
npm run dev              # Start development server

# Production
npm run build           # Build for production
npm run preview         # Preview production build

# Code Quality
npm run lint            # Run ESLint
npm run typecheck       # Check TypeScript types
```

## Quick Tips

### Finding Product Images

**Watches:**
- Search: https://www.pexels.com/search/luxury%20watch/
- Right-click image → Copy Image Address

**Glasses:**
- Search: https://www.pexels.com/search/sunglasses/
- Right-click image → Copy Image Address

**AirPods:**
- Search: https://www.pexels.com/search/airpods/
- Right-click image → Copy Image Address

### WhatsApp Number Format

Correct: `923075516313` (country code + number, no spaces)
Wrong: `+92 307 551 6313`

### Admin Access

- URL: Click "Admin Login" in header
- Default Email: admin@luxestore.com
- Default Password: Jawad@09

### Customization

**Change Brand Name:**
- Edit `src/components/Header.tsx` (line 21)
- Edit `src/components/Footer.tsx` (line 13)

**Change Colors:**
- Replace `amber-500` with your color in components
- Example: `bg-blue-500`, `text-blue-500`

**Update Social Links:**
- Edit `.env` file
- Update `VITE_FACEBOOK_URL`, `VITE_INSTAGRAM_URL`, `VITE_TIKTOK_URL`

## Troubleshooting

**"Missing environment variables"**
→ Create `.env` file and add your Supabase credentials

**"Invalid login credentials"**
→ Make sure you created admin user in Supabase Dashboard

**"Products not showing"**
→ Add products via Admin Dashboard first

**"WhatsApp not opening"**
→ Check `VITE_WHATSAPP_NUMBER` in `.env` (no + or spaces)

## Need Help?

1. Check `README.md` for full documentation
2. See `SETUP_GUIDE.md` for detailed setup instructions
3. Review `DEPLOYMENT_CHECKLIST.md` before going live
4. Contact via WhatsApp: +923075516313

---

**You're ready to sell luxury products online!**
