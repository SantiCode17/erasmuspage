import { useRef, useMemo, Suspense } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { 
  OrbitControls, 
  Sphere, 
  Stars, 
  Html,
  useTexture,
  Line
} from '@react-three/drei';
import * as THREE from 'three';

// European cities for Erasmus+ destinations
const destinations = [
  { name: 'Roma', country: 'Italia', lat: 41.9028, lng: 12.4964, projects: 3 },
  { name: 'París', country: 'Francia', lat: 48.8566, lng: 2.3522, projects: 5 },
  { name: 'Berlín', country: 'Alemania', lat: 52.5200, lng: 13.4050, projects: 4 },
  { name: 'Lisboa', country: 'Portugal', lat: 38.7223, lng: -9.1393, projects: 2 },
  { name: 'Ámsterdam', country: 'Países Bajos', lat: 52.3676, lng: 4.9041, projects: 3 },
  { name: 'Viena', country: 'Austria', lat: 48.2082, lng: 16.3738, projects: 2 },
  { name: 'Dublín', country: 'Irlanda', lat: 53.3498, lng: -6.2603, projects: 4 },
  { name: 'Estocolmo', country: 'Suecia', lat: 59.3293, lng: 18.0686, projects: 2 },
  { name: 'Praga', country: 'Chequia', lat: 50.0755, lng: 14.4378, projects: 3 },
  { name: 'Atenas', country: 'Grecia', lat: 37.9838, lng: 23.7275, projects: 2 },
];

// Convert lat/lng to 3D coordinates
const latLngToVector3 = (lat: number, lng: number, radius: number = 2): THREE.Vector3 => {
  const phi = (90 - lat) * (Math.PI / 180);
  const theta = (lng + 180) * (Math.PI / 180);
  
  const x = -(radius * Math.sin(phi) * Math.cos(theta));
  const y = radius * Math.cos(phi);
  const z = radius * Math.sin(phi) * Math.sin(theta);
  
  return new THREE.Vector3(x, y, z);
};

// Origin point (Madrid, Spain)
const origin = { lat: 40.4168, lng: -3.7038 };
const originVector = latLngToVector3(origin.lat, origin.lng);

// Destination Marker Component
interface MarkerProps {
  destination: typeof destinations[0];
  onClick?: (dest: typeof destinations[0]) => void;
}

const DestinationMarker = ({ destination, onClick }: MarkerProps) => {
  const meshRef = useRef<THREE.Mesh>(null);
  const position = latLngToVector3(destination.lat, destination.lng);
  
  useFrame(({ clock }) => {
    if (meshRef.current) {
      meshRef.current.scale.setScalar(1 + Math.sin(clock.elapsedTime * 2) * 0.1);
    }
  });

  return (
    <group position={position}>
      <mesh
        ref={meshRef}
        onClick={() => onClick?.(destination)}
        onPointerOver={() => document.body.style.cursor = 'pointer'}
        onPointerOut={() => document.body.style.cursor = 'default'}
      >
        <sphereGeometry args={[0.04, 16, 16]} />
        <meshStandardMaterial
          color="#FFCC00"
          emissive="#FFCC00"
          emissiveIntensity={0.5}
        />
      </mesh>
      
      {/* Pulsing ring */}
      <mesh rotation={[Math.PI / 2, 0, 0]}>
        <ringGeometry args={[0.06, 0.08, 32]} />
        <meshBasicMaterial color="#FFCC00" transparent opacity={0.5} />
      </mesh>
    </group>
  );
};

// Connection Line Component
interface ConnectionProps {
  start: THREE.Vector3;
  end: THREE.Vector3;
  color?: string;
}

const ConnectionLine = ({ start, end, color = '#00D9FF' }: ConnectionProps) => {
  const points = useMemo(() => {
    const curve = new THREE.QuadraticBezierCurve3(
      start,
      start.clone().add(end).multiplyScalar(0.5).normalize().multiplyScalar(2.5),
      end
    );
    return curve.getPoints(50);
  }, [start, end]);

  return (
    <Line
      points={points}
      color={color}
      lineWidth={1.5}
      transparent
      opacity={0.6}
    />
  );
};

