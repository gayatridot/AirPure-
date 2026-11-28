import React, { Component, ErrorInfo, ReactNode } from 'react';
import { AlertTriangle, RefreshCw } from 'lucide-react';

interface Props {
  children: ReactNode;
}

interface State {
  hasError: boolean;
  error: Error | null;
}

export class ErrorBoundary extends Component<Props, State> {
  public state: State = {
    hasError: false,
    error: null,
  };

  public static getDerivedStateFromError(error: Error): State {
    return { hasError: true, error };
  }

  public componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    console.error('[AirPure ErrorBoundary caught error]:', error, errorInfo);
  }

  private handleReload = () => {
    window.location.reload();
  };

  private handleReset = () => {
    this.setState({ hasError: false, error: null });
  };

  public render() {
    if (this.state.hasError) {
      return (
        <div 
          className="min-h-screen bg-surface-offwhite flex items-center justify-center p-6"
          role="alert"
          aria-live="assertive"
        >
          <div className="max-w-md w-full bg-white rounded-3xl p-8 border border-coral-soft/30 shadow-elevated text-center space-y-5">
            <div className="w-14 h-14 rounded-2xl bg-coral-light mx-auto flex items-center justify-center text-coral-soft">
              <AlertTriangle className="w-7 h-7" />
            </div>

            <div className="space-y-2">
              <h1 className="text-xl font-extrabold text-forest-deep tracking-tight">
                Interface State Interrupted
              </h1>
              <p className="text-xs text-text-muted leading-relaxed">
                AirPure encountered an unexpected error while updating telemetry or calculation models. Your stored settings remain safe.
              </p>
            </div>

            {this.state.error && (
              <div className="p-3 rounded-xl bg-surface-offwhite border border-slate-100 text-[11px] font-mono text-coral-soft text-left overflow-x-auto max-h-24">
                {this.state.error.message}
              </div>
            )}

            <div className="flex items-center justify-center gap-3 pt-2">
              <button
                type="button"
                onClick={this.handleReset}
                className="px-4 py-2 rounded-xl border border-mint-border text-xs font-semibold text-forest-deep hover:bg-mint-soft transition-colors"
              >
                Recover View
              </button>
              <button
                type="button"
                onClick={this.handleReload}
                className="flex items-center gap-2 px-5 py-2 rounded-xl bg-forest-deep text-white text-xs font-semibold hover:bg-forest transition-colors shadow-card"
              >
                <RefreshCw className="w-3.5 h-3.5 text-mint-accent" />
                <span>Reload Application</span>
              </button>
            </div>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
