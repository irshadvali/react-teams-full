# React → Microsoft Teams (Full)

This example React project includes:
- ErrorBoundary that notifies Microsoft Teams on crashes
- Global error handlers (window.error, unhandledrejection)
- A manual "Send Message to Teams" demo button

## Setup

1. Copy the Teams incoming webhook URL and set it in `.env`:
   ```
   REACT_APP_TEAMS_WEBHOOK_URL=https://outlook.office.com/webhook/YOUR_WEBHOOK_URL
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the dev server:
   ```bash
   npm start
   ```

## Replace webhook
Edit `.env` or replace `REACT_APP_TEAMS_WEBHOOK_URL` with your actual webhook.

## Notes
- Do not commit real webhooks to public repos.
- This project uses plain JavaScript (no TypeScript) for simplicity.
# react-teams-full
