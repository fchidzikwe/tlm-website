# Topical Logo Mats - Next.js Website

A modern, responsive website for Topical Logo Mats built with Next.js 14, TypeScript, and Tailwind CSS.

## 🚀 Features

- **Modern Stack**: Built with Next.js 14, TypeScript, and Tailwind CSS
- **Responsive Design**: Mobile-first design that works on all devices
- **SEO Optimized**: Built-in SEO features with metadata and sitemap
- **Performance**: Optimized for speed with Next.js App Router
- **Contact Form**: Functional contact form with API route
- **Testing**: Jest and React Testing Library setup
- **Type Safe**: Full TypeScript support throughout the application

## 📁 Project Structure

```
tlm-website/
├── app/                    # Next.js App Router
│   ├── (site)/            # Route group for main site
│   │   ├── about/         # About page
│   │   ├── contact/       # Contact page
│   │   ├── gallery/       # Gallery page
│   │   ├── industries/    # Industries page
│   │   └── products/      # Products page
│   ├── api/               # API routes
│   │   └── contact/       # Contact form API
│   ├── globals.css        # Global styles
│   ├── layout.tsx         # Root layout
│   ├── page.tsx           # Home page
│   ├── sitemap.ts         # Dynamic sitemap
│   └── robots.txt/        # Robots.txt route
├── components/            # Reusable React components
│   ├── Header.tsx         # Navigation header
│   ├── Footer.tsx         # Site footer
│   ├── CTASection.tsx     # Call-to-action section
│   ├── FeatureCard.tsx    # Feature highlight cards
│   ├── Testimonial.tsx    # Customer testimonials
│   └── LogoCloud.tsx      # Partner logos display
├── lib/                   # Utility functions
│   └── utils.ts           # Common utilities
├── public/                # Static assets
│   └── logo.svg           # Company logo
├── __tests__/             # Test files
├── __mocks__/             # Jest mocks
└── Configuration files
```

## 🛠️ Installation

1. **Clone the repository:**
   ```bash
   git clone <repository-url>
   cd tlm-website
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Run the development server:**
   ```bash
   npm run dev
   ```

4. **Open your browser:**
   Navigate to [http://localhost:3000](http://localhost:3000)

## 📜 Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint
- `npm run test` - Run tests
- `npm run test:watch` - Run tests in watch mode

## 🧪 Testing

The project includes comprehensive testing setup with Jest and React Testing Library:

```bash
# Run all tests
npm run test

# Run tests in watch mode
npm run test:watch
```

## 🔧 Configuration

### Environment Variables

Create a `.env.local` file for local development:

```env
# Contact form email settings (optional)
SMTP_HOST=your-smtp-host
SMTP_PORT=587
SMTP_USER=your-email@domain.com
SMTP_PASS=your-password

# Site URL for SEO
NEXT_PUBLIC_SITE_URL=https://topicallogomats.com
```

### Tailwind CSS

The project uses a custom Tailwind configuration with brand colors:

- Primary: `#1a365d` (Navy blue)
- Secondary: `#d97706` (Orange)

## 🚀 Deployment

### Vercel (Recommended)

1. Push your code to GitHub
2. Connect your repository to Vercel
3. Deploy automatically on every push

### Other Platforms

The project can be deployed to any platform that supports Next.js:

- Netlify
- AWS Amplify
- Railway
- DigitalOcean App Platform

## 📱 Pages

- **Home** (`/`) - Hero section, features, testimonials
- **About** (`/about`) - Company story and values
- **Products** (`/products`) - Product catalog
- **Industries** (`/industries`) - Industry-specific solutions
- **Gallery** (`/gallery`) - Project showcase
- **Contact** (`/contact`) - Contact form and information

## 🎨 Components

### Reusable Components

- **Header** - Responsive navigation with mobile menu
- **Footer** - Site footer with links and contact info
- **FeatureCard** - Highlight key features
- **Testimonial** - Customer testimonials
- **CTASection** - Call-to-action sections
- **LogoCloud** - Partner/client logos

## 🔍 SEO Features

- Structured metadata for all pages
- Open Graph images
- Dynamic sitemap generation
- Robots.txt configuration
- Schema markup ready

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## 📄 License

This project is proprietary software owned by Topical Logo Mats.

## 📞 Support

For support, please contact:
- Email: info@topicallogomats.com
- Phone: (555) 123-4567

---

Built with ❤️ using Next.js, TypeScript, and Tailwind CSS
