// Utility to send a MessageCard to Microsoft Teams via Incoming Webhook
export const sendToTeams = async (webhookUrl, { title = 'Notification', text = '', facts = {} } = {}) => {
  if (!webhookUrl) {
    console.warn('sendToTeams: webhookUrl missing, message not sent. Title:', title);
    return;
  }

  const sections = [];
  if (Object.keys(facts).length > 0) {
    sections.push({
      facts: Object.entries(facts).map(([k,v]) => ({ name: k, value: String(v) }))
    });
  }

  if (text) {
    sections.push({ text });
  }

  const body = {
    '@type': 'MessageCard',
    '@context': 'https://schema.org/extensions',
    themeColor: '0076D7',
    summary: title,
    title,
    sections
  };

  try {
    const res = await fetch(webhookUrl, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body)
    });
    if (!res.ok) {
      console.error('sendToTeams failed:', res.status, res.statusText);
    }
  } catch (e) {
    console.error('sendToTeams exception:', e);
  }
};
