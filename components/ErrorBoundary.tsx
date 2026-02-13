/**
 * SmartVault Notes - Error Boundary Component
 * Catches and displays React errors gracefully
 * Built by SARSHIJ KARN
 */

import React, { Component, ErrorInfo, ReactNode } from 'react';

interface Props {
  children: ReactNode;
}

interface State {
  hasError: boolean;
  error: Error | null;
}

/**
 * Error boundary component to catch React errors
 */
class ErrorBoundary extends React.Component<Props, State> {
  public state: State = {
    hasError: false,
    error: null,
  };

  public static getDerivedStateFromError(error: Error): State {
    return {
      hasError: true,
      error,
    };
  }

  public componentDidCatch(error: Error, errorInfo: ErrorInfo): void {
    console.error('Error caught by ErrorBoundary:', error, errorInfo);
  }

  private handleReset = (): void => {
    this.setState({
      hasError: false,
      error: null,
    });
  };

  public render(): React.ReactNode {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen bg-background dark:bg-dark-background flex items-center justify-center p-6 sm:p-10">
          <div className="max-w-md w-full bg-white/70 dark:bg-dark-surface/70 backdrop-blur-xl border border-white/30 dark:border-white/10 rounded-[2.5rem] shadow-glass p-8 sm:p-10 text-center animate-scale-in">
            <div className="w-24 h-24 bg-red-100 dark:bg-red-900/30 rounded-[2rem] flex items-center justify-center mx-auto mb-8 text-red-500 animate-float border border-red-200 dark:border-red-800">
               <span className="text-5xl">⚠️</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-black text-on-surface dark:text-dark-on-surface mb-4 tracking-tight leading-tight">
              A slight disturbance in the vault
            </h1>
            <p className="text-on-surface-variant dark:text-dark-on-surface-variant mb-8 font-medium leading-relaxed">
              Something unexpected happened, but your notes are safe. Let's get you back on track.
            </p>
            {this.state.error && (
              <div className="p-4 bg-red-50 dark:bg-black/20 rounded-2xl text-left text-xs font-bold text-red-600 dark:text-red-400 mb-8 border border-red-100 dark:border-red-900 overflow-hidden text-ellipsis">
                <span className="opacity-50 uppercase tracking-widest block mb-1">Diagnostic Detail:</span>
                {this.state.error.message}
              </div>
            )}
            <div className="flex flex-col gap-3">
              <button
                onClick={this.handleReset}
                className="w-full py-4 bg-gradient-to-r from-primary to-primary-dark text-white font-black rounded-2xl shadow-lg shadow-primary/20 hover:scale-[1.03] active:scale-[0.97] transition-all"
              >
                Restore Session
              </button>
              <button
                onClick={() => window.location.reload()}
                className="w-full py-4 bg-white/50 dark:bg-black/20 text-on-surface-variant dark:text-dark-on-surface-variant font-bold rounded-2xl border border-border dark:border-dark-border hover:bg-white dark:hover:bg-black/30 transition-all"
              >
                Full Reload
              </button>
            </div>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}

export default ErrorBoundary;
