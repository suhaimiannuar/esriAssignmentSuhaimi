# 🚀 Deployment Guide

This guide explains how to deploy the Best Burger Teramat Viral frontend to production.

## 📋 Pre-Deployment Checklist

- [ ] All features tested locally
- [ ] Backend API is accessible
- [ ] Environment variables configured
- [ ] Production build successful
- [ ] No console errors in production build
- [ ] Documentation updated

## 🏗️ Build for Production

### 1. Create Production Build

```bash
npm run build
```

This creates an optimized production build in the `dist/` directory.

**Expected output:**
```
vite v5.0.8 building for production...
✓ 342 modules transformed.
dist/index.html                   1.23 kB │ gzip:  0.61 kB
dist/assets/index-a1b2c3d4.css   18.45 kB │ gzip:  4.89 kB
dist/assets/index-a1b2c3d4.js   189.34 kB │ gzip: 62.11 kB
✓ built in 3.45s
```

### 2. Test Production Build Locally

```bash
npm run preview
```

Opens production build at `http://localhost:4173`

### 3. Verify Production Build

- [ ] App loads without errors
- [ ] All features work correctly
- [ ] Maps render properly
- [ ] API calls succeed
- [ ] No console warnings/errors

## 🌐 Deployment Options

### Option 1: Netlify (Recommended - Easiest)

#### Step 1: Install Netlify CLI
```bash
npm install -g netlify-cli
```

#### Step 2: Build the App
```bash
npm run build
```

#### Step 3: Deploy
```bash
netlify deploy --prod --dir=dist
```

#### Step 4: Configure Environment Variables
In Netlify dashboard:
1. Go to Site Settings > Build & Deploy > Environment
2. Add: `VITE_API_BASE_URL=https://your-backend-url.com`

#### Netlify Configuration File
Create `netlify.toml` in project root:

```toml
[build]
  command = "npm run build"
  publish = "dist"

[[redirects]]
  from = "/*"
  to = "/index.html"
  status = 200
```

---

### Option 2: Vercel

#### Step 1: Install Vercel CLI
```bash
npm install -g vercel
```

#### Step 2: Deploy
```bash
vercel --prod
```

#### Step 3: Configure Environment Variables
```bash
vercel env add VITE_API_BASE_URL production
```

Enter your backend URL when prompted.

#### Vercel Configuration File
Create `vercel.json` in project root:

```json
{
  "buildCommand": "npm run build",
  "outputDirectory": "dist",
  "framework": "vite",
  "rewrites": [
    { "source": "/(.*)", "destination": "/" }
  ]
}
```

---

### Option 3: GitHub Pages

#### Step 1: Update `vite.config.js`
```javascript
export default defineConfig({
  plugins: [react()],
  base: '/your-repo-name/', // Change this!
  server: {
    port: 3000,
    open: true
  }
})
```

#### Step 2: Install gh-pages
```bash
npm install --save-dev gh-pages
```

#### Step 3: Add Deploy Scripts to `package.json`
```json
{
  "scripts": {
    "predeploy": "npm run build",
    "deploy": "gh-pages -d dist"
  }
}
```

#### Step 4: Deploy
```bash
npm run deploy
```

---

### Option 4: AWS S3 + CloudFront

#### Step 1: Build the App
```bash
npm run build
```

#### Step 2: Create S3 Bucket
```bash
aws s3 mb s3://best-burger-frontend
```

#### Step 3: Upload Files
```bash
aws s3 sync dist/ s3://best-burger-frontend --acl public-read
```

#### Step 4: Configure S3 for Static Website
```bash
aws s3 website s3://best-burger-frontend \
  --index-document index.html \
  --error-document index.html
```

#### Step 5: Create CloudFront Distribution
Use AWS Console or CLI to create a CloudFront distribution pointing to the S3 bucket.

---

### Option 5: Docker + Any Cloud Provider

#### Step 1: Create `Dockerfile`

```dockerfile
# Build stage
FROM node:18-alpine AS build
WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY . .
RUN npm run build

# Production stage
FROM nginx:alpine
COPY --from=build /app/dist /usr/share/nginx/html
COPY nginx.conf /etc/nginx/conf.d/default.conf
EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]
```

#### Step 2: Create `nginx.conf`

```nginx
server {
  listen 80;
  server_name _;
  root /usr/share/nginx/html;
  index index.html;

  location / {
    try_files $uri $uri/ /index.html;
  }

  # Gzip compression
  gzip on;
  gzip_types text/css application/javascript application/json;
}
```

