// setup global window error handlers
import { sendToTeams } from './utils/sendToTeams';

export const setupGlobalErrorHandlers = (webhookUrl = '') => {
  if (!webhookUrl) {
    console.warn('setupGlobalErrorHandlers: No Teams webhook URL provided.');
  }

  window.addEventListener('error', (event) => {
    try {
      sendToTeams(webhookUrl, {
        title: '💥 Global Error',
        text: `Message: ${event.message}\nSource: ${event.filename}:${event.lineno}:${event.colno}`,
        facts: {
          stack: event.error ? (event.error.stack || String(event.error)) : 'N/A',
          url: window.location.href,
          time: new Date().toISOString(),
        }
      });
    } catch (e) {
      console.error('Error while sending global error to Teams', e);
    }
  });

  window.addEventListener('unhandledrejection', (event) => {
    try {
      sendToTeams(webhookUrl, {
        title: '⚠️ Unhandled Promise Rejection',
        text: `Reason: ${typeof event.reason === 'string' ? event.reason : JSON.stringify(event.reason)}`,
        facts: {
          url: window.location.href,
          time: new Date().toISOString(),
        }
      });
    } catch (e) {
      console.error('Error while sending unhandledrejection to Teams', e);
    }
  });
};
