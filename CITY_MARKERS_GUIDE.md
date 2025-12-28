# City Markers Coordinate System Guide

This guide explains how to add and position city markers on the 3D globe using geographic coordinates.

---

## Table of Contents
- [Understanding the Coordinate System](#understanding-the-coordinate-system)
- [The Math Behind the Conversion](#the-math-behind-the-conversion)
- [Using the CityMarker Component](#using-the-citymarker-component)
- [Adding New Cities](#adding-new-cities)
- [Troubleshooting](#troubleshooting)

---

## Understanding the Coordinate System

### Geographic Coordinates
- **Latitude**: Ranges from -90° (South Pole) to +90° (North Pole)
  - 0° is the Equator
  - Positive values are North, negative values are South

- **Longitude**: Ranges from -180° to +180°
  - 0° is the Prime Meridian (Greenwich)
  - Positive values are East, negative values are West

### Examples
| City | Latitude | Longitude | Location |
|------|----------|-----------|----------|
| New York | 40.7128 | -74.0060 | North America (East Coast) |
| San Francisco | 37.7749 | -122.4194 | North America (West Coast) |
| London | 51.5074 | -0.1278 | Europe |
| Tokyo | 35.6762 | 139.6503 | Asia |
| Sydney | -33.8688 | 151.2093 | Australia |

---

## The Math Behind the Conversion

### Spherical to Cartesian Coordinate Conversion

The globe is treated as a sphere with radius `r = 1`. To convert latitude/longitude to 3D Cartesian coordinates (x, y, z):

```typescript
// Convert latitude to polar angle (0 at north pole, π at south pole)
const phi = (90 - lat) * (Math.PI / 180);

// Convert longitude to azimuthal angle
const theta = lon * (Math.PI / 180);

// Spherical to Cartesian coordinates
const x = -(radius * Math.sin(phi) * Math.cos(theta));
const y = radius * Math.cos(phi);
const z = radius * Math.sin(phi) * Math.sin(theta);
```

### Implementation

The conversion is handled by the `latLongToVector3` utility function located in `/src/utils/FresnelMaterial.ts`:

```typescript
export const latLongToVector3 = (lat: number, lon: number, radius: number = 1) => {
  const phi = (90 - lat) * (Math.PI / 180);
  const theta = lon * (Math.PI / 180);

  const x = -(radius * Math.sin(phi) * Math.cos(theta));
  const z = radius * Math.sin(phi) * Math.sin(theta);
  const y = radius * Math.cos(phi);

  return [x, y, z] as [number, number, number];
};
```

---

## Using the CityMarker Component

### Component Props

```typescript
interface CityMarkerProps {
  lat: number;      // Latitude (-90 to 90)
  lon: number;      // Longitude (-180 to 180)
  name: string;     // City name (for future labels)
  radius?: number;  // Distance from globe center (default: 1.005)
  color?: string;   // Marker color (default: "#000080" - navy blue)
}
```

### Basic Usage

```tsx
<CityMarker
  lat={40.7128}
  lon={-74.0060}
  name="New York City"
/>
```

### Custom Styling

```tsx
<CityMarker
  lat={51.5074}
  lon={-0.1278}
  name="London"
  radius={1.015}        // Larger offset from surface
  color="#FF0000"       // Red marker
/>
```

---

## Adding New Cities

### Method 1: Direct Addition (Current Approach)

Add markers directly in `/src/components/RealisticGlobe.tsx` inside the rotating `earthGroupRef` group:

```tsx
{/* City Markers */}
<CityMarker lat={40.7128} lon={-74.0060} name="NYC" radius={EARTH_RADIUS + 0.01} />
<CityMarker lat={37.7749} lon={-122.4194} name="SF" radius={EARTH_RADIUS + 0.01} />
<CityMarker lat={41.8781} lon={-87.6298} name="Chicago" radius={EARTH_RADIUS + 0.01} />
<CityMarker lat={51.5074} lon={-0.1278} name="London" radius={EARTH_RADIUS + 0.01} />
```

### Method 2: Array-Based Approach (Recommended for Scaling)

For easier management of multiple cities, use an array:

```tsx
// Define cities array
const CITIES = [
  { name: "New York", lat: 40.7128, lng: -74.0060 },
  { name: "San Francisco", lat: 37.7749, lng: -122.4194 },
  { name: "Chicago", lat: 41.8781, lng: -87.6298 },
  { name: "London", lat: 51.5074, lng: -0.1278 },
  { name: "Tokyo", lat: 35.6762, lng: 139.6503 },
];

// Render markers
{CITIES.map((city) => (
  <CityMarker
    key={city.name}
    lat={city.lat}
    lon={city.lng}
    name={city.name}
    radius={EARTH_RADIUS + 0.01}
  />
))}
```

---

## Troubleshooting

### Markers Not Visible
1. **Size too small**: Increase `markerSize` in `/src/components/CityMarker.tsx` (currently 0.02)
2. **Hidden by globe layers**: Increase the `radius` prop to move markers further from surface
3. **Wrong hemisphere**: Rotate the globe or check coordinate signs (North/South, East/West)

### Markers in Wrong Location
1. **Coordinate validation**: Verify latitude is between -90 and 90, longitude between -180 and 180
2. **Hemisphere confusion**: Remember negative longitude is West (Americas), positive is East (Europe/Asia/Africa)
3. **Texture alignment**: The coordinate system is aligned with standard equirectangular Earth textures

### Position Offset Issues
The `radius` parameter controls how far the marker sits from the globe's center:
- **Globe radius**: `1.0`
- **Recommended marker radius**: `1.01` (sits 0.01 units above surface)
- If markers clip into clouds or atmosphere, increase this value

### Color Not Showing
- Ensure color is a valid hex code (e.g., `"#FF0000"`)
- Check that `toneMapped={false}` is set in the material (prevents dimming)
- Try brighter colors for better visibility against the Earth texture

---

## Best Practices

1. **Consistent Radius**: Use `EARTH_RADIUS + 0.01` for all markers to keep them at the same height
2. **Meaningful Names**: Use descriptive city names for future label implementation
3. **Color Coding**: Consider using colors to represent categories (e.g., capitals, major cities, etc.)
4. **Performance**: For 100+ markers, consider using instanced meshes instead of individual components
5. **Data Source**: Verify coordinates using a reliable source like Google Maps or geographic databases

---

## Finding Coordinates for New Cities

You can find accurate coordinates using:
- **Google Maps**: Right-click on a location → Click coordinates to copy
- **OpenStreetMap**: Click "Show address" on any location
- **Geographic databases**: GeoNames, Natural Earth Data
- **APIs**: Google Geocoding API, Mapbox Geocoding

Example from Google Maps for Paris:
```
48.8566° N, 2.3522° E → lat: 48.8566, lon: 2.3522
```

---

## Technical Notes

### Globe Configuration
- **Globe Radius**: 1.0 (defined as `EARTH_RADIUS` constant)
- **Geometry**: IcosahedronGeometry with 12 subdivisions
- **Rotation**: Globe rotates around Y-axis, markers rotate with it
- **Tilt**: Earth's 23.4° axial tilt is applied to the parent group

### Marker Configuration
- **Size**: 0.02 radius (2% of globe radius)
- **Material**: MeshBasicMaterial with `toneMapped: false`
- **Default Color**: Navy blue (#000080)
- **Rendering**: No animation (static markers)

### Coordinate System Origin
- **Center**: (0, 0, 0) - Globe center
- **Y-axis**: North-South (positive Y = North Pole)
- **X-axis**: East-West
- **Z-axis**: Front-Back
