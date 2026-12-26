import React, { useState, useEffect } from 'react';
import VirtualPetScene from './VirtualPetScene';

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

    const start = React.useRef({ x: 0, y: 0, moved: false });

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
                onPointerDown={e => { start.current = { x:e.clientX, y:e.clientY, moved:!e.isPrimary }; }}
                onPointerMove={e => {
                    const point = start.current;
                    if (e.buttons && Math.hypot(e.clientX-point.x, e.clientY-point.y) > 6) point.moved = true;
                }}
                onClick={e => { if (!e.detail || !start.current.moved) onVariantChange?.(); }}
                onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); onVariantChange?.(); } }}
                className="relative w-full h-full flex flex-col items-center justify-center cursor-pointer focus:outline-none focus:ring-2 focus:ring-brand-500 focus:ring-inset rounded-xl"
                aria-label={lang === 'pt' ? 'Trocar mascote' : 'Change pet'}
            >
                <div className="w-full h-[84%]">{petData && <VirtualPetScene animationName={animationName} pet={petData} />}</div>
            </div>
        </div>
    );
};

export default CompanionContainer;
