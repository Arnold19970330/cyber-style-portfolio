# Cyber Style Portfolio

Modern, cyberpunk-styled portfolio web application built with Next.js (App Router), React and TypeScript.

## Project Overview

This is a personal portfolio website featuring a cyberpunk aesthetic with smooth animations and modern UI components.

## Getting Started

### Prerequisites

- Node.js (v20.9 or higher – see `.nvmrc`)
- npm or yarn

### Installation

Follow these steps to set up the project locally:

```sh
# Step 1: Clone the repository
git clone <YOUR_GIT_URL>

# Step 2: Navigate to the project directory
cd cyber-style-portfolio

# Step 3: Install the necessary dependencies
npm install

# Step 4: Start the development server
npm run dev
```

The application will be available at `http://localhost:8080`.

### Build for Production

```sh
npm run build
```

The production build will be created in the `.next` directory. The page is statically generated (SSG).

### Run Production Build

```sh
npm run start
```

## Technologies Used

This project is built with:

- **Next.js** - React framework (App Router, static generation)
- **TypeScript** - Type-safe JavaScript
- **React** - UI library
- **shadcn-ui** - High-quality component library
- **Tailwind CSS** - Utility-first CSS framework

## Project Structure

```
cyber-style-portfolio/
├── src/
│   ├── app/            # Next.js App Router (layout, page, not-found, fonts)
│   ├── components/     # React components
│   ├── i18n/           # HU/EN translations and context
│   ├── lib/            # Utility functions
│   └── assets/         # Static assets
├── email-backend/      # Express backend server (contact form e-mails)
├── public/             # Public assets
└── ...
```

## Backend Server

The contact form posts to the separate Express backend in `email-backend/` (deployed on Render).
Its URL can be overridden with the `NEXT_PUBLIC_API_URL` environment variable.

## Available Scripts

- `npm run dev` - Start development server (Next.js)
- `npm run build` - Build for production
- `npm run start` - Serve the production build
- `npm run lint` - Run ESLint

## License

This project is private and personal.
