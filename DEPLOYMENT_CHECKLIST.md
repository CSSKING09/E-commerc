# Deployment Checklist

Use this checklist before deploying your LUXE STORE to production.

## Pre-Deployment Checklist

### 1. Environment Variables ✓

- [ ] `VITE_SUPABASE_URL` is set correctly
- [ ] `VITE_SUPABASE_ANON_KEY` is set correctly
- [ ] `VITE_WHATSAPP_NUMBER` is your actual WhatsApp number
- [ ] `VITE_FACEBOOK_URL` is your Facebook page URL
- [ ] `VITE_INSTAGRAM_URL` is your Instagram profile URL
- [ ] `VITE_TIKTOK_URL` is your TikTok profile URL

### 2. Admin Account ✓

- [ ] Admin user created in Supabase Authentication
- [ ] Admin password is strong and secure
- [ ] Admin credentials tested and working
- [ ] Admin email is accessible

### 3. Database ✓

- [ ] Products table exists in Supabase
- [ ] Row Level Security (RLS) is enabled
- [ ] Can view products as public user
- [ ] Can create/edit/delete as admin
- [ ] Test data removed or replaced with real products

### 4. Content ✓

- [ ] At least 3-5 products added in each category
- [ ] All product images are high-quality
- [ ] Product descriptions are complete and accurate
- [ ] Prices are set correctly
- [ ] Categories are assigned properly

### 5. Branding ✓

- [ ] Brand name updated (if different from "LUXE STORE")
- [ ] Social media links are correct
- [ ] WhatsApp number is your business number
- [ ] Footer information is accurate

### 6. Testing ✓

- [ ] Website loads on desktop
- [ ] Website loads on mobile
- [ ] Website loads on tablet
- [ ] All navigation links work
- [ ] Product filtering works
- [ ] WhatsApp buttons open correctly
- [ ] Admin login works
- [ ] Can add products via admin panel
- [ ] Can edit products via admin panel
- [ ] Can delete products via admin panel
- [ ] Products update in real-time

### 7. Build ✓

- [ ] `npm run build` completes without errors
- [ ] `npm run preview` shows working site
- [ ] No console errors in browser
- [ ] Images load correctly
- [ ] Styles applied correctly

### 8. Performance ✓

- [ ] Images are optimized (use Pexels compressed images)
- [ ] Page loads in under 3 seconds
- [ ] No unnecessary dependencies
- [ ] Build size is reasonable (check dist/ folder)

### 9. Security ✓

- [ ] `.env` file is NOT committed to git
- [ ] Admin password is strong
- [ ] RLS policies are enabled
- [ ] No sensitive data in client code
- [ ] HTTPS will be enabled on deployment

## Deployment Steps

### Vercel Deployment

1. **Prepare**
   - [ ] Code is committed to git
   - [ ] `.env` is in `.gitignore`
   - [ ] Build tested locally

2. **Deploy**
   ```bash
   npm install -g vercel
   vercel login
   vercel
   ```

3. **Configure**
   - [ ] Add all environment variables in Vercel dashboard
   - [ ] Set production domain
   - [ ] Enable automatic deployments

4. **Verify**
   - [ ] Visit production URL
   - [ ] Test all features
   - [ ] Check mobile responsiveness
   - [ ] Test admin login

### Netlify Deployment

1. **Prepare**
   - [ ] Code is committed to git
   - [ ] `.env` is in `.gitignore`
   - [ ] Build tested locally

2. **Deploy**
   ```bash
   npm install -g netlify-cli
   netlify login
   netlify deploy --prod
   ```

3. **Configure**
   - [ ] Add all environment variables in Netlify dashboard
   - [ ] Set custom domain (if applicable)
   - [ ] Enable continuous deployment

4. **Verify**
   - [ ] Visit production URL
   - [ ] Test all features
   - [ ] Check mobile responsiveness
   - [ ] Test admin login

## Post-Deployment Checklist

### 1. Functionality Testing ✓

- [ ] Home page loads correctly
- [ ] Products display properly
- [ ] Product filtering works
- [ ] WhatsApp buttons work
- [ ] Social media links work
- [ ] Admin login works
- [ ] Admin CRUD operations work
- [ ] Mobile menu works
- [ ] All animations work

### 2. Performance Testing ✓

- [ ] Page Speed Insights score > 90
- [ ] Mobile performance is good
- [ ] Images load quickly
- [ ] No layout shifts

### 3. Cross-Browser Testing ✓

- [ ] Works in Chrome
- [ ] Works in Firefox
- [ ] Works in Safari
- [ ] Works in Edge
- [ ] Works on iOS Safari
- [ ] Works on Android Chrome

### 4. SEO ✓

- [ ] Page title is set correctly
- [ ] Meta descriptions exist
- [ ] OG images work
- [ ] Favicon is visible

### 5. Analytics (Optional) ✓

- [ ] Google Analytics added (if needed)
- [ ] Facebook Pixel added (if needed)
- [ ] Conversion tracking set up

## Maintenance Schedule

### Daily
- Check for new customer inquiries on WhatsApp
- Monitor product availability

### Weekly
- Add new products
- Update product information
- Check website functionality
- Review and respond to customer feedback

### Monthly
- Review and optimize product images
- Update social media links
- Check for security updates
- Backup product data

## Emergency Contacts

**Technical Support:**
- Supabase Dashboard: https://app.supabase.com
- Vercel Dashboard: https://vercel.com/dashboard
- Netlify Dashboard: https://app.netlify.com

**Business Contact:**
- WhatsApp: +923075516313
- Admin Email: [your-email]

## Rollback Plan

If something goes wrong:

1. **Vercel:**
   - Go to Deployments tab
   - Click on last working deployment
   - Click "Promote to Production"

2. **Netlify:**
   - Go to Deploys tab
   - Find last working deploy
   - Click "Publish deploy"

3. **Database:**
   - Supabase has automatic backups
   - Contact Supabase support if needed

## Success Metrics

Track these after deployment:

- [ ] Number of daily visitors
- [ ] WhatsApp inquiries per week
- [ ] Products added
- [ ] Average page load time
- [ ] Mobile vs desktop traffic
- [ ] Most viewed products
- [ ] Most inquired products

---

## Final Notes

Before going live:
1. Double-check all environment variables
2. Test admin panel thoroughly
3. Add real products with good descriptions
4. Ensure WhatsApp number is correct
5. Verify all social links work
6. Test on multiple devices
7. Have backup admin credentials saved securely

**Your luxury ecommerce website is ready to make sales!**
