import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import keycloak from './auth/keycloak';
import './index.css';

keycloak
  .init({
    onLoad: 'check-sso',
    pkceMethod: 'S256',
  })
  .then((authenticated) => {
    console.log(`User is authenticated: ${authenticated}`);

    ReactDOM.createRoot(document.getElementById('root')!).render(
      <React.StrictMode>
        <App />
      </React.StrictMode>
    );
  })
  .catch((error) => {
    console.error('Keycloak initialization failed:', error);
  });