// Floating Particles (representing students)
const FloatingParticles = () => {
  const particlesRef = useRef<THREE.Points>(null);
  
  const particles = useMemo(() => {
    const positions = new Float32Array(200 * 3);
    for (let i = 0; i < 200; i++) {
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      const r = 2.2 + Math.random() * 0.5;
      
      positions[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      positions[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
      positions[i * 3 + 2] = r * Math.cos(phi);
    }
    return positions;
  }, []);

  useFrame(({ clock }) => {
    if (particlesRef.current) {
      particlesRef.current.rotation.y = clock.elapsedTime * 0.02;
    }
  });

  return (
    <points ref={particlesRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={200}
          array={particles}
          itemSize={3}
        />
      </bufferGeometry>
      <pointsMaterial
        size={0.02}
        color="#39FF14"
        transparent
        opacity={0.6}
        sizeAttenuation
      />
    </points>
  );
};

// Earth Globe Component
const EarthGlobe = ({ onDestinationClick }: { onDestinationClick?: (dest: typeof destinations[0]) => void }) => {
  const globeRef = useRef<THREE.Group>(null);
  const { camera } = useThree();
  
  useFrame(({ clock }) => {
    if (globeRef.current) {
      // Slow auto-rotation when not interacting
      globeRef.current.rotation.y = clock.elapsedTime * 0.05;
    }
  });

  return (
    <group ref={globeRef}>
      {/* Globe base */}
      <Sphere args={[2, 64, 64]}>
        <meshStandardMaterial
          color="#003399"
          metalness={0.3}
          roughness={0.7}
          emissive="#001144"
          emissiveIntensity={0.1}
        />
      </Sphere>
      
      {/* Atmosphere glow */}
      <Sphere args={[2.05, 64, 64]}>
        <meshBasicMaterial
          color="#0066CC"
          transparent
          opacity={0.1}
          side={THREE.BackSide}
        />
      </Sphere>
      
      {/* Origin marker (Madrid) */}
      <mesh position={originVector}>
        <sphereGeometry args={[0.05, 16, 16]} />
        <meshStandardMaterial
          color="#FF006E"
          emissive="#FF006E"
          emissiveIntensity={0.8}
        />
      </mesh>
      
      {/* Destination markers */}
      {destinations.map((dest) => (
        <DestinationMarker
          key={dest.name}
          destination={dest}
          onClick={onDestinationClick}
        />
      ))}
      
      {/* Connection lines from Madrid to destinations */}
      {destinations.map((dest) => (
        <ConnectionLine
          key={`line-${dest.name}`}
          start={originVector}
          end={latLngToVector3(dest.lat, dest.lng)}
        />
      ))}
      
      {/* Floating particles */}
      <FloatingParticles />
    </group>
  );
};

// Main Globe Scene
interface GlobeSceneProps {
  onDestinationClick?: (dest: typeof destinations[0]) => void;
}

const GlobeScene = ({ onDestinationClick }: GlobeSceneProps) => {
  return (
    <>
      {/* Lighting */}
      <ambientLight intensity={0.3} />
      <pointLight position={[10, 10, 10]} intensity={1} color="#ffffff" />
      <pointLight position={[-10, -10, -10]} intensity={0.3} color="#0066CC" />
      
      {/* Background stars */}
      <Stars
        radius={100}
        depth={50}
        count={5000}
        factor={4}
        saturation={0}
        fade
        speed={1}
      />
      
      {/* Earth Globe */}
      <EarthGlobe onDestinationClick={onDestinationClick} />
      
      {/* Controls */}
      <OrbitControls
        enableZoom={true}
        enablePan={false}
        minDistance={3}
        maxDistance={8}
        autoRotate={false}
        autoRotateSpeed={0.5}
      />
    </>
  );
};

// Loading fallback
const GlobeLoader = () => (
  <div className="w-full h-full flex items-center justify-center">
    <div className="text-center">
      <div className="w-16 h-16 border-4 border-eu-blue border-t-transparent rounded-full animate-spin mx-auto mb-4" />
      <p className="text-text-secondary dark:text-gray-400">Cargando el globo...</p>
    </div>
  </div>
);

// Exported Globe Component
interface InteractiveGlobeProps {
  className?: string;
  onDestinationClick?: (destination: { name: string; country: string; projects: number }) => void;
}

const InteractiveGlobe = ({ className = '', onDestinationClick }: InteractiveGlobeProps) => {
  return (
    <div className={`relative ${className}`}>
      <Suspense fallback={<GlobeLoader />}>
        <Canvas
          camera={{ position: [0, 0, 5], fov: 45 }}
          className="touch-none"
          dpr={[1, 2]}
        >
          <GlobeScene onDestinationClick={onDestinationClick} />
        </Canvas>
      </Suspense>
    </div>
  );
};

export default InteractiveGlobe;
export { destinations };
