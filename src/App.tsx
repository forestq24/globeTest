import React, { Suspense } from 'react';
import { Canvas } from '@react-three/fiber';
import { RealisticGlobe } from './components/RealisticGlobe';
import './App.css';

function App() {
  return (
    <div style={{ width: '100vw', height: '100vh', backgroundColor: '#000' }}>
      <Canvas
        camera={{ position: [0, 0, 2.5], fov: 60 }} // Initial camera position and field of view
        gl={{ antialias: true }} // Enable anti-aliasing for smoother edges
      // Optional: clearColor sets the background of the canvas
      // (default is black, so explicitly setting it is optional but clear)
      // onCreated={({ gl }) => {
      //   gl.setClearColor('#1A1A1A'); // Dark charcoal background
      // }}
      >
        <Suspense fallback={null}>
          <RealisticGlobe />
        </Suspense>
      </Canvas>
    </div>
  );
}

export default App;
