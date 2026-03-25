import { useRef, useMemo, useState, useEffect, useCallback } from 'react';
import { Canvas, useFrame, useLoader, useThree } from '@react-three/fiber';
import { OrbitControls, Html } from '@react-three/drei';
import * as THREE from 'three';
import { TextureLoader } from 'three';
import { useCMSStore } from '@/store/cmsStore';

/* ─────────── Country coordinates ─────────── */
const countryCoords: Record<string, [number, number]> = {
  'Grecia': [39.07, 21.82], 'España': [40.42, -3.70], 'Italia': [41.90, 12.50],
  'Francia': [48.86, 2.35], 'Alemania': [52.52, 13.41], 'Portugal': [38.72, -9.14],
  'Polonia': [52.23, 21.01], 'Rumanía': [44.43, 26.10], 'Irlanda': [53.35, -6.26],
  'Países Bajos': [52.37, 4.90], 'Suecia': [59.33, 18.07], 'Finlandia': [60.17, 24.94],
  'Bélgica': [50.85, 4.35], 'Austria': [48.21, 16.37], 'Croacia': [45.82, 15.98],
  'Turquía': [41.01, 28.98], 'Chipre': [35.17, 33.36], 'Malta': [35.90, 14.51],
  'Dinamarca': [55.68, 12.57], 'Noruega': [59.91, 10.75], 'República Checa': [50.08, 14.44],
  'Hungría': [47.50, 19.04], 'Bulgaria': [42.70, 23.32], 'Eslovaquia': [48.15, 17.11],
  'Eslovenia': [46.06, 14.51], 'Estonia': [59.44, 24.75], 'Letonia': [56.95, 24.11],
  'Lituania': [54.69, 25.28], 'Luxemburgo': [49.61, 6.13], 'Islandia': [64.15, -21.94],
};

const MONCADA: [number, number] = [39.5485, -0.3947];
const R = 2; // globe radius

/* ─────────── Helpers ─────────── */
function latLngToVec3(lat: number, lng: number, r: number = R): THREE.Vector3 {
  const phi = (90 - lat) * (Math.PI / 180);
  const theta = (lng + 180) * (Math.PI / 180);
  return new THREE.Vector3(
    -(r * Math.sin(phi) * Math.cos(theta)),
    r * Math.cos(phi),
    r * Math.sin(phi) * Math.sin(theta),
  );
}

function buildArc(from: THREE.Vector3, to: THREE.Vector3, segments = 48): THREE.BufferGeometry {
  const mid = from.clone().add(to).multiplyScalar(0.5);
  const dist = from.distanceTo(to);
  mid.normalize().multiplyScalar(R + dist * 0.35);
  const curve = new THREE.QuadraticBezierCurve3(from, mid, to);
  return new THREE.BufferGeometry().setFromPoints(curve.getPoints(segments));
}

/* ─────────── Earth with NASA texture ─────────── */
function Earth() {
  const cloudsRef = useRef<THREE.Mesh>(null);
  const earthTex = useLoader(TextureLoader, 'https://unpkg.com/three-globe@2.31.1/example/img/earth-blue-marble.jpg');
  const bumpTex = useLoader(TextureLoader, 'https://unpkg.com/three-globe@2.31.1/example/img/earth-topology.png');

  useFrame((_, dt) => {
    if (cloudsRef.current) cloudsRef.current.rotation.y += dt * 0.012;
  });

  return (
    <group>
      <mesh>
        <sphereGeometry args={[R, 64, 64]} />
        <meshPhongMaterial map={earthTex} bumpMap={bumpTex} bumpScale={0.03} specular={new THREE.Color('#111')} shininess={5} />
      </mesh>
      <mesh ref={cloudsRef}>
        <sphereGeometry args={[R * 1.005, 48, 48]} />
        <meshPhongMaterial color="#6699cc" transparent opacity={0.035} />
      </mesh>
      <mesh>
        <sphereGeometry args={[R * 1.06, 32, 32]} />
        <meshBasicMaterial color="#4488ff" transparent opacity={0.07} side={THREE.BackSide} />
      </mesh>
    </group>
  );
}

