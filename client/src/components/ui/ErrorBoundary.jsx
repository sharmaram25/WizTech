import { Component } from 'react';
import Notice from './Notice';

class ErrorBoundary extends Component {
  state = { hasError: false };

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  componentDidCatch(error, { componentStack }) {
    console.error('This page crashed:', error, componentStack);
  }

  render() {
    if (!this.state.hasError) return this.props.children;

    return (
      <div className="shell py-6">
        <Notice title="This page tripped over" action="Load it again" onAction={() => window.location.reload()}>
          Something went wrong on our side. Your bag is safe.
        </Notice>
      </div>
    );
  }
}

export default ErrorBoundary;
