import * as THREE from 'three';

// Utility function to create a Fresnel Shader Material for the atmospheric glow
export const getFresnelMat = ({ rimHex = 0x0088ff, facingHex = 0x000000 } = {}) => {
  const uniforms = {
    color1: { value: new THREE.Color(rimHex) },
    color2: { value: new THREE.Color(facingHex) },
  };

  return new THREE.ShaderMaterial({
    uniforms,
    vertexShader: `
      varying float vReflectionFactor;

      void main() {
        vec4 mvPosition = modelViewMatrix * vec4( position, 1.0 );
        vec4 worldPosition = modelMatrix * vec4( position, 1.0 );
        vec3 worldNormal = normalize( mat3( modelMatrix[0].xyz, modelMatrix[1].xyz, modelMatrix[2].xyz ) * normal );
        vec3 I = worldPosition.xyz - cameraPosition;

        // Fresnel calculation for the rim-light effect
        vReflectionFactor = 0.1 + 1.0 * pow( 1.0 + dot( normalize( I ), worldNormal ), 4.0 );

        gl_Position = projectionMatrix * mvPosition;
      }
    `,
    fragmentShader: `
      uniform vec3 color1;
      uniform vec3 color2;
      varying float vReflectionFactor;

      void main() {
        // Clamp reflection factor to 0-1 range
        float f = clamp( vReflectionFactor, 0.0, 1.0 );
        // Mix between facing color (transparent black) and rim color (blue)
        gl_FragColor = vec4(mix(color2, color1, f), f);
      }
    `,
    transparent: true,
    blending: THREE.AdditiveBlending, // Makes the glow additive
    side: THREE.BackSide, // Render on the inside of the sphere for best effect
  });
};

// Utility function to convert Lat/Long to 3D Vector3 position on a sphere
export const latLongToVector3 = (lat: number, lon: number, radius: number = 1) => {
  const phi = (90 - lat) * (Math.PI / 180); // Convert latitude to polar angle
  const theta = lon * (Math.PI / 180); // Convert longitude to azimuthal angle (removed +180 offset)

  // Spherical to Cartesian coordinates
  const x = -(radius * Math.sin(phi) * Math.cos(theta));
  const z = radius * Math.sin(phi) * Math.sin(theta);
  const y = radius * Math.cos(phi);

  return [x, y, z] as [number, number, number]; // Return as a tuple for R3F `position` prop
};