/* ─────────── 3D Pin ─────────── */
function Pin({ position, color, size = 0.04, label, sublabel, pulse = false }: {
  position: THREE.Vector3; color: string; size?: number;
  label: string; sublabel?: string; pulse?: boolean;
}) {
  const headRef = useRef<THREE.Mesh>(null);
  const elevated = position.clone().normalize().multiplyScalar(R + 0.01);
  const tip = position.clone().normalize().multiplyScalar(R + 0.1);

  useFrame(({ clock }) => {
    if (headRef.current && pulse) {
      headRef.current.scale.setScalar(1 + Math.sin(clock.getElapsedTime() * 3) * 0.3);
    }
  });

  return (
    <group>
      {/* Stick */}
      <line>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[new Float32Array([elevated.x, elevated.y, elevated.z, tip.x, tip.y, tip.z]), 3]} />
        </bufferGeometry>
        <lineBasicMaterial color={color} transparent opacity={0.7} />
      </line>
      {/* Head */}
      <mesh ref={headRef} position={tip}>
        <sphereGeometry args={[size, 12, 12]} />
        <meshBasicMaterial color={color} />
      </mesh>
      {/* Ring */}
      <mesh position={elevated}>
        <ringGeometry args={[size * 0.6, size * 1.4, 20]} />
        <meshBasicMaterial color={color} transparent opacity={0.2} side={THREE.DoubleSide} />
      </mesh>
      {/* Label */}
      <Html position={tip} distanceFactor={6} style={{ pointerEvents: 'none' }} center>
        <div className="select-none" style={{ transform: 'translateY(-18px)' }}>
          <div className="bg-white/95 dark:bg-gray-900/95 backdrop-blur text-[10px] font-semibold px-2 py-0.5 rounded-md shadow-lg border border-gray-200/40 dark:border-gray-700/40 whitespace-nowrap text-center leading-tight">
            {label}
            {sublabel && <span className="block text-[9px] font-normal text-gray-500 dark:text-gray-400">{sublabel}</span>}
          </div>
        </div>
      </Html>
    </group>
  );
}

/* ─────────── Arc lines + animated particles ─────────── */
function ArcsAndParticles({ origin, dests }: { origin: THREE.Vector3; dests: { pos: THREE.Vector3; color: string }[] }) {
  const arcGeometries = useMemo(() => dests.map(d => buildArc(origin, d.pos)), [origin, dests]);
  const curves = useMemo(() => dests.map(d => {
    const mid = origin.clone().add(d.pos).multiplyScalar(0.5);
    const dist = origin.distanceTo(d.pos);
    mid.normalize().multiplyScalar(R + dist * 0.35);
    return new THREE.QuadraticBezierCurve3(origin, mid, d.pos);
  }), [origin, dests]);

  const particleRefs = useRef<(THREE.Mesh | null)[]>([]);

  useFrame(({ clock }) => {
    const t = (clock.getElapsedTime() * 0.12) % 1;
    curves.forEach((c, i) => {
      const mesh = particleRefs.current[i];
      if (mesh) {
        const p = c.getPoint(t);
        mesh.position.set(p.x, p.y, p.z);
      }
    });
  });

  return (
    <group>
      {arcGeometries.map((geo, i) => (
        <line key={`arc-${i}`}>
          <primitive object={geo} attach="geometry" />
          <lineBasicMaterial color={dests[i]?.color ?? '#39FF14'} transparent opacity={0.5} />
        </line>
      ))}
      {dests.map((d, i) => (
        <mesh key={`particle-${i}`} ref={(el) => { particleRefs.current[i] = el; }}>
          <sphereGeometry args={[0.02, 8, 8]} />
          <meshBasicMaterial color={d.color} />
        </mesh>
      ))}
    </group>
  );
}

