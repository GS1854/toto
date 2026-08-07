import React, { Component, ErrorInfo, ReactNode } from 'react';
import { AlertCircle, RefreshCw } from 'lucide-react';

interface Props {
  children: ReactNode;
}

interface State {
  hasError: boolean;
  error: Error | null;
}

export class ErrorBoundary extends Component<Props, State> {
  public override state: State = {
    hasError: false,
    error: null,
  };

  public static getDerivedStateFromError(error: Error): State {
    return { hasError: true, error };
  }

  public override componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    console.error('Uncaught error in React component tree:', error, errorInfo);
  }

  public override render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen bg-slate-100 flex items-center justify-center p-6 font-mono">
          <div className="bg-white border-2 border-slate-900 p-8 max-w-lg w-full shadow-lg">
            <div className="flex items-center gap-3 mb-4 text-red-600">
              <AlertCircle className="w-6 h-6" />
              <h2 className="text-lg font-bold uppercase tracking-tight">Something went wrong</h2>
            </div>
            <p className="text-sm text-slate-600 mb-6">
              An unexpected error occurred while rendering the application.
            </p>
            <button
              onClick={() => window.location.reload()}
              className="bg-slate-900 text-white font-bold text-xs uppercase tracking-widest px-6 py-3 border-2 border-slate-900 flex items-center gap-2 hover:bg-slate-800 cursor-pointer"
            >
              <RefreshCw className="w-4 h-4" />
              <span>Reload Application</span>
            </button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
