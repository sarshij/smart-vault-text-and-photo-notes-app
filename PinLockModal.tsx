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
        <div className="modal-overlay" onClick={onClose}>
            <div className="modal-content max-w-sm p-10 text-center" onClick={e => e.stopPropagation()}>
                <div className="w-20 h-20 bg-primary/10 rounded-3xl flex items-center justify-center mx-auto mb-6 text-primary animate-pulse-soft">
                    <LockIcon className="w-10 h-10" />
                </div>
                
                <h2 className="text-2xl font-black text-on-surface dark:text-dark-on-surface">{title}</h2>
                <p className="text-sm font-bold uppercase tracking-widest text-on-surface-variant/40 mt-2 h-6">
                    {error || (isConfirming ? 'Please re-type to verify' : 'Type your 4-digit code')}
                </p>

                <PinDisplay length={isConfirming ? confirmPin.length : pin.length} />

                <div className="grid grid-cols-3 gap-6">
                    {[1, 2, 3, 4, 5, 6, 7, 8, 9, ' ', 0, 'del'].map((key, i) => (
                        <button 
                            key={i} 
                            onClick={() => handleKeyPress(key.toString())}
                            disabled={key === ' '}
                            className={`w-16 h-16 rounded-2xl text-2xl font-black transition-all flex items-center justify-center 
                                ${key === ' ' ? 'opacity-0' : 'glass border-none hover:bg-primary hover:text-white hover:scale-110 active:scale-90 hover:shadow-lg'}`}
                        >
                            {key === 'del' ? '⌫' : key}
                        </button>
                    ))}
                </div>

                <button onClick={onClose} className="mt-10 text-xs font-black uppercase tracking-widest text-on-surface-variant/40 hover:text-danger hover:underline transition-all">
                    Cancel Access
                </button>
            </div>
        </div>
    );
};

export default PinLockModal;
