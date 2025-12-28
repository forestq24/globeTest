# Realistic Interactive Earth Globe

A high-fidelity, interactive 3D Earth globe built with React, TypeScript, and Three.js using `@react-three/fiber` and `@react-three/drei`.

## Tech Stack

- **React 19** - UI library
- **TypeScript** - Type safety
- **Vite** - Build tool and dev server
- **Three.js** - 3D graphics library
- **@react-three/fiber** - React renderer for Three.js
- **@react-three/drei** - Useful helpers for react-three-fiber

## Getting Started

### Install Dependencies

```bash
npm install
```

### Download Earth Textures

**Important:** Before running the app, you need to download Earth texture files and place them in `public/textures/`:

1. **earthmap1k.jpg** - Main color map
2. **earthspec1k.jpg** - Specular map (shininess)
3. **earthlights1k.jpg** - City lights map
4. **earthbump1k.jpg** - Bump map (mountains)
5. **earthcloudmaptrans.jpg** - Transparent clouds map

Download from [Planetary Pixel Emporium](https://www.solarsystemscope.com/textures/) or search for "Planetary Pixel Emporium earth textures".

### Development Server

```bash
npm run dev
```

The app will be available at `http://localhost:5173`

### Build for Production

```bash
npm run build
```

### Preview Production Build

```bash
npm run preview
```

## Project Structure

```
src/
  ├── components/
  │   ├── RealisticGlobe.tsx  # Main Earth globe component
  │   └── CityMarker.tsx       # City marker component
  ├── utils/
  │   └── FresnelMaterial.ts   # Fresnel shader and coordinate utilities
  ├── App.tsx                  # Main app component with Canvas
  ├── main.tsx                 # Entry point
  └── index.css                # Global styles

public/
  └── textures/                # Earth texture files (you need to add these)
```

## Features

- ✅ **Realistic Earth Rendering**
  - High-detail surface with bump mapping
  - Specular reflections on oceans
  - City lights visible on the dark side
  - Animated cloud layer
  - Atmospheric Fresnel glow effect

- ✅ **Interactive Controls**
  - Orbit controls (zoom, rotate, pan)
  - Smooth camera movements
  - Responsive to window resizing

- ✅ **City Markers**
  - Pulsating markers at NYC, San Francisco, and Chicago
  - Easy to add more cities

- ✅ **Earth Physics**
  - Axial tilt (-23.4°)
  - Realistic rotation speed
  - Cloud layer rotates slightly faster than Earth

## Customization

### Adding More Cities

Edit `src/components/RealisticGlobe.tsx` and add more `CityMarker` components:

```tsx
<CityMarker lat={LATITUDE} lon={LONGITUDE} name="City Name" color="#FF00FF" />
```

### Adjusting Earth Appearance

Modify constants in `src/components/RealisticGlobe.tsx`:
- `EARTH_RADIUS` - Size of the globe
- `EARTH_DETAIL` - Smoothness (higher = smoother but slower)
- `EARTH_TILT_RAD` - Axial tilt angle
- Rotation speeds in `useFrame` hook

### Customizing Atmosphere

Edit `src/utils/FresnelMaterial.ts` to change the atmospheric glow color:

```typescript
getFresnelMat({ rimHex: 0x0088ff, facingHex: 0x000000 })
```
