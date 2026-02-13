/**
 * TutorialModal Component - Premium Onboarding Flow Refined
 * Includes Cross button, Skip button, and Clickable dots
 * Built by SARSHIJ KARN
 */

import React, { useState } from 'react';

interface TutorialModalProps {
    onClose: () => void;
}

const TutorialModal: React.FC<TutorialModalProps> = ({ onClose }) => {
    const [step, setStep] = useState(0);

    const steps = [
        {
            title: "Welcome to SmartVault",
            desc: "The most beautiful way to store your thoughts, photos, and secrets securely.",
            icon: "✨",
            color: "from-primary to-primary-dark"
        },
        {
            title: "Privacy Your Way",
            desc: "Use the 'Eye' icon in the top toolbar to hide notes instantly, even while creating them.",
            icon: "👁️",
            color: "from-purple-500 to-purple-700"
        },
        {
            title: "Capture & Create",
            desc: "Import images directly from the top toolbar and organize them with tags and colors.",
            icon: "🖼️",
            color: "from-accent to-accent-dark"
        },
        {
            title: "Magic AI Enhance",
            desc: "Transform your photos with optional Gemini AI. Just describe the change and watch the magic.",
            icon: "🪄",
            color: "from-secondary to-secondary-dark"
        },
        {
            title: "Stay Guided",
            desc: "Need a refresher? Tap the '?' in the top header anytime to open this guide again.",
            icon: "❓",
            color: "from-primary to-secondary"
        }
    ];

    const current = steps[step];

    return (
        <div className="fixed inset-0 z-[110] flex items-center justify-center p-0 sm:p-4 backdrop-blur-md bg-black/60 animate-fade-in">
            <div 
                className="bg-white dark:bg-dark-surface w-full max-w-md h-full sm:h-auto sm:max-h-[90vh] sm:rounded-3xl shadow-2xl animate-scale-in overflow-hidden relative flex flex-col"
                onClick={e => e.stopPropagation()}
            >
                {/* Close (Cross) Button */}
                <button 
                    onClick={onClose}
                    className="absolute top-4 right-4 w-10 h-10 flex items-center justify-center bg-black/20 hover:bg-black/30 backdrop-blur-md rounded-full text-white text-2xl transition-all z-50 shadow-lg"
                    aria-label="Close tutorial"
                >
                    &times;
                </button>

                <div className={`h-64 sm:h-56 bg-gradient-to-br ${current.color} flex items-center justify-center text-8xl sm:text-7xl transition-all duration-500 flex-shrink-0`}>
                    <span className="animate-float">{current.icon}</span>
                </div>
                
                <div className="p-8 sm:p-10 space-y-8 flex-1 overflow-y-auto overflow-x-hidden">
                    <div className="space-y-4">
                        <h2 className="text-3xl sm:text-4xl font-black tracking-tight text-on-surface dark:text-dark-on-surface leading-tight">
                            {current.title}
                        </h2>
                        <p className="text-on-surface-variant dark:text-dark-on-surface-variant font-medium leading-relaxed text-lg sm:text-xl">
                            {current.desc}
                        </p>
                    </div>

                    {/* Progress Indicator Dots - Now Clickable */}
                    <div className="flex justify-center gap-3">
                        {steps.map((_, i) => (
                            <button 
                                key={i} 
                                onClick={() => setStep(i)}
                                className={`h-2.5 rounded-full transition-all duration-500 ${i === step ? 'w-12 bg-primary shadow-lg shadow-primary/30' : 'w-2.5 bg-border dark:bg-dark-border hover:bg-primary/30'}`}
                                aria-label={`Go to step ${i + 1}`}
                            />
                        ))}
                    </div>

                    <div className="pt-4 flex flex-col gap-4">
                        {step < steps.length - 1 ? (
                            <button 
                                onClick={() => setStep(step + 1)}
                                className="w-full py-4 sm:py-5 bg-gradient-to-r from-primary to-primary-dark text-white text-xl font-black rounded-2xl shadow-[0_8px_32px_rgba(99,102,241,0.4)] hover:scale-[1.02] active:scale-[0.98] transition-all"
                            >
                                Next Step
                            </button>
                        ) : (
                            <button 
                                onClick={onClose}
                                className="w-full py-4 sm:py-5 bg-gradient-to-r from-success to-emerald-600 text-white text-xl font-black rounded-2xl shadow-lg animate-bounce-in hover:scale-[1.02] active:scale-[0.98] transition-all"
                            >
                                Start Creating!
                            </button>
                        )}
                        
                        <button 
                            onClick={onClose}
                            className="text-sm sm:text-base font-black uppercase tracking-[0.2em] text-on-surface-variant/40 hover:text-primary transition-colors py-3"
                        >
                            Skip Tutorial
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default TutorialModal;
