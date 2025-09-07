# Glimmer Weather - AI-Powered Weather Intelligence

A beautiful, modern weather application built with React, TypeScript, and Tailwind CSS. Features glassmorphism design, smooth animations, and intelligent weather data visualization.

## Features

- 🌤️ Real-time weather data for any city
- 📊 Interactive temperature charts and hourly forecasts
- 🎨 Beautiful glassmorphism UI with smooth animations
- 📱 Fully responsive design
- 🌍 Location-based weather detection
- ⚡ Fast and lightweight

## Setup Instructions

### 1. Get a Free OpenWeatherMap API Key

1. Visit [OpenWeatherMap](https://openweathermap.org/api)
2. Sign up for a free account
3. Go to your API keys section
4. Copy your API key

### 2. Configure the API Key

1. Open `src/services/weatherService.ts`
2. Replace `YOUR_API_KEY_HERE` with your actual API key:
   ```typescript
   const API_KEY = 'your_actual_api_key_here';
   ```

### 3. Install and Run

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build
```

## Technologies Used

- **React 18** - Modern React with hooks
- **TypeScript** - Type-safe development
- **Vite** - Fast build tool and dev server
- **Tailwind CSS** - Utility-first CSS framework
- **shadcn/ui** - Beautiful UI components
- **GSAP** - Smooth animations
- **Recharts** - Data visualization
- **Axios** - HTTP client
- **OpenWeatherMap API** - Weather data

## Project Structure

```
src/
├── components/
│   ├── ui/           # Reusable UI components
│   └── weather/      # Weather-specific components
├── services/         # API services
├── hooks/           # Custom React hooks
├── data/            # Static data
└── pages/           # Page components
```

## Development

The app includes mock data fallbacks, so it will work even without an API key for development purposes. However, for production use, you'll need a valid OpenWeatherMap API key.

## Deployment

This project can be deployed to any static hosting service like Vercel, Netlify, or GitHub Pages.

## How can I edit this code?

There are several ways of editing your application.

**Use Lovable**

Simply visit the [Lovable Project](https://lovable.dev/projects/b99ec3ce-1570-4c6d-b903-aa46aa95245a) and start prompting.

Changes made via Lovable will be committed automatically to this repo.

**Use your preferred IDE**

If you want to work locally using your own IDE, you can clone this repo and push changes. Pushed changes will also be reflected in Lovable.

The only requirement is having Node.js & npm installed - [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating)

Follow these steps:

```sh
# Step 1: Clone the repository using the project's Git URL.
git clone <YOUR_GIT_URL>

# Step 2: Navigate to the project directory.
cd <YOUR_PROJECT_NAME>

# Step 3: Install the necessary dependencies.
npm i

# Step 4: Start the development server with auto-reloading and an instant preview.
npm run dev
```

**Edit a file directly in GitHub**

- Navigate to the desired file(s).
- Click the "Edit" button (pencil icon) at the top right of the file view.
- Make your changes and commit the changes.

**Use GitHub Codespaces**

- Navigate to the main page of your repository.
- Click on the "Code" button (green button) near the top right.
- Select the "Codespaces" tab.
- Click on "New codespace" to launch a new Codespace environment.
- Edit files directly within the Codespace and commit and push your changes once you're done.

## What technologies are used for this project?

This project is built with:

- Vite
- TypeScript
- React
- shadcn-ui
- Tailwind CSS

## How can I deploy this project?

Simply open [Lovable](https://lovable.dev/projects/b99ec3ce-1570-4c6d-b903-aa46aa95245a) and click on Share -> Publish.

## Can I connect a custom domain to my Lovable project?

Yes, you can!

To connect a domain, navigate to Project > Settings > Domains and click Connect Domain.

Read more here: [Setting up a custom domain](https://docs.lovable.dev/tips-tricks/custom-domain#step-by-step-guide)
