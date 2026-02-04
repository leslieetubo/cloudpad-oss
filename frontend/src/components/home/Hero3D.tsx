import React, { useRef, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, PerspectiveCamera, Environment, Float, ContactShadows } from '@react-three/drei';
import * as THREE from 'three';

// --- Materials ---
const materials = {
    chassis: new THREE.MeshStandardMaterial({ color: '#000000', roughness: 0.8, metalness: 0.2 }),
    panel: new THREE.MeshStandardMaterial({ color: '#000000', roughness: 0.7, metalness: 0.1 }),
    // Accents
    blueGlow: new THREE.MeshStandardMaterial({ color: '#3b82f6', emissive: '#3b82f6', emissiveIntensity: 2, toneMapped: false }),
    amberGlow: new THREE.MeshStandardMaterial({ color: '#f59e0b', emissive: '#f59e0b', emissiveIntensity: 2, toneMapped: false }),
    emeraldGlow: new THREE.MeshStandardMaterial({ color: '#10b981', emissive: '#10b981', emissiveIntensity: 2, toneMapped: false }),
    lightOff: new THREE.MeshStandardMaterial({ color: '#18181b', roughness: 0.5 }),
    floor: new THREE.MeshStandardMaterial({ color: '#f4f4f5', roughness: 0.1, metalness: 0.1 }),
    cable: new THREE.MeshStandardMaterial({ color: '#18181b', roughness: 0.8 }),
    accent: new THREE.MeshStandardMaterial({ color: '#27272a', roughness: 0.2, metalness: 0.5 }),
    glass: new THREE.MeshPhysicalMaterial({ color: '#ffffff', transmission: 0.9, opacity: 0.5, transparent: true, roughness: 0.1 }),
};

// --- Components ---

const StatusLight = ({ position, colorType }: { position: [number, number, number], colorType: 'blue' | 'amber' | 'emerald' }) => {
    const mesh = useRef<THREE.Mesh>(null);
    // Random blink characteristics
    const blinkSpeed = useMemo(() => 2 + Math.random() * 8, []);
    const timeOffset = useMemo(() => Math.random() * 100, []);
    const isAlwaysOn = useMemo(() => Math.random() > 0.7, []); // 30% chance to blink, 70% solid

    useFrame((state) => {
        if (!mesh.current || isAlwaysOn) return;

        // Blink logic
        const time = state.clock.elapsedTime;
        const isOn = Math.sin(time * blinkSpeed + timeOffset) > 0;

        // We switch the material reference
        if (isOn) {
            if (colorType === 'blue') mesh.current.material = materials.blueGlow;
            else if (colorType === 'amber') mesh.current.material = materials.amberGlow;
            else mesh.current.material = materials.emeraldGlow;
        } else {
            mesh.current.material = materials.lightOff;
        }
    });

    // Initial material
    const initialMat = useMemo(() => {
        if (colorType === 'blue') return materials.blueGlow;
        if (colorType === 'amber') return materials.amberGlow;
        return materials.emeraldGlow;
    }, [colorType]);

    return (
        <mesh ref={mesh} position={position}>
            <circleGeometry args={[0.03, 16]} />
            <primitive object={initialMat} />
        </mesh>
    );
};

const ServerUnit = ({ position }: { position: [number, number, number] }) => {
    // Generate random light configuration
    const lightConfig = useMemo(() => {
        return Array.from({ length: 8 }).map(() => {
            const r = Math.random();
            if (r > 0.7) return 'emerald';
            if (r > 0.5) return 'blue';
            if (r > 0.4) return 'amber';
            return null; // Off/None
        });
    }, []);

    return (
        <group position={position}>
            {/* Unit Body */}
            <mesh position={[0, 0, 0]}>
                <boxGeometry args={[1.8, 0.18, 1.8]} />
                <primitive object={materials.panel} />
            </mesh>

            {/* Front Panel Details */}
            <group position={[0, 0, 0.91]}>
                {/* Handle Left */}
                <mesh position={[-0.8, 0, 0.05]}>
                    <boxGeometry args={[0.05, 0.12, 0.05]} />
                    <primitive object={materials.panel} />
                </mesh>
                {/* Handle Right */}
                <mesh position={[0.8, 0, 0.05]}>
                    <boxGeometry args={[0.05, 0.12, 0.05]} />
                    <primitive object={materials.panel} />
                </mesh>

                {/* Status Lights */}
                {lightConfig.map((color, i) => {
                    if (!color) return null;
                    return (
                        <StatusLight
                            key={i}
                            position={[-0.5 + i * 0.12, 0, 0.01] as [number, number, number]}
                            colorType={color as 'blue' | 'amber' | 'emerald'}
                        />
                    );
                })}
            </group>
        </group>
    );
};

