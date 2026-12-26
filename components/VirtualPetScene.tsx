
import React, { Suspense } from 'react';
import { Canvas } from '@react-three/fiber';
import { OrbitControls } from '@react-three/drei';
import Panda from './Panda';
import PocketPet from './PocketPet';
import type { PetDefinition } from '../utils/petRegistry';

interface VirtualPetSceneProps {
    animationName: string;
    pet: PetDefinition;
}

const VirtualPetScene: React.FC<VirtualPetSceneProps> = ({ animationName, pet }) => {
    const [canRender3D] = React.useState(() => {
        const context = document.createElement('canvas').getContext('webgl2');
        context?.getExtension('WEBGL_lose_context')?.loseContext();
        return Boolean(context);
    });
    return (
        <div className="w-full h-full relative flex flex-col items-center">
            <div className="relative w-full flex-1 min-h-0">
            {!canRender3D ? (
                <img src="/icon-192.png" alt="" className="absolute inset-0 m-auto h-full max-w-full object-contain rounded-full border-2 border-brand-300 shadow-lg" />
            ) : <Canvas dpr={[1, 1.75]} camera={{ position: [0, 0, 4.4], fov: 38 }} className="!absolute inset-0">
                <hemisphereLight args={["#fffaff", "#ffc2b1", 1.6]} />
                <directionalLight position={[-3, 4, 4]} intensity={2.1} />
                <directionalLight position={[3, 2, -3]} intensity={2.4} />

                <Suspense fallback={null}>
                    {pet.type === 'figure'
                      ? <PocketPet variant={pet.variant} animation={animationName} />
                      : <Panda animation={animationName} modelType="glb" url={pet.src} />}
                </Suspense>

                <OrbitControls
                    target={[0, 0, 0]}
                    enableZoom={false}
                    enablePan={false}
                    enableDamping
                    dampingFactor={0.08}
                    minPolarAngle={Math.PI / 2.5}
                    maxPolarAngle={Math.PI / 1.75}
                />
            </Canvas>}
            </div>
        </div>
    );
};

export default VirtualPetScene;
