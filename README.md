# AI Consulting Landing Page

A modern, responsive landing page for an AI consulting company, built with React, TypeScript, and Vite.

## Features

- **Responsive Design**: Optimized for all screen sizes from mobile to desktop
- **Light Theme**: Clean, professional white/gray design with indigo accent colors
- **Smooth Navigation**: Click-to-scroll navigation with fixed header
- **Animated Sections**: Scroll-triggered animations using Framer Motion
- **Functional Contact Form**: Web3Forms integration for email submissions
- **SEO Optimized**: Meta tags and semantic HTML

## Tech Stack

- **Framework**: React 19 with TypeScript
- **Build Tool**: Vite 6
- **Styling**: Tailwind CSS 3
- **Animations**: Framer Motion
- **Icons**: Lucide React

## Project Structure

```
src/
├── components/
│   ├── layout/     # Navbar, Footer
│   ├── sections/   # Hero, Services, Benefits, etc.
│   └── ui/         # Button, Card, Section
├── hooks/          # Custom React hooks
├── data/           # Content configuration
├── utils/          # Helper functions
└── App.tsx         # Main app component
```

## Getting Started

### Prerequisites

- Node.js 18+
- npm or pnpm

### Installation

```bash
# Install dependencies
npm install
```

### Development

```bash
# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

## Environment Variables

Create a `.env` file in the root directory:

```env
VITE_WEB3FORMS_ACCESS_KEY=your_web3forms_access_key
```

Get your free Web3Forms access key at [web3forms.com](https://web3forms.com)

## Sections

1. **Hero**: Main banner with CTAs
2. **Services**: AI consulting services offered
3. **Benefits**: Key statistics and value propositions
4. **Use Cases**: Industries served
5. **Process**: 3-step journey to AI implementation
6. **Contact**: Functional contact form

## Customization

### Content

Edit `src/data/content.ts` to update:
- Services
- Benefits
- Use cases
- Process steps
- Testimonials
- Navigation links

### Colors

Modify `tailwind.config.js` to change:
- Primary colors (indigo)
- Secondary colors
- Background/surface colors

## License

MIT