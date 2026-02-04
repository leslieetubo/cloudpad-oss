import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import { HelmetProvider } from 'react-helmet-async';
import './index.css'
import { AppRouter } from './router/AppRouter';
import { ReactFlowProvider } from 'reactflow';

window.onerror = function (message, source, lineno, colno, error) {
  const div = document.createElement('div');
  div.style.color = 'red';
  div.style.padding = '20px';
  div.style.whiteSpace = 'pre-wrap';
  div.innerText = `Error: ${message}\nSource: ${source}:${lineno}:${colno}\nStack: ${error?.stack}`;
  document.body.appendChild(div);
};

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <BrowserRouter>
      <HelmetProvider>
        <ReactFlowProvider>
          <AppRouter />
        </ReactFlowProvider>
      </HelmetProvider>
    </BrowserRouter>
  </StrictMode>,
)
