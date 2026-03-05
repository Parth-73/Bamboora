# BAMBOORA - Sustainable Bamboo Craft from North-East India

A modern, premium front-end website showcasing sustainable bamboo products from North-East India.

## Features

- Modern, nature-inspired design with premium aesthetics
- Fully responsive (Desktop, Tablet, Mobile)
- Product catalog with search and filtering
- Artisan profiles from 7 North-East states
- Smooth scroll animations and hover effects
- Contact form
- Fast and optimized for deployment

## Tech Stack

- React 18
- Vite
- TailwindCSS
- React Router DOM

## Installation

```bash
npm install
```

## Development

```bash
npm run dev
```

Visit `http://localhost:5173` to view the website.

## Build for Production

```bash
npm run build
```

The production-ready files will be in the `dist` folder.

## Deployment

### Netlify
1. Connect your repository to Netlify
2. Build command: `npm run build`
3. Publish directory: `dist`

### Vercel
1. Import your repository to Vercel
2. Framework preset: Vite
3. Build command: `npm run build`
4. Output directory: `dist`

### GitHub Pages
1. Build the project: `npm run build`
2. Deploy the `dist` folder to GitHub Pages

### IIT Guwahati Servers
1. Build the project: `npm run build`
2. Upload the contents of the `dist` folder to your server
3. Configure your web server to serve the `index.html` file

## Project Structure

```
bamboora/
├── images/              # Product and hero images
├── src/
│   ├── components/      # Reusable components (Navbar, Footer)
│   ├── pages/          # Page components (Home, Products, etc.)
│   ├── App.jsx         # Main app component
│   ├── main.jsx        # Entry point
│   └── index.css       # Global styles
├── index.html
├── package.json
├── tailwind.config.js
└── vite.config.js
```

## Color Palette

- Primary Green: #1B5E20
- Bamboo Beige: #F5F0E6
- Dark Forest: #0D1F14
- Accent Gold: #C8A96A

## Typography

- Headings: Playfair Display
- Body: Inter

## License

© 2026 BAMBOORA - Sustainable Bamboo Craft Initiative
