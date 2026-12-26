import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
import './glass.css';
import { installFeedback } from './interaction';
import App from './App';
import './orchard.css';
import { watchAppUpdates } from './appUpdates';

const rootElement = document.getElementById('root');
if (!rootElement) {
  throw new Error("Could not find root element to mount to");
}

if (import.meta.env.PROD) watchAppUpdates();
const cleanup = installFeedback(rootElement);
if (import.meta.hot) import.meta.hot.dispose(cleanup);

const root = ReactDOM.createRoot(rootElement);
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);