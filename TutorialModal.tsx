/**
 * TutorialModal Component - Premium Onboarding Flow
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
            desc: "The most beautiful way to store your thoughts, photos, and secrets.",
            icon: "✨",
            color: "from-primary to-primary-dark"
        },
        {
            title: "Swipe to Organize",
            desc: "On mobile, swipe right to prioritize (pin) or left to archive (trash).",
            icon: "👆",
            color: "from-accent to-accent-dark"
        },
        {
            title: "The Secure Vault",
            desc: "Hide your most private notes behind a 4-digit PIN. Look for the lock icon.",
            icon: "🔒",
            color: "from-purple-500 to-purple-700"
        },
        {
            title: "Magic AI Features",
            desc: "Import images and use our optional Gemini AI to transform them with words.",
            icon: "🪄",
            color: "from-secondary to-secondary-dark"
        }
    ];

    const current = steps[step];

    return (
        <div className="modal-overlay">
            <div className="modal-content max-w-sm text-center p-0">
                <div className={`h-40 bg-gradient-to-br ${current.color} flex items-center justify-center text-7xl transition-all duration-500`}>
                    <span className="animate-float">{current.icon}</span>
                </div>
                
                <div className="p-10 space-y-6">
                    <div className="space-y-2">
                        <h2 className="text-3xl font-black tracking-tight text-on-surface dark:text-dark-on-surface">
                            {current.title}
                        </h2>
                        <p className="text-on-surface-variant dark:text-dark-on-surface-variant font-medium leading-relaxed">
                            {current.desc}
                        </p>
                    </div>

                    <div className="flex justify-center gap-2">
                        {steps.map((_, i) => (
                            <div key={i} className={`h-1.5 rounded-full transition-all duration-300 ${i === step ? 'w-8 bg-primary' : 'w-2 bg-border dark:bg-dark-border'}`}></div>
                        ))}
                    </div>

                    <div className="pt-4">
                        {step < steps.length - 1 ? (
                            <button 
                                onClick={() => setStep(step + 1)}
                                className="btn-primary w-full"
                            >
                                Next Step
                            </button>
                        ) : (
                            <button 
                                onClick={onClose}
                                className="btn-primary w-full animate-bounce-in"
                            >
                                Let's Get Started
                            </button>
                        )}
                        <button 
                            onClick={onClose}
                            className="text-xs font-bold uppercase tracking-widest text-on-surface-variant/40 mt-4 hover:text-on-surface transition-colors"
                        >
                            Skip Intro
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default TutorialModal;
