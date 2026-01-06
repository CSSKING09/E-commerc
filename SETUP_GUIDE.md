# LUXE STORE - Complete Setup Guide

This guide will walk you through setting up your luxury ecommerce website from scratch.

## Step 1: Initial Setup

### 1.1 Install Dependencies

```bash
npm install
```

This will install all required packages including React, Supabase client, Tailwind CSS, and more.

## Step 2: Supabase Configuration

### 2.1 Get Your Supabase Credentials

The Supabase database is already set up with the products table and security policies. You need to locate your credentials:

1. Your Supabase project URL and keys should already be available
2. These are typically in your environment or project settings

### 2.2 Create Environment File

Create a `.env` file in the root directory with the following content:

```env
VITE_SUPABASE_URL=your_supabase_project_url
VITE_SUPABASE_ANON_KEY=your_supabase_anon_key
VITE_WHATSAPP_NUMBER=923075516313
VITE_FACEBOOK_URL=https://facebook.com/yourpage
VITE_INSTAGRAM_URL=https://instagram.com/yourpage
VITE_TIKTOK_URL=https://tiktok.com/@yourpage
```

Replace the placeholders with your actual values.

## Step 3: Create Admin Account

You need to create an admin user in Supabase to access the admin panel.

### Option 1: Via Supabase Dashboard

1. Go to your Supabase Dashboard
2. Navigate to: **Authentication** → **Users**
3. Click **"Add user"** button
4. Choose **"Create new user"**
5. Enter:
   - **Email**: admin@luxestore.com (or your preferred email)
   - **Password**: Jawad@09 (or your secure password)
   - Leave **"Auto Confirm User"** checked
6. Click **"Create user"**

### Option 2: Via SQL (Advanced)

If you prefer, you can create a user via SQL in the Supabase SQL Editor:

```sql
-- Note: This method requires you to hash the password manually
-- It's recommended to use Option 1 instead
```

## Step 4: Test the Application

### 4.1 Start Development Server

```bash
npm run dev
```

The application will start at `http://localhost:5173`

### 4.2 Test Public Website

