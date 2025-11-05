import React from 'react';
import { sendToTeams } from './utils/sendToTeams';

class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null, info: null };
  }

  async componentDidCatch(error, info) {
    this.setState({ hasError: true, error, info });
    try {
      const webhookUrl = this.props.webhookUrl || '';
      await sendToTeams(webhookUrl, {
        title: '🚨 React App Crash Detected',
        text: `**Error:** ${error && error.message ? error.message : String(error)}\n\n**Component stack:** ${info && info.componentStack ? info.componentStack : 'N/A'}`,
        facts: {
          url: window.location.href,
          userAgent: navigator.userAgent,
          time: new Date().toISOString()
        }
      });
    } catch (e) {
      // swallow send errors
      console.error('Failed to send crash to Teams', e);
    }
  }

  render() {
    if (this.state.hasError) {
      return (
        <div style={{ padding: 30, textAlign: 'center' }}>
          <h2>Something went wrong 😢</h2>
          <p>We've notified the team. Please refresh the page.</p>
        </div>
      );
    }
    return this.props.children;
  }
}

export default ErrorBoundary;