#### Step 3: Create `.dockerignore`

```
node_modules
dist
.git
.env
*.log
```

#### Step 4: Build Docker Image
```bash
docker build -t best-burger-frontend .
```

#### Step 5: Run Container Locally
```bash
docker run -p 8080:80 best-burger-frontend
```

#### Step 6: Deploy to Cloud
- **AWS ECS/Fargate**: Push to ECR and deploy
- **Google Cloud Run**: Push to GCR and deploy
- **Azure Container Instances**: Push to ACR and deploy

---

## 🔐 Environment Variables

### Production Environment Variables

Create a `.env.production` file:

```env
VITE_API_BASE_URL=https://api.your-domain.com
```

### Setting Environment Variables by Platform

**Netlify:**
```bash
netlify env:set VITE_API_BASE_URL https://your-api.com
```

**Vercel:**
```bash
vercel env add VITE_API_BASE_URL production
```

**GitHub Actions:**
Add to repository secrets, then in workflow:
```yaml
env:
  VITE_API_BASE_URL: ${{ secrets.API_BASE_URL }}
```

**Docker:**
```bash
docker run -e VITE_API_BASE_URL=https://your-api.com -p 8080:80 best-burger-frontend
```

---

## 🔄 CI/CD Pipeline

### GitHub Actions Workflow

Create `.github/workflows/deploy.yml`:

```yaml
name: Deploy Frontend

on:
  push:
    branches: [main]
  pull_request:
    branches: [main]

jobs:
  build-and-deploy:
    runs-on: ubuntu-latest
    
    steps:
      - name: Checkout code
        uses: actions/checkout@v3
      
      - name: Setup Node.js
        uses: actions/setup-node@v3
        with:
          node-version: '18'
          cache: 'npm'
      
      - name: Install dependencies
        run: npm ci
      
      - name: Run linter
        run: npm run lint
      
      - name: Build application
        env:
          VITE_API_BASE_URL: ${{ secrets.API_BASE_URL }}
        run: npm run build
      
      - name: Deploy to Netlify
        uses: netlify/actions/cli@master
        env:
          NETLIFY_AUTH_TOKEN: ${{ secrets.NETLIFY_AUTH_TOKEN }}
          NETLIFY_SITE_ID: ${{ secrets.NETLIFY_SITE_ID }}
        with:
          args: deploy --prod --dir=dist
```

---

## 🌍 Custom Domain Setup

### Netlify Custom Domain