1. Open `http://localhost:5173` in your browser
2. You should see the luxury home page
3. The products section will be empty initially (you'll add products next)

### 4.3 Test Admin Login

1. Click **"Admin Login"** in the header
2. Enter your admin credentials:
   - Email: admin@luxestore.com
   - Password: Jawad@09
3. Click **"Sign In"**
4. You should be redirected to the Admin Dashboard

## Step 5: Add Your First Products

### 5.1 Access Admin Dashboard

After logging in as admin, you'll see the Admin Dashboard.

### 5.2 Add a Product

1. Click **"Add Product"** button
2. Fill in the product details:
   - **Product Name**: e.g., "Rolex Submariner"
   - **Description**: e.g., "Iconic luxury dive watch with timeless design"
   - **Category**: Select "Watches"
   - **Price**: e.g., 12500
   - **Image URL**: Use a high-quality image from Pexels or Unsplash

### 5.3 Finding Product Images

**Pexels Example:**
1. Go to https://www.pexels.com
2. Search for "luxury watch" (or "glasses", "airpods")
3. Click on an image you like
4. Click the **"Download"** dropdown
5. Right-click on the image preview
6. Select **"Copy Image Address"**
7. Paste this URL in the Image URL field

**Unsplash Example:**
1. Go to https://www.unsplash.com
2. Search for your product type
3. Click on an image
4. Right-click on the image
5. Select **"Copy Image Address"**
6. Paste this URL in the Image URL field

### Example Product Data

**Luxury Watch:**
- Name: Rolex Submariner
- Description: Legendary dive watch featuring a unidirectional rotatable bezel, luminescent display, and water resistance to 300 meters.
- Category: Watches
- Price: 12500
- Image: https://images.pexels.com/photos/190819/pexels-photo-190819.jpeg

**Designer Glasses:**
- Name: Ray-Ban Aviator Classic
- Description: Iconic teardrop-shaped lenses with lightweight metal frame. The ultimate in sun protection and style.
- Category: Glasses
- Price: 150
- Image: https://images.pexels.com/photos/701877/pexels-photo-701877.jpeg

**AirPods:**
- Name: Apple AirPods Pro 2nd Gen
- Description: Active Noise Cancellation, Transparency mode, and personalized Spatial Audio for immersive sound.
- Category: AirPods
- Price: 249
- Image: https://images.pexels.com/photos/8000586/pexels-photo-8000586.jpeg

## Step 6: Test WhatsApp Integration

### 6.1 Update WhatsApp Number

If needed, update your WhatsApp number in the `.env` file:

```env
VITE_WHATSAPP_NUMBER=923075516313
```

Use the format: country code + number (no + sign, no spaces)

### 6.2 Test WhatsApp Button

1. Go to the home page
2. Click **"Contact on WhatsApp"** on any product
3. It should open WhatsApp with a pre-filled message

## Step 7: Customize Social Links

Update your social media URLs in the `.env` file:

```env
VITE_FACEBOOK_URL=https://facebook.com/yourpage
VITE_INSTAGRAM_URL=https://instagram.com/yourpage
VITE_TIKTOK_URL=https://tiktok.com/@yourpage
```

## Step 8: Build for Production

### 8.1 Create Production Build

```bash
npm run build
```

This creates optimized files in the `dist/` folder.

### 8.2 Test Production Build

```bash
npm run preview
```

This runs the production build locally for testing.

## Step 9: Deploy to Production

### Option 1: Deploy to Vercel (Recommended)

1. Install Vercel CLI:
```bash
npm install -g vercel
```

2. Login to Vercel:
```bash
vercel login
```

3. Deploy:
```bash
vercel
```

4. Add environment variables in Vercel Dashboard:
   - Go to your project settings
   - Navigate to **Environment Variables**
   - Add all your `VITE_*` variables

### Option 2: Deploy to Netlify

1. Install Netlify CLI:
```bash
npm install -g netlify-cli
```

2. Login to Netlify:
```bash
netlify login
```

3. Deploy:
```bash
netlify deploy --prod
```

4. Add environment variables in Netlify Dashboard:
   - Go to **Site settings** → **Environment variables**
   - Add all your `VITE_*` variables

## Troubleshooting

### Issue: "Missing Supabase environment variables"

**Solution:** Make sure your `.env` file exists and contains valid Supabase credentials.

### Issue: "Invalid login credentials"

**Solution:**
1. Verify you created an admin user in Supabase
2. Check that you're using the correct email and password
3. Ensure the user is confirmed in Supabase Dashboard

### Issue: "Products not showing"

**Solution:**
1. Check that you've added products via the Admin Dashboard
2. Open browser console (F12) to check for errors
3. Verify your Supabase connection is working

### Issue: "WhatsApp button not working"

**Solution:**
1. Verify `VITE_WHATSAPP_NUMBER` is set correctly in `.env`
2. Use format: `923075516313` (no + or spaces)
3. Restart the dev server after changing `.env`

### Issue: "Images not loading"

**Solution:**
1. Verify the image URLs are direct links (not page links)
2. Right-click → Copy Image Address to get direct URLs
3. Test the URL in a new browser tab to ensure it loads

## Security Best Practices

### 1. Admin Password
- Use a strong password (minimum 12 characters)
- Include uppercase, lowercase, numbers, and symbols
- Never share admin credentials

### 2. Environment Variables
- Never commit `.env` file to version control
- Use different credentials for development and production
- Keep `.env.example` updated for reference

### 3. Database Security
- Row Level Security (RLS) is already enabled
- Only authenticated admins can modify products
- Public users can only view products

## Maintenance

### Adding New Products
1. Login to Admin Dashboard
2. Click "Add Product"
3. Fill in details and save

### Editing Products
1. Login to Admin Dashboard
2. Click "Edit" on any product
3. Update details and save

### Deleting Products
1. Login to Admin Dashboard
2. Click "Delete" on any product
3. Confirm deletion

## Support & Resources

- **Supabase Docs**: https://supabase.com/docs
- **Tailwind CSS**: https://tailwindcss.com/docs
- **React Docs**: https://react.dev
- **WhatsApp**: +923075516313

---

Your luxury ecommerce website is now ready for business!
