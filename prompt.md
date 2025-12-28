To build this project in your new React/TSX repository using Cursor, use the following structured prompt. This prompt consolidates the technical logic, the specific assets you've provided, and your unique requirements for city markers and realism.

### The Ultimate Cursor Prompt

> **Role:** Senior Creative Developer & Three.js Expert
> **Objective:** Build a high-fidelity, interactive 3D Earth globe in a React/TypeScript project using `@react-three/fiber` and `@react-three/drei`.
> **1. Core Infrastructure:**
> * Create a main component `RealisticGlobe.tsx` and a sub-component `CityMarker.tsx`.
> * Use `IcosahedronGeometry(1, 12)` for all spherical layers to ensure smooth curvature.
> * Apply a `-23.4` degree Z-axis tilt to a parent `group` to simulate Earth's axial tilt.
> 
> 
> **2. Realistic Texturing (Using provided files in `/public/textures/`):**
> * **Surface:** Apply `earthmap1k.jpg` as the main map.
> * **Topography:** Use `earthbump1k.jpg` for the `bumpMap` with a scale of `0.05` to create terrain relief.
> * **Reflections:** Use `earthspec1k.jpg` as a `specularMap` so oceans reflect light while landmasses remain matte.
> * **Night Lights:** Apply `earthlights1k.jpg` as a separate layer with `THREE.AdditiveBlending` so city lights appear on the dark side.
> * **Clouds:** Create a cloud layer at scale `1.015` using `earthcloudmaptrans.jpg`. Set `transparent: true`, `opacity: 0.4`, and use `AdditiveBlending`.
> 
> 
> **3. Atmospheric & Visual Effects:**
> * **Fresnel Shader:** Implement a custom Fresnel Shader material (provided in `FresnelMaterial.ts`) on a mesh scaled at `1.02` to create a realistic blue atmospheric rim-glow.
> * **Lighting:** Place a `DirectionalLight` (Sun) at `[5, 3, 5]` and an `AmbientLight` at `0.2` intensity.
> * **No Space Background:** Set the Canvas background to a solid black or dark charcoal; do not include stars or a skybox.
> 
> 
> **4. City Markers Logic:**
> * Create a utility `latLongToVector3(lat, lon, radius)` to map GPS coordinates to the 3D sphere.
> * Place pulsating Red, Green, and Blue markers at:
> * **NYC:** `[40.7128, -74.0060]`
> * **SF:** `[37.7749, -122.4194]`
> * **Chicago:** `[41.8781, -87.6298]`
> 
> 
> 
> 
> **5. Animation Loop:**
> * Use `useFrame` to rotate the Earth slowly on the Y-axis.
> * Make the cloud layer rotate slightly faster than the Earth to simulate atmospheric drift.
> 
> 
> **Files to reference:** Use the code in `src/utils/FresnelMaterial.ts` for the shader logic and coordinate conversion.

---

### Implementation Checklist

Before running the prompt, ensure your workspace is ready:

1. **Dependency Check:** Confirm `three`, `@react-three/fiber`, and `@react-three/drei` are installed.
2. **Asset Check:** Ensure all 5 `.jpg` files you provided are in your `public/textures/` folder.
3. **Context:** Attach the `FresnelMaterial.ts` file to the Cursor chat (by typing `@FresnelMaterial.ts`) so it can see the shader code provided in the previous turn.

Would you like me to generate a `package.json` with the exact versioning needed for these Three.js libraries?