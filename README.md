# SVG Foods - Catering Business Website

A modern React-based website for SVG Foods catering business, built with Vite and ready for deployment to https://www.svgfoods.com/

## 🚀 Getting Started

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn

### Installation

1. Install dependencies:
```bash
npm install
```

2. Start the development server:
```bash
npm run dev
```

The application will be available at `http://localhost:3000`

### Build for Production

```bash
npm run build
```

This will create an optimized production build in the `dist` folder.

## 📁 Project Structure

```
svgfoods-catering/
├── public/                 # Static assets
│   ├── vite.svg
│   └── _redirects         # Netlify redirects (if using Netlify)
├── src/
│   ├── components/        # Reusable React components
│   │   ├── Footer/
│   │   ├── Header/
│   │   └── Layout/
│   ├── pages/             # Page components
│   │   ├── About/
│   │   ├── Contact/
│   │   ├── Home/
│   │   ├── Menu/
│   │   └── Services/
│   ├── assets/            # Images, fonts, etc.
│   ├── App.jsx            # Main app component with routing
│   ├── main.jsx           # Entry point
│   └── index.css          # Global styles
├── .eslintrc.cjs          # ESLint configuration
├── .gitignore             # Git ignore rules
├── .htaccess              # Apache server configuration
├── index.html             # HTML template
├── package.json           # Dependencies and scripts
├── vite.config.js         # Vite configuration
└── README.md              # This file
```

## 🌐 Deployment to Custom Domain

### Option 1: Netlify

1. Build the project: `npm run build`
2. Deploy the `dist` folder to Netlify
3. Configure custom domain: `www.svgfoods.com` in Netlify settings
4. The `_redirects` file in `public/` will handle client-side routing

### Option 2: Vercel

1. Install Vercel CLI: `npm i -g vercel`
2. Run: `vercel`
3. Configure custom domain in Vercel dashboard
4. Vercel automatically handles routing for React apps

### Option 3: Apache Server

1. Build the project: `npm run build`
2. Upload the `dist` folder contents to your web server
3. Ensure `.htaccess` file is in the root directory
4. Configure your domain's DNS to point to your server
5. The `.htaccess` file will handle client-side routing

### Option 4: Nginx

1. Build the project: `npm run build`
2. Upload the `dist` folder contents to your server
3. Configure Nginx with the following:

```nginx
server {
    listen 80;
    server_name www.svgfoods.com svgfoods.com;
    
    root /path/to/dist;
    index index.html;
    
    location / {
        try_files $uri $uri/ /index.html;
    }
}
```

## 🔧 Configuration

### Custom Domain Setup

1. **DNS Configuration**: Point your domain to your hosting provider
2. **SSL Certificate**: Ensure HTTPS is enabled (Let's Encrypt is free)
3. **Base Path**: The `vite.config.js` has `base: '/'` which is correct for root domain deployment

### Environment Variables

Create a `.env` file for environment-specific variables if needed:

```
VITE_API_URL=your_api_url
VITE_CONTACT_EMAIL=info@svgfoods.com
```

## 📝 Features

- ✅ Responsive design
- ✅ React Router for navigation
- ✅ Modern UI with CSS
- ✅ Contact form
- ✅ SEO-friendly structure
- ✅ Ready for custom domain deployment

## 🛠️ Development

- **Linting**: `npm run lint`
- **Preview Build**: `npm run preview` (previews production build locally)

## 📄 License

Private project for SVG Foods