const ServerRack = ({ position, rotation = [0, 0, 0] }: { position: [number, number, number], rotation?: [number, number, number] }) => {
    return (
        <group position={position} rotation={rotation as any}>
            {/* Frame */}
            <group>
                {/* Vertical Posts */}
                <mesh position={[-1, 2, -1]}>
                    <boxGeometry args={[0.1, 4, 0.1]} />
                    <primitive object={materials.chassis} />
                </mesh>
                <mesh position={[1, 2, -1]}>
                    <boxGeometry args={[0.1, 4, 0.1]} />
                    <primitive object={materials.chassis} />
                </mesh>
                <mesh position={[-1, 2, 1]}>
                    <boxGeometry args={[0.1, 4, 0.1]} />
                    <primitive object={materials.chassis} />
                </mesh>
                <mesh position={[1, 2, 1]}>
                    <boxGeometry args={[0.1, 4, 0.1]} />
                    <primitive object={materials.chassis} />
                </mesh>

                {/* Top/Bottom Plates */}
                <mesh position={[0, 4.05, 0]}>
                    <boxGeometry args={[2.2, 0.1, 2.2]} />
                    <primitive object={materials.chassis} />
                </mesh>
                <mesh position={[0, 0.05, 0]}>
                    <boxGeometry args={[2.2, 0.1, 2.2]} />
                    <primitive object={materials.chassis} />
                </mesh>
            </group>

            {/* Server Units - Increased density */}
            {Array.from({ length: 16 }).map((_, i) => (
                <ServerUnit key={i} position={[0, 0.2 + i * 0.24, 0]} />
            ))}

            {/* Side Panels (Glass-like) */}
            <mesh position={[-1.05, 2, 0]}>
                <boxGeometry args={[0.02, 3.8, 2]} />
                <meshPhysicalMaterial
                    color="#18181b"
                    transmission={0.2}
                    opacity={0.8}
                    transparent
                    roughness={0.2}
                />
            </mesh>
            <mesh position={[1.05, 2, 0]}>
                <boxGeometry args={[0.02, 3.8, 2]} />
                <meshPhysicalMaterial
                    color="#18181b"
                    transmission={0.2}
                    opacity={0.8}
                    transparent
                    roughness={0.2}
                />
            </mesh>
        </group>
    );
};

const DataPacket = ({ start, end, speed = 1, offset = 0, color = materials.blueGlow }: any) => {
    const mesh = useRef<THREE.Mesh>(null);

    useFrame((state) => {
        if (!mesh.current) return;

        const t = (state.clock.elapsedTime * speed + offset) % 2; // 0 to 2 cycle

        if (t < 1) {
            // Moving phase
            mesh.current.visible = true;
            const alpha = t; // 0 to 1
            mesh.current.position.lerpVectors(new THREE.Vector3(...start), new THREE.Vector3(...end), alpha);
            // Pulse scale
            const scale = 1 + Math.sin(t * Math.PI) * 0.5;
            mesh.current.scale.setScalar(scale);
        } else {
            // Reset/Hidden phase
            mesh.current.visible = false;
        }
    });

    return (
        <mesh ref={mesh}>
            <octahedronGeometry args={[0.08, 0]} />
            <primitive object={color} />
        </mesh>
    );
};

const CableBundle = ({ start, end, control1, control2, color }: any) => {
    const curve = useMemo(() => {
        return new THREE.CubicBezierCurve3(
            new THREE.Vector3(...start),
            new THREE.Vector3(...control1),
            new THREE.Vector3(...control2),
            new THREE.Vector3(...end)
        );
    }, [start, end, control1, control2]);

    return (
        <group>
            <mesh>
                <tubeGeometry args={[curve, 20, 0.05, 8, false]} />
                <primitive object={materials.cable} />
            </mesh>
            {/* Data packets traveling along the cable */}
            <DataPacket start={start} end={end} speed={0.5} offset={Math.random() * 2} color={color} />
            <DataPacket start={start} end={end} speed={0.5} offset={Math.random() * 2 + 1} color={color} />
        </group>
    );
};

const CentralCore = ({ position }: { position: [number, number, number] }) => {
    const mesh = useRef<THREE.Group>(null);

    useFrame((state) => {
        if (mesh.current) {
            mesh.current.rotation.y += 0.005;
            mesh.current.position.y = position[1] + Math.sin(state.clock.elapsedTime) * 0.1;
        }
    });

    return (
        <group ref={mesh} position={position}>
            {/* Core Crystal */}
            <mesh>
                <octahedronGeometry args={[0.8, 0]} />
                <primitive object={materials.blueGlow} />
            </mesh>
            {/* Inner Ring */}
            <mesh rotation={[Math.PI / 4, 0, Math.PI / 4]}>
                <torusGeometry args={[1.2, 0.05, 16, 100]} />
                <primitive object={materials.accent} />
            </mesh>
            {/* Outer Ring */}
            <mesh rotation={[-Math.PI / 4, 0, -Math.PI / 4]}>
                <torusGeometry args={[1.5, 0.05, 16, 100]} />
                <primitive object={materials.accent} />
            </mesh>
        </group>
    );
};

