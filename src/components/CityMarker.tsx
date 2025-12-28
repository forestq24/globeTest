import React from 'react';
import * as THREE from 'three';
import { latLongToVector3 } from '../utils/FresnelMaterial'; // Re-using the utility

interface CityMarkerProps {
  lat: number;
  lon: number;
  name: string;
  radius?: number; // Radius of the globe
  color?: string;
}

export const CityMarker: React.FC<CityMarkerProps> = ({
  lat,
  lon,
  name,
  radius = 1.005, // Slightly above the globe surface
  color = '#000080', // Navy blue default
}) => {
  const markerSize = 0.02; // Static size for better visibility

  // Convert lat/long to 3D position
  const position = latLongToVector3(lat, lon, radius);

  return (
    <mesh position={position}>
      <sphereGeometry args={[markerSize, 16, 16]} />
      <meshBasicMaterial
        color={color}
        toneMapped={false} // Prevents tone mapping from dimming the color
      />
      {/* Optional: Add a simple text label (requires Text component from @react-three/drei) */}
      {/* <Text position={[0, markerSize * 2, 0]} fontSize={0.03} color="white" anchorX="center" anchorY="middle">
        {name}
      </Text> */}
    </mesh>
  );
};

