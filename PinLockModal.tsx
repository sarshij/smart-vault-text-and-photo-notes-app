/**
 * PinLockModal Component - Premium Design Overhaul
 * Built by SARSHIJ KARN
 */

import React, { useState, useEffect } from 'react';
import LockIcon from './components/icons/LockIcon';

interface PinLockModalProps {
    mode: 'setup' | 'unlock';
    currentPin: string | null;
    onClose: () => void;
    onSuccess: (newPin?: string) => void;
}

const PinLockModal: React.FC<PinLockModalProps> = ({ mode, currentPin, onClose, onSuccess }) => {
    const [pin, setPin] = useState('');
    const [confirmPin, setConfirmPin] = useState('');
    const [isConfirming, setIsConfirming] = useState(false);
    const [error, setError] = useState('');
    
    const title = mode === 'setup' 
        ? (isConfirming ? 'Finalize PIN' : 'Secure Your Vault')
        : 'Access Grant Required';

    const handleKeyPress = (key: string) => {
        setError('');
        if (key === 'del') {
            if (isConfirming) setConfirmPin(p => p.slice(0, -1));
            else setPin(p => p.slice(0, -1));
            return;
        }

        const currentVal = isConfirming ? confirmPin : pin;
        if (currentVal.length < 4) {
             if (isConfirming) setConfirmPin(p => p + key);
             else setPin(p => p + key);
        }
    };

    useEffect(() => {
        if (pin.length === 4) {
            if (mode === 'unlock') {
                if (pin === currentPin) {
                    onSuccess();
                } else {
                    setError('Access Denied. Invalid PIN.');
                    setTimeout(() => setPin(''), 500);
                }
            } else if (mode === 'setup' && !isConfirming) {
                setTimeout(() => setIsConfirming(true), 300);
            }
        }

        if (confirmPin.length === 4) {
            if (pin === confirmPin) {
                onSuccess(pin);
            } else {
                setError('PINs do not match. Try again.');
                setPin('');
                setConfirmPin('');
                setIsConfirming(false);
            }
        }
    }, [pin, confirmPin, mode, currentPin, onSuccess]);

    const PinDisplay = ({ length }: { length: number }) => (
        <div className="flex justify-center gap-6 my-8">
            {Array.from({ length: 4 }).map((_, i) => (
                <div key={i} className={`w-5 h-5 rounded-full border-2 transition-all duration-300 ${i < length ? 'bg-primary border-primary scale-125 shadow-[0_0_15px_rgba(99,102,241,0.5)]' : 'border-border dark:border-dark-border'}`}></div>
            ))}
        </div>
    );

    return (
        <div 
            className="fixed inset-0 z-[110] flex items-center justify-center p-4 backdrop-blur-md bg-black/60 animate-fade-in" 
            onClick={onClose}
        >
            <div 
                className="bg-white dark:bg-dark-surface w-full max-w-sm p-8 sm:p-10 rounded-[2.5rem] shadow-2xl text-center animate-scale-in border border-white/20 relative"
                onClick={e => e.stopPropagation()}
            >
                <div className="w-20 h-20 bg-primary/10 rounded-[2rem] flex items-center justify-center mx-auto mb-8 text-primary animate-pulse-soft border border-primary/20">
                    <LockIcon className="w-10 h-10" />
                </div>
                
                <h2 className="text-2xl font-black text-on-surface dark:text-dark-on-surface tracking-tight">{title}</h2>
                <p className="text-xs font-black uppercase tracking-[0.2em] text-on-surface-variant/40 mt-3 h-6">
                    {error || (isConfirming ? 'Verify your code' : 'Enter 4-digit code')}
                </p>

                <PinDisplay length={isConfirming ? confirmPin.length : pin.length} />

                <div className="grid grid-cols-3 gap-4 sm:gap-6 max-w-[280px] mx-auto">
                    {[1, 2, 3, 4, 5, 6, 7, 8, 9, ' ', 0, 'del'].map((key, i) => (
                        <button 
                            key={i} 
                            onClick={() => handleKeyPress(key.toString())}
                            disabled={key === ' '}
                            className={`w-14 h-14 sm:w-16 sm:h-16 rounded-2xl text-xl sm:text-2xl font-black transition-all flex items-center justify-center 
                                ${key === ' ' ? 'opacity-0' : 'bg-on-surface-variant/5 hover:bg-primary hover:text-white hover:scale-110 active:scale-90 shadow-sm hover:shadow-primary/30'}`}
                        >
                            {key === 'del' ? (
                                <svg className="w-6 h-6 sm:w-8 sm:h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M12 14l2-2m0 0l2-2m-2 2l-2-2m2 2l2 2M3 12l6.414 6.414A2 2 0 0010.828 19H20a2 2 0 002-2V7a2 2 0 00-2-2h-9.172a2 2 0 00-1.414.586L3 12z" />
                                </svg>
                            ) : key}
                        </button>
                    ))}
                </div>

                <button 
                    onClick={onClose} 
                    className="mt-10 px-6 py-2 rounded-xl text-[10px] font-black uppercase tracking-widest text-on-surface-variant/40 hover:text-red-500 hover:bg-red-500/5 transition-all"
                >
                    Cancel Access
                </button>
            </div>
        </div>
    );
};

export default PinLockModal;
