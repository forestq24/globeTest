import React, { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { OrbitControls, useTexture } from '@react-three/drei';
import * as THREE from 'three';
import { CityMarker } from './CityMarker';

const EARTH_RADIUS = 1;
const EARTH_DETAIL = 12; // Controls smoothness of icosahedron
const EARTH_TILT_RAD = -23.4 * (Math.PI / 180); // Earth's axial tilt

export const RealisticGlobe: React.FC = () => {
  const earthGroupRef = useRef<THREE.Group>(null);
  const cloudsRef = useRef<THREE.Mesh>(null);

  // Load all necessary textures
  const [earthMap, earthSpecular, earthLights, earthBump, cloudMap] = useTexture([
    '/textures/earthmap1k.jpg',
    '/textures/earthspec1k.jpg',
    '/textures/earthlights1k.jpg',
    '/textures/earthbump1k.jpg',
    '/textures/earthcloudmaptrans.jpg',
  ]);

  useFrame(({ clock }) => {
    const elapsedTime = clock.getElapsedTime();

    if (earthGroupRef.current) {
      // Rotate the entire Earth group (including base, lights, markers)
      // This rotation is applied AFTER the tilt, so it spins on its tilted axis
      earthGroupRef.current.rotation.y = elapsedTime * 0.05; // Slower Earth rotation
    }

    if (cloudsRef.current) {
      // Clouds rotate slightly faster than the Earth
      cloudsRef.current.rotation.y = elapsedTime * 0.06;
    }
  });

  return (
    <>
      {/* OrbitControls allows user interaction (zoom, rotate) */}
      <OrbitControls
        enableZoom={true}
        enablePan={true}
        enableRotate={true}
        minDistance={1.5} // Don't let user zoom too close
        maxDistance={4} // Don't let user zoom too far
      />

      {/* Lighting for the scene */}
      <ambientLight intensity={0.2} /> {/* Soft overall light */}
      <directionalLight position={[5, 3, 5]} intensity={1.5} /> {/* Sun light */}

      {/* Earth Group: Applies the axial tilt to everything inside */}
      <group rotation={[0, 0, EARTH_TILT_RAD]}>
        {/* Main Earth Rotation Group (for spinning on its tilted axis) */}
        <group ref={earthGroupRef}>
          {/* Base Earth Mesh */}
          <mesh>
            <icosahedronGeometry args={[EARTH_RADIUS, EARTH_DETAIL]} />
            <meshStandardMaterial
              map={earthMap}
              bumpMap={earthBump}
              bumpScale={0.05} // Adjust for desired mountain prominence
              roughnessMap={earthSpecular} // Specular map can act as roughness or metalness map for PBR materials
              metalness={0.0} // Not metallic
            />
          </mesh>

          {/* City Lights Layer */}
          <mesh>
            <icosahedronGeometry args={[EARTH_RADIUS, EARTH_DETAIL]} />
            <meshBasicMaterial
              map={earthLights}
              blending={THREE.AdditiveBlending} // Only adds light where texture is bright
              transparent // Required for blending
              opacity={1} // Full opacity for lights, blending handles darkness
            />
          </mesh>

          {/* Cloud Layer */}
          <mesh ref={cloudsRef} scale={1.015}> {/* Slightly larger than Earth */}
            <icosahedronGeometry args={[EARTH_RADIUS, EARTH_DETAIL]} />
            <meshStandardMaterial
              map={cloudMap}
              transparent
              opacity={0.4} // Make clouds semi-transparent
              blending={THREE.AdditiveBlending}
              depthWrite={false}
            />
          </mesh>

          {/* City Markers */}
          <CityMarker lat={40.7128} lon={-74.0060} name="NYC" radius={EARTH_RADIUS + 0.01} />
          <CityMarker lat={37.7749} lon={-122.4194} name="SF" radius={EARTH_RADIUS + 0.01} />
          <CityMarker lat={41.8781} lon={-87.6298} name="Chicago" radius={EARTH_RADIUS + 0.01} />

          {/* Add more cities as needed */}
        </group>
      </group>
    </>
  );
};

