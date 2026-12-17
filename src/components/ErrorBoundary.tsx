import { Component, type ErrorInfo, type ReactNode } from 'react';
import { parseFirestoreErrorMessage } from '../utils/firestoreErrors.ts';

interface Props {
  children: ReactNode;
}

interface State {
  hasError: boolean;
  message: string;
}

export class ErrorBoundary extends Component<Props, State> {
  state: State = {
    hasError: false,
    message: '',
  };

  static getDerivedStateFromError(error: unknown): State {
    return {
      hasError: true,
      message: parseFirestoreErrorMessage(error),
    };
  }

  componentDidCatch(error: unknown, info: ErrorInfo) {
    console.error('Application boundary caught error:', error, info);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen bg-[#F9F6F0] text-[#1C1B18] flex items-center justify-center p-6">
          <div className="max-w-lg w-full bg-white border border-[#E5DFD3] p-8">
            <p className="text-xs uppercase tracking-[0.18em] text-[#B91C1C] font-semibold mb-2">
              Mithilanetwork Notice
            </p>
            <h1 className="font-display text-2xl font-semibold mb-3">
              Something interrupted this view
            </h1>
            <p className="text-sm text-[#57534E] leading-relaxed mb-6">
              {this.state.message || 'An unexpected application error occurred.'}
            </p>
            <button
              type="button"
              onClick={() => this.setState({ hasError: false, message: '' })}
              className="px-5 py-2.5 bg-[#1E3A8A] text-white text-sm font-medium hover:bg-[#172554] transition-colors cursor-pointer"
            >
              Return to Portal
            </button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
