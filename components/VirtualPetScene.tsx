
import React, { Suspense } from 'react';
import { Canvas } from '@react-three/fiber';
import { OrbitControls } from '@react-three/drei';
import Panda from './Panda';

interface VirtualPetSceneProps {
    animationName: string;
    modelType?: 'glb' | 'fbx' | 'auto';
    url?: string;
}

const VirtualPetScene: React.FC<VirtualPetSceneProps> = ({ animationName, modelType = 'auto', url }) => {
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
            ) : <Canvas shadows camera={{ position: [0, 0, 4.4], fov: 38 }} className="!absolute inset-0">
                <ambientLight intensity={1} />
                <directionalLight position={[3, 3, 3]} intensity={1} castShadow />

                <Suspense fallback={null}>
                    <Panda animation={animationName} modelType={modelType} url={url!} />
                </Suspense>

                <OrbitControls
                    target={[0, 0, 0]}
                    enableZoom={false}
                    enablePan={false}
                    enableDamping
                    dampingFactor={0.08}
                    minPolarAngle={Math.PI / 2.5}
                    maxPolarAngle={Math.PI / 1.75}
                    minAzimuthAngle={-Math.PI / 2.2}
                    maxAzimuthAngle={Math.PI / 2.2}
                />
            </Canvas>}
            </div>
        </div>
    );
};

export default VirtualPetScene;