1. Go to Site Settings > Domain Management
2. Click "Add custom domain"
3. Enter your domain (e.g., burger.yourdomain.com)
4. Update DNS records as instructed
5. Enable HTTPS (automatic with Let's Encrypt)

### DNS Records Example

```
Type: CNAME
Name: burger
Value: your-site.netlify.app
TTL: 3600
```

---

## 🔧 Backend CORS Configuration

Ensure your backend allows requests from your frontend domain:

**.NET 8 Example:**

```csharp
builder.Services.AddCors(options =>
{
    options.AddPolicy("Production",
        policy =>
        {
            policy.WithOrigins(
                "https://your-frontend-domain.com",
                "https://www.your-frontend-domain.com"
            )
            .AllowAnyMethod()
            .AllowAnyHeader();
        });
});

app.UseCors("Production");
```

---

## 📊 Performance Optimization

### 1. Enable Compression

Most hosting platforms enable gzip automatically. Verify:

```bash
curl -H "Accept-Encoding: gzip" -I https://your-domain.com
```

Look for: `Content-Encoding: gzip`

### 2. Set Cache Headers

**Netlify (`netlify.toml`):**
```toml
[[headers]]
  for = "/assets/*"
  [headers.values]
    Cache-Control = "public, max-age=31536000, immutable"

[[headers]]
  for = "/*.html"
  [headers.values]
    Cache-Control = "public, max-age=0, must-revalidate"
```

### 3. Enable CDN

Most platforms (Netlify, Vercel) include CDN by default.

### 4. Analyze Bundle Size

```bash
npm run build -- --mode analyze
```

Or use:
```bash
npx vite-bundle-visualizer
```

---

## 🔍 Monitoring & Analytics

### 1. Add Google Analytics (Optional)

Install:
```bash
npm install react-ga4
```

In `src/main.jsx`:
```javascript
import ReactGA from 'react-ga4';

ReactGA.initialize('G-XXXXXXXXXX');
ReactGA.send('pageview');
```

### 2. Error Monitoring (Sentry)

Install:
```bash
npm install @sentry/react
```

In `src/main.jsx`:
```javascript
import * as Sentry from "@sentry/react";

Sentry.init({
  dsn: "your-sentry-dsn",
  environment: "production",
});
```

---

## 🧪 Post-Deployment Testing

### Checklist

- [ ] Site loads successfully
- [ ] All pages accessible
- [ ] Maps render correctly
- [ ] API calls work
- [ ] Filters function properly
- [ ] Analysis returns results
- [ ] No console errors
- [ ] Mobile responsive
- [ ] SSL certificate valid
- [ ] Fast load times (<3s)

### Testing Tools

**Lighthouse Audit:**
```bash
lighthouse https://your-domain.com --view
```

**WebPageTest:**
Visit: https://www.webpagetest.org

**GTmetrix:**
Visit: https://gtmetrix.com

---

## 🐛 Troubleshooting

### Build Fails

**Issue:** Build errors during deployment

**Solution:**
1. Delete `node_modules` and `package-lock.json`
2. Run `npm install`
3. Run `npm run build` locally
4. Fix any errors before deploying

### API Calls Fail

**Issue:** Frontend can't reach backend

**Solution:**
1. Check `VITE_API_BASE_URL` is set correctly
2. Verify backend CORS allows your domain
3. Check backend is accessible from internet
4. Verify API endpoints are correct

### Maps Don't Load

**Issue:** Blank map areas

**Solution:**
1. Check browser console for errors
2. Verify internet connection
3. Check Leaflet/ArcGIS CDN links in `index.html`
4. Ensure no CSP blocking external resources

### Routing Issues (404 on Refresh)

**Issue:** 404 error when refreshing page

**Solution:**
Add redirect rules (shown in platform configs above)

---

## 📈 Scaling Considerations

### High Traffic Scenarios

1. **Enable CDN**: Distribute content globally
2. **Optimize Images**: Use WebP format, lazy loading
3. **Code Splitting**: Vite does this automatically
4. **API Caching**: Use Redis on backend
5. **Rate Limiting**: Implement on backend

### Cost Optimization

**Free Tier Options:**
- Netlify: 100GB bandwidth/month
- Vercel: 100GB bandwidth/month
- GitHub Pages: Unlimited static hosting
- Cloudflare Pages: Unlimited requests

---

## 🔒 Security Best Practices

1. **HTTPS Only**: Always use SSL/TLS
2. **Environment Variables**: Never commit `.env` files
3. **API Keys**: Use backend proxy for sensitive keys
4. **CSP Headers**: Implement Content Security Policy
5. **Regular Updates**: Keep dependencies updated

### Content Security Policy Example

Add to hosting platform headers:
```
Content-Security-Policy: default-src 'self'; script-src 'self' 'unsafe-inline' https://unpkg.com https://js.arcgis.com; style-src 'self' 'unsafe-inline' https://unpkg.com https://js.arcgis.com; img-src 'self' data: https: blob:; font-src 'self' data: https:; connect-src 'self' https://your-api-domain.com
```

---

## 📝 Deployment Checklist

### Pre-Deployment
- [ ] Code reviewed and tested
- [ ] All features working locally
- [ ] Production build successful
- [ ] Environment variables configured
- [ ] Backend CORS configured
- [ ] Documentation updated

### Deployment
- [ ] Choose hosting platform
- [ ] Configure build settings
- [ ] Set environment variables
- [ ] Deploy application
- [ ] Configure custom domain (optional)
- [ ] Enable HTTPS

### Post-Deployment
- [ ] Verify site loads
- [ ] Test all features
- [ ] Check API connectivity
- [ ] Run Lighthouse audit
- [ ] Monitor for errors
- [ ] Set up monitoring/analytics (optional)

---

## 🎉 Success!

Your Best Burger Teramat Viral frontend is now live! 🍔🗺️

**Next Steps:**
1. Share the URL with stakeholders
2. Monitor performance and errors
3. Gather user feedback
4. Plan future enhancements

---

**Need Help?**  
Refer to platform-specific documentation:
- [Netlify Docs](https://docs.netlify.com)
- [Vercel Docs](https://vercel.com/docs)
- [GitHub Pages Docs](https://docs.github.com/pages)
- [AWS S3 Docs](https://docs.aws.amazon.com/s3)
