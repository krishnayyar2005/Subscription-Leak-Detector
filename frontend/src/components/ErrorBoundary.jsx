import { Component } from 'react';

// Fallback boundary that only renders if a child component throws during render or lifecycle;
// it does not affect any normal screen.
export default class ErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  componentDidCatch(error, info) {
    console.error('Uncaught UI error:', error, info);
  }

  render() {
    if (this.state.hasError) {
      return (
        <main className="min-h-screen w-full bg-surface flex items-center justify-center p-6">
          <div className="w-full max-w-md bg-surface-container-lowest border-2 border-on-surface rounded-xl shadow-[4px_4px_0px_var(--shadow-color)] p-space-lg flex flex-col gap-space-md text-center">
            <h1 className="font-headline-md text-headline-md text-on-surface">
              Something went wrong
            </h1>
            <p className="font-body-md text-body-md text-on-surface-variant">
              An unexpected error occurred. Please reload the page.
            </p>
            <button
              type="button"
              onClick={() => window.location.reload()}
              className="w-full py-2.5 px-space-lg bg-primary text-on-primary font-label-lg text-label-lg rounded-lg border-2 border-on-surface shadow-[4px_4px_0px_var(--shadow-color)] hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-[6px_6px_0px_var(--shadow-color)] active:translate-x-1 active:translate-y-1 active:shadow-none transition-all cursor-pointer"
            >
              Reload page
            </button>
          </div>
        </main>
      );
    }

    return this.props.children;
  }
}
