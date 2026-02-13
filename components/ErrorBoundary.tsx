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
class ErrorBoundary extends Component<Props, State> {
  constructor(props: Props) {
    super(props);
    this.state = {
      hasError: false,
      error: null,
    };
  }

  static getDerivedStateFromError(error: Error): State {
    // Update state so the next render will show the fallback UI
    return {
      hasError: true,
      error,
    };
  }

  componentDidCatch(error: Error, errorInfo: ErrorInfo): void {
    // Log error to console for debugging
    console.error('Error caught by ErrorBoundary:', error, errorInfo);
  }

  handleReset = (): void => {
    // Reset error state
    this.setState({
      hasError: false,
      error: null,
    });
  };

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen bg-background dark:bg-dark-background flex items-center justify-center p-4">
          <div className="max-w-md w-full bg-surface dark:bg-dark-surface rounded-lg shadow-xl p-6 text-center">
            <div className="text-6xl mb-4">⚠️</div>
            <h1 className="text-2xl font-bold text-on-surface dark:text-dark-on-surface mb-2">
              Oops! Something went wrong
            </h1>
            <p className="text-on-surface-variant dark:text-dark-on-surface-variant mb-4">
              The application encountered an unexpected error. Don't worry, your notes are safe!
            </p>
            {this.state.error && (
              <div className="error-message text-left text-sm mb-4">
                <strong>Error:</strong> {this.state.error.message}
              </div>
            )}
            <button
              onClick={this.handleReset}
              className="px-6 py-3 bg-primary text-white font-semibold rounded-md hover:bg-primary-dark transition-colors"
            >
              Try Again
            </button>
            <button
              onClick={() => window.location.reload()}
              className="ml-2 px-6 py-3 bg-gray-200 dark:bg-gray-700 text-on-surface dark:text-dark-on-surface font-semibold rounded-md hover:bg-gray-300 dark:hover:bg-gray-600 transition-colors"
            >
              Reload App
            </button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}

export default ErrorBoundary;
