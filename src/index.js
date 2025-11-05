import React from 'react';
import { createRoot } from 'react-dom/client';
import App from './App';
import ErrorBoundary from './ErrorBoundary';
import { setupGlobalErrorHandlers } from './errorHandler';

const TEAMS_WEBHOOK = process.env.REACT_APP_TEAMS_WEBHOOK_URL || '';
// initialize global handlers
setupGlobalErrorHandlers(TEAMS_WEBHOOK);

const container = document.getElementById('root');
const root = createRoot(container);
root.render(
  <ErrorBoundary webhookUrl={TEAMS_WEBHOOK}>
    <App webhookUrl={TEAMS_WEBHOOK} />
  </ErrorBoundary>
);
