
import React, { useState, useEffect } from 'react';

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
        ? (isConfirming ? 'Confirm Your PIN' : 'Set a PIN for Your Vault')
        : 'Enter PIN to Unlock Vault';

    const handleKeyPress = (key: string) => {
        setError('');
        if (key === 'del') {
            if (isConfirming) {
                setConfirmPin(p => p.slice(0, -1));
            } else {
                setPin(p => p.slice(0, -1));
            }
            return;
        }

        const currentVal = isConfirming ? confirmPin : pin;
        if (currentVal.length < 4) {
             if (isConfirming) {
                setConfirmPin(p => p + key);
            } else {
                setPin(p => p + key);
            }
        }
    };

    useEffect(() => {
        if (pin.length === 4) {
            if (mode === 'unlock') {
                if (pin === currentPin) {
                    onSuccess();
                } else {
                    setError('Incorrect PIN. Please try again.');
                    setPin('');
                }
            } else if (mode === 'setup' && !isConfirming) {
                setIsConfirming(true);
            }
        }

        if (confirmPin.length === 4) {
            if (pin === confirmPin) {
                onSuccess(pin);
            } else {
                setError('PINs do not match. Please start over.');
                setPin('');
                setConfirmPin('');
                setIsConfirming(false);
            }
        }
    }, [pin, confirmPin, mode, currentPin, onSuccess]);

    const PinDisplay = ({ length }: { length: number }) => (
        <div className="flex justify-center gap-4 mb-4">
            {Array.from({ length: 4 }).map((_, i) => (
                <div key={i} className={`w-4 h-4 rounded-full border-2 ${i < length ? 'bg-primary border-primary' : 'border-gray-400'}`}></div>
            ))}
        </div>
    );

    return (
        <div className="fixed inset-0 bg-black bg-opacity-60 z-[100] flex items-center justify-center p-4 animate-fade-in" onClick={onClose}>
            <div className="bg-surface dark:bg-dark-surface rounded-lg shadow-2xl w-full max-w-xs text-center p-6 animate-slide-up" onClick={e => e.stopPropagation()}>
                <h2 className="text-lg font-semibold mb-2">{title}</h2>
                <p className="text-sm text-on-surface-variant dark:text-dark-on-surface-variant h-10">{error || 'Use the keypad below.'}</p>
                <PinDisplay length={isConfirming ? confirmPin.length : pin.length} />
                <div className="grid grid-cols-3 gap-4 mt-4">
                    {[1, 2, 3, 4, 5, 6, 7, 8, 9, ' ', 0, 'del'].map((key, i) => (
                        <button 
                            key={i} 
                            onClick={() => handleKeyPress(key.toString())}
                            disabled={key === ' '}
                            className="p-4 rounded-full text-xl font-medium bg-slate-100 dark:bg-gray-600 hover:bg-slate-200 dark:hover:bg-gray-500 disabled:opacity-0"
                        >
                            {key === 'del' ? '⌫' : key}
                        </button>
                    ))}
                </div>
            </div>
        </div>
    )
}

export default PinLockModal;
