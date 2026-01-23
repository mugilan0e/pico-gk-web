# PicoGK Web - Frontend

Modern React web interface for generating 3D models using PicoGK.

## Features

- 🚀 Generate Rocket Nozzles with custom dimensions
- 🔮 Generate Gyroid structures
- 🎨 Premium dark mode UI with Tailwind CSS
- 📦 Real-time 3D preview with Three.js
- ⬇️ Download generated STL files
- 📱 Responsive design

## Tech Stack

- React + Vite
- Tailwind CSS
- Three.js + React Three Fiber
- React Three Drei

## Local Development

1. Install dependencies:
```bash
npm install
```

2. Create `.env` file:
```bash
cp .env.example .env
```

3. Update the API URL in `.env`:
```
VITE_API_URL=https://your-backend.onrender.com
```

4. Start dev server:
```bash
npm run dev
```

5. Open http://localhost:5173

## Build for Production

```bash
npm run build
```

The build output will be in the `dist/` folder.

## Deploy to Netlify

1. Push code to GitHub
2. Go to Netlify dashboard
3. Click "New site from Git"
4. Select your repository
5. Set build settings:
   - **Build command**: `npm run build`
   - **Publish directory**: `dist`
6. Add environment variable:
   - **Key**: `VITE_API_URL`
   - **Value**: Your Render.com backend URL
7. Deploy!

## Usage

1. Select model type (Rocket Nozzle or Gyroid)
2. Adjust parameters using the sliders
3. Click "Generate 3D Model"
4. View the model in the 3D preview
5. Download the STL file when ready