/* ─────────── Stars background ─────────── */
function Stars() {
  const ref = useRef<THREE.Points>(null);
  const positions = useMemo(() => {
    const p = new Float32Array(300 * 3);
    for (let i = 0; i < 300; i++) {
      const r = 5 + Math.random() * 5;
      const t = Math.random() * Math.PI * 2;
      const ph = Math.acos(2 * Math.random() - 1);
      p[i * 3] = r * Math.sin(ph) * Math.cos(t);
      p[i * 3 + 1] = r * Math.cos(ph);
      p[i * 3 + 2] = r * Math.sin(ph) * Math.sin(t);
    }
    return p;
  }, []);
  useFrame((_, dt) => { if (ref.current) ref.current.rotation.y += dt * 0.004; });
  return (
    <points ref={ref}>
      <bufferGeometry><bufferAttribute attach="attributes-position" args={[positions, 3]} /></bufferGeometry>
      <pointsMaterial color="#aaccff" size={0.02} transparent opacity={0.5} sizeAttenuation />
    </points>
  );
}

/* ─────────── Gentle auto-rotate ─────────── */
function AutoRotate() {
  const { camera } = useThree();
  const angleRef = useRef(0);
  const rDist = useRef(camera.position.length());
  useFrame((_, dt) => {
    angleRef.current += dt * 0.04;
    const rd = rDist.current;
    camera.position.x = rd * Math.sin(angleRef.current) * Math.sin(Math.PI * 0.42);
    camera.position.z = rd * Math.cos(angleRef.current) * Math.sin(Math.PI * 0.42);
    camera.position.y = rd * Math.cos(Math.PI * 0.42);
    camera.lookAt(0, 0, 0);
  });
  return null;
}

/* ─────────── Scene ─────────── */
function GlobeScene({ userLocation }: { userLocation: [number, number] | null }) {
  const mobilities = useCMSStore(s => s.mobilities);
  const originPos = useMemo(() => latLngToVec3(MONCADA[0], MONCADA[1], R + 0.01), []);
  const userPos = useMemo(() => userLocation ? latLngToVec3(userLocation[0], userLocation[1], R + 0.01) : null, [userLocation]);

  const dests = useMemo(() => {
    const seen = new Set<string>();
    return mobilities
      .filter(m => m.visible && countryCoords[m.country])
      .filter(m => { if (seen.has(m.country)) return false; seen.add(m.country); return true; })
      .map(m => ({ country: m.country, flag: m.flag, pos: latLngToVec3(countryCoords[m.country][0], countryCoords[m.country][1], R + 0.01), color: '#39FF14' }));
  }, [mobilities]);

  return (
    <>
      <ambientLight intensity={0.5} />
      <directionalLight position={[5, 3, 5]} intensity={1} />
      <directionalLight position={[-3, -2, -4]} intensity={0.25} color="#4488ff" />

      <Earth />
      <Stars />

      <Pin position={originPos} color="#FFCC00" size={0.05} label="📍 IES ETG · Moncada" sublabel="Origen Erasmus+" pulse />
      {userPos && <Pin position={userPos} color="#FF006E" size={0.04} label="📌 Tu ubicación" pulse />}
      {dests.map(d => <Pin key={d.country} position={d.pos} color="#39FF14" size={0.035} label={`${d.flag} ${d.country}`} />)}

      <ArcsAndParticles origin={originPos} dests={dests} />

      <OrbitControls enableZoom={false} enablePan={false} rotateSpeed={0.4} minPolarAngle={Math.PI * 0.15} maxPolarAngle={Math.PI * 0.85} />
      <AutoRotate />
    </>
  );
}

/* ─────────── Wrapper ─────────── */
interface Props { className?: string; }

const InteractiveGlobe = ({ className = '' }: Props) => {
  const [userLoc, setUserLoc] = useState<[number, number] | null>(null);

  const geolocate = useCallback(() => {
    if ('geolocation' in navigator) {
      navigator.geolocation.getCurrentPosition(
        (p) => setUserLoc([p.coords.latitude, p.coords.longitude]),
        () => {},
        { enableHighAccuracy: false, timeout: 8000 },
      );
    }
  }, []);

  useEffect(() => { geolocate(); }, [geolocate]);

  return (
    <div className={className} style={{ width: '100%', height: '100%', minHeight: '260px' }}>
      <Canvas
        camera={{ position: [0, 1.5, 5], fov: 42 }}
        dpr={[1, 2]}
        gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
        style={{ background: 'transparent' }}
      >
        <GlobeScene userLocation={userLoc} />
      </Canvas>
    </div>
  );
};

export default InteractiveGlobe;