const FloatingShape = ({ position, scale = 1, color = materials.accent, geometry = 'box' }: any) => {
    return (
        <Float speed={2} rotationIntensity={0.5} floatIntensity={0.5}>
            <mesh position={position} rotation={[Math.random(), Math.random(), Math.random()]}>
                {geometry === 'box' && <boxGeometry args={[scale, scale, scale]} />}
                {geometry === 'tetra' && <tetrahedronGeometry args={[scale, 0]} />}
                {geometry === 'ico' && <icosahedronGeometry args={[scale, 0]} />}
                <primitive object={color} />
            </mesh>
        </Float>
    );
};

const InfrastructureScene = () => {
    return (
        <group position={[0, -2, 0]}>
            {/* Racks */}
            <ServerRack position={[-2.5, 0, -2]} rotation={[0, Math.PI / 6, 0]} />
            <ServerRack position={[2.5, 0, -2]} rotation={[0, -Math.PI / 6, 0]} />

            {/* Central Core - The "Brain" of the infrastructure */}
            <CentralCore position={[0, 2.5, -4]} />
            <mesh position={[0, 0.1, -4]}>
                <cylinderGeometry args={[0.5, 0.8, 0.2, 32]} />
                <primitive object={materials.chassis} />
            </mesh>

            {/* Cables connecting racks to core */}
            <CableBundle
                start={[-2.5, 3.8, -2]}
                end={[0, 2.5, -4]}
                control1={[-2.5, 5, -2]}
                control2={[0, 4, -4]}
                color={materials.blueGlow}
            />
            <CableBundle
                start={[2.5, 3.8, -2]}
                end={[0, 2.5, -4]}
                control1={[2.5, 5, -2]}
                control2={[0, 4, -4]}
                color={materials.emeraldGlow}
            />

            {/* Floating Abstract Data Blocks with Colors */}
            <FloatingShape position={[-3.5, 2, 1]} scale={0.4} color={materials.blueGlow} geometry="tetra" />
            <FloatingShape position={[3.5, 4, 0]} scale={0.3} color={materials.amberGlow} geometry="ico" />
            <FloatingShape position={[0, 5, -2]} scale={0.2} color={materials.emeraldGlow} geometry="box" />
            <FloatingShape position={[-1.5, 1, 2]} scale={0.25} color={materials.accent} geometry="box" />
            <FloatingShape position={[1.5, 3, 2]} scale={0.3} color={materials.accent} geometry="tetra" />

            {/* Floor */}
            <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 0]} receiveShadow>
                <planeGeometry args={[20, 20]} />
                <primitive object={materials.floor} />
                {/* Grid Pattern on Floor */}
                <gridHelper args={[20, 20, 0xdddddd, 0xeeeeee]} rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.01, 0]} />
            </mesh>
        </group>
    );
};

export const Hero3D: React.FC = () => {
    return (
        <div style={{ width: '100%', height: '100%', position: 'absolute', top: 0, left: 0 }}>
            <Canvas shadows dpr={[1, 2]} gl={{ antialias: true, toneMapping: THREE.ACESFilmicToneMapping }}>
                <PerspectiveCamera makeDefault position={[6, 5, 8]} fov={35} />
                <OrbitControls
                    enableZoom={false}
                    autoRotate
                    autoRotateSpeed={0.5}
                    maxPolarAngle={Math.PI / 2 - 0.1}
                    minPolarAngle={Math.PI / 4}
                    target={[0, 1.5, -1]}
                />

                <color attach="background" args={['#ffffff']} />
                <fog attach="fog" args={['#ffffff', 10, 40]} />

                {/* Lighting */}
                <ambientLight intensity={0.4} />
                <spotLight
                    position={[10, 10, 5]}
                    angle={0.4}
                    penumbra={0.5}
                    intensity={1}
                    castShadow
                    shadow-mapSize={[2048, 2048]}
                />
                <pointLight position={[-5, 5, -5]} intensity={0.5} color="#3b82f6" />
                <pointLight position={[5, 5, -5]} intensity={0.5} color="#10b981" />

                <InfrastructureScene />

                <ContactShadows position={[0, -0.01, 0]} opacity={0.4} scale={15} blur={2} far={4} />
                <Environment preset="city" />
            </Canvas>
        </div>
    );
};
