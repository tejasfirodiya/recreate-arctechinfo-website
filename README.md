# ArcTechInfo Website

A Next.js 16 website built with React 19, TypeScript, Tailwind CSS, and shadcn/ui components.

## Prerequisites

- Node.js (v18 or higher recommended)
- npm (comes with Node.js) or pnpm

## Setup on a New Machine

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd recreate-arctechinfo-website
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```
   
   Or if using pnpm:
   ```bash
   pnpm install
   ```

3. **Run the development server**
   ```bash
   npm run dev
   ```
   
   Or with pnpm:
   ```bash
   pnpm dev
   ```

4. **Open your browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

## Available Scripts

- `npm run dev` - Start the development server
- `npm run build` - Build the production application
- `npm start` - Start the production server

## Build for Production

```bash
npm run build
npm start
```

## Project Structure

- `app/` - Next.js app directory with pages and layouts
- `components/` - Reusable React components
- `lib/` - Utility functions and configurations
- `public/` - Static assets

## Tech Stack

- **Framework**: Next.js 16.4.6
- **UI Library**: React 19
- **Styling**: Tailwind CSS 4.3.3
- **Components**: shadcn/ui, Base UI
- **Language**: TypeScript 5.7.3
- **Icons**: Lucide React
- **CMS**: v0-cms
