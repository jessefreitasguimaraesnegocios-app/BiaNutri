import React, { useState, useEffect } from 'react';
import VirtualPetScene from './VirtualPetScene';
import Avatar3D from './Avatar3D';
import { PetDefinition } from '../utils/petRegistry';

type Lang = 'pt' | 'en';

interface CompanionContainerProps {
    isLoading: boolean;
    hasResult: boolean;
    hasError: boolean;
    onVariantChange?: () => void;
    petData?: PetDefinition;
    lang?: Lang;
}

const CompanionContainer: React.FC<CompanionContainerProps> = ({
    isLoading,
    hasResult,
    hasError,
    onVariantChange,
    petData,
    lang = 'pt'
}) => {
    const [celebrating, setCelebrating] = useState(false);

    useEffect(() => {
        setCelebrating(hasResult);
        if (!hasResult) return;
        const timer = setTimeout(() => setCelebrating(false), 5000);
        return () => clearTimeout(timer);
    }, [hasResult]);

    const animationName = isLoading ? 'Thinking' : hasError ? 'Error'
        : celebrating ? 'Happy' : 'Idle';

    const renderPet = () => {
        // Fallback or loading state if petData is missing
        if (!petData) return <div className="animate-pulse w-32 h-32 bg-slate-200 rounded-full" />;

        if (petData.type === 'glb' || petData.type === 'fbx') {
            return (
                <VirtualPetScene
                    animationName={animationName}
                    modelType={petData.type}
                    url={petData.src} // Pass URL explicitly to Scene -> Panda
                />
            );
        } else {
            // Render 2D Variant (Image)
            return (
                <div className="relative w-full h-full flex items-center justify-center">
                    <Avatar3D
                        src={petData.src}
                        className="w-full h-full"
                    />
                </div>
            );
        }
    };

    return (
        <div className="bn-garden relative w-full h-80 mx-auto z-10 flex flex-col items-center">
            <div className="bn-fruit" aria-hidden="true">
                <img src="/strawberry.png" alt="" />
                <img src="/blueberry.png" alt="" />
                <img src="/apple.png" alt="" />
                <img src="/leaf.png" alt="" />
            </div>
            <div
                role="button"
                tabIndex={0}
                onClick={onVariantChange}
                onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); onVariantChange?.(); } }}
                className="relative w-full h-full flex flex-col items-center justify-center cursor-pointer focus:outline-none focus:ring-2 focus:ring-brand-500 focus:ring-inset rounded-xl"
                aria-label={lang === 'pt' ? 'Trocar mascote' : 'Change pet'}
            >
                <div className="w-full h-[84%]">{renderPet()}</div>
            </div>
        </div>
    );
};

export default CompanionContainer;
