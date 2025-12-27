# Brain Endovascular Therapeutics R&D Lab Website

A professional, single-page website for the Brain Endovascular Therapeutics R&D Lab at UNIGE/HUG, built with Next.js, TypeScript, and Tailwind CSS.

## Features

- **Responsive Design**: Mobile-first, fully responsive layout
- **Smooth Scrolling**: Single-page navigation with smooth scroll animations
- **Dynamic Content**: Easy-to-edit JSON data files for updates, publications, team, and funding
- **LinkedIn Integration**: Support for embedded LinkedIn posts (with fallback to manual updates)
- **SEO Optimized**: Complete metadata, OpenGraph tags, and semantic HTML
- **Accessible**: WCAG-compliant markup and keyboard navigation
- **Fast & Lightweight**: Minimal dependencies, optimized performance

## Getting Started

### Prerequisites

- Node.js 18+ and npm (or yarn/pnpm)

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd betlab-webapp-01
```

2. Install dependencies:
```bash
npm install
```

3. Run the development server:
```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser.

### Build for Production

```bash
npm run build
npm start
```

The production build will be in the `.next` folder.

## Editing Content

All content is stored in JSON files in the `data/` directory for easy editing:

### Updates (`data/updates.json`)

Manual updates displayed when LinkedIn embed mode is disabled. Each update has:
- `date`: Publication date (YYYY-MM-DD)
- `title`: Update headline
- `content`: Brief description
- `link`: Optional link URL (use `null` if none)

### Research Topics (`data/research-topics.json`)

Research topic cards with:
- `title`: Topic name
- `description`: Detailed description
- `icon`: Icon identifier (`ai`, `robotics`, `modeling`, `validation`, `clinical`)

### Publications (`data/publications.json`)

Publication entries with:
- `title`: Paper title
- `authors`: Author list
- `venue`: Journal/conference name
- `year`: Publication year
- `link`: URL to paper (optional)
- `tags`: Array of tags (`AI`, `Robotics`, `Modeling`, `Clinical`)

### Team (`data/team.json`)

Team member information:
- `name`: Full name
- `role`: Job title/role
- `focus`: Brief research focus description

### Funding (`data/funding.json`)

Funding sources and partners:
- `name`: Organization name
- `description`: Brief description (optional)
- `period`: Funding period (optional)

## LinkedIn Integration

### Adding LinkedIn Posts

The website supports two modes for displaying updates:

1. **LinkedIn Embed Mode** (default): Embed specific LinkedIn posts
2. **Manual Updates Mode**: Display updates from `data/updates.json`

#### To Add LinkedIn Embeds:

1. Go to the LinkedIn post you want to embed
2. Click the three dots (⋯) on the post
3. Select "Embed this post"
4. Copy the embed code (HTML/iframe)
5. Open `components/LinkedInEmbed.tsx`
6. Replace the placeholder divs with the actual embed code

**Important Notes:**
- LinkedIn only allows embedding specific posts, not a full feed
- Each post must be embedded individually
- The embed code should be placed inside the placeholder divs
- LinkedIn company page: https://www.linkedin.com/company/brain-endovascular-therapeutics/

#### Recommended Approach:

For best results, embed 3-6 featured posts that represent your latest and most important updates. Users can toggle between LinkedIn embeds and manual updates using the toggle button in the Updates section.

## Deployment

### Deploy to Vercel (Recommended)

1. **Push to GitHub**:
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git remote add origin <your-github-repo-url>
   git push -u origin main
   ```

2. **Connect to Vercel**:
   - Go to [vercel.com](https://vercel.com)
   - Sign in with your GitHub account
   - Click "New Project"
   - Import your GitHub repository
   - Vercel will auto-detect Next.js settings
   - Click "Deploy"

3. **Automatic Deployments**:
   - Every push to `main` branch triggers a new deployment
   - Preview deployments are created for pull requests

### Environment Variables

No environment variables are required for basic functionality. If you add features requiring API keys or external services, add them in the Vercel dashboard under Project Settings → Environment Variables.

### Custom Domain

1. In Vercel dashboard, go to Project Settings → Domains
2. Add your custom domain
3. Follow DNS configuration instructions

## Project Structure

```
betlab-webapp-01/
├── app/
│   ├── layout.tsx          # Root layout with metadata
│   ├── page.tsx             # Main page component
│   └── globals.css          # Global styles and Tailwind
├── components/
│   ├── Navbar.tsx           # Sticky navigation
│   ├── Hero.tsx             # Hero section
│   ├── Updates.tsx          # Updates section
│   ├── LinkedInEmbed.tsx    # LinkedIn post embeds
│   ├── Research.tsx          # Research topics
│   ├── Publications.tsx     # Publications with filters
│   ├── Team.tsx             # Team members grid
│   ├── Funding.tsx          # Funding partners
│   ├── Contact.tsx          # Contact form and cards
│   └── Footer.tsx           # Footer
├── data/
│   ├── updates.json         # Manual updates data
│   ├── research-topics.json  # Research topics
│   ├── publications.json     # Publications
│   ├── team.json            # Team members
│   └── funding.json         # Funding sources
├── public/                  # Static assets (favicon, etc.)
├── package.json
├── tsconfig.json
├── tailwind.config.ts
├── next.config.mjs
└── README.md
```

## Customization

### Favicon

Replace `public/favicon.ico` with your own favicon. You can use online tools to generate a favicon from an image, or create one using design software.

### Colors

Edit `tailwind.config.ts` to change the color scheme. The primary color is defined in the `colors.primary` section.

### Fonts

Change the font in `app/layout.tsx` by importing a different Google Font and updating the `inter` variable.

### Animations

Scroll animations are handled via Intersection Observer in `app/page.tsx`. Customize animation classes in `app/globals.css`.

## SEO

The site includes:
- Semantic HTML structure
- Meta tags (title, description, keywords)
- OpenGraph tags for social sharing
- Twitter Card metadata
- Proper heading hierarchy
- Alt text placeholders (add actual alt text for images)

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## License

This project is proprietary and confidential.

## Contact

For questions or issues, contact the lab at: contact@betlab.example

---

**Built with Next.js, TypeScript, and Tailwind CSS**

