import React, { useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { MeshDistortMaterial, Sphere, Float, Html } from "@react-three/drei";

import { Mesh } from "three";

function CoreMesh({ active, setActive }: { active: boolean, setActive: (b: boolean) => void }) {
    const mesh = useRef<Mesh>(null);

    useFrame((state, delta) => {
        if (mesh.current) {
            mesh.current.rotation.x += delta * 0.2;
            mesh.current.rotation.y += delta * 0.3;
        }
    });

    return (
        <Float speed={2} rotationIntensity={1} floatIntensity={2}>
            <mesh
                ref={mesh}
                scale={active ? 1.2 : 1}
                onPointerOver={() => setActive(true)}
                onPointerOut={() => setActive(false)}
            >
                <torusKnotGeometry args={[1, 0.3, 128, 16]} />
                <MeshDistortMaterial
                    color={active ? "#a78bfa" : "#4f46e5"}
                    attach="material"
                    distort={0.4} // Strength, 0 disables the effect (default=1)
                    speed={2} // Speed (default=1)
                    roughness={0.2}
                    metalness={0.8}
                />
            </mesh>
        </Float>
    );
}

export default function CosmicCore() {
    const [active, setActive] = useState(false);

    return (
        <div className="w-full h-[500px] relative">
            <Canvas camera={{ position: [0, 0, 5] }}>
                <ambientLight intensity={0.5} />
                <pointLight position={[10, 10, 10]} intensity={1.5} color="#c4b5fd" />
                <pointLight position={[-10, -10, -5]} intensity={1} color="#f472b6" />

                <CoreMesh active={active} setActive={setActive} />

            </Canvas>
            <div className="absolute bottom-4 w-full text-center pointer-events-none">
                <span className={`text-xs font-mono transition-colors duration-300 ${active ? "text-indigo-400" : "text-white/30"}`}>
                    {active ? "CORE SINGULARITY: ACTIVE" : "HOVER TO INTERACT"}
                </span>
            </div>
        </div>
    );
}
