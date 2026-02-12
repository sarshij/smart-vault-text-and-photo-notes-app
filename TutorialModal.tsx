
import React from 'react';

interface TutorialModalProps {
    onClose: () => void;
}

const TutorialModal: React.FC<TutorialModalProps> = ({ onClose }) => {
    return (
        <div className="fixed inset-0 bg-black bg-opacity-60 z-[100] flex items-center justify-center p-4 animate-fade-in">
            <div className="bg-surface dark:bg-dark-surface rounded-lg shadow-2xl w-full max-w-md text-center p-8 animate-slide-up" onClick={e => e.stopPropagation()}>
                <h1 className="text-2xl font-bold text-primary mb-4">Welcome to SmartVault Notes!</h1>
                <p className="text-on-surface-variant dark:text-dark-on-surface-variant mb-6">Here are a few tips to get you started:</p>
                
                <div className="space-y-4 text-left">
                    <div className="flex items-start gap-4">
                        <div className="bg-blue-100 text-primary p-2 rounded-full mt-1">→</div>
                        <div>
                            <h3 className="font-semibold">Swipe to Organize</h3>
                            <p className="text-sm text-on-surface-variant dark:text-dark-on-surface-variant">Swipe a note to the <strong className="text-secondary">right to pin it</strong>, or to the <strong className="text-red-500">left to trash it</strong>.</p>
                        </div>
                    </div>
                     <div className="flex items-start gap-4">
                        <div className="bg-blue-100 text-primary p-2 rounded-full mt-1">👁</div>
                        <div>
                            <h3 className="font-semibold">Secure Vault</h3>
                            <p className="text-sm text-on-surface-variant dark:text-dark-on-surface-variant">Click the <strong>'Vault Locked'</strong> button to set a PIN and access your hidden notes.</p>
                        </div>
                    </div>
                </div>

                <button 
                    onClick={onClose}
                    className="mt-8 w-full bg-primary text-white font-bold py-3 px-4 rounded-lg hover:bg-primary-dark transition-all duration-300"
                >
                    Got It, Let's Go!
                </button>
            </div>
        </div>
    );
};

export default TutorialModal;
