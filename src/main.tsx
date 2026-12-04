import React from 'react';
import ReactDOM from 'react-dom/client';
import {BrowserRouter} from 'react-router-dom';
import App from '@/App';
import 'bootstrap/dist/css/bootstrap.min.css';
import '@fontsource/fraunces/500.css';
import '@fontsource/fraunces/600.css';
import '@fontsource/work-sans/400.css';
import '@fontsource/work-sans/500.css';
import '@fontsource/work-sans/600.css';
import '@fontsource/work-sans/700.css';
import './presentation/styles/global.css';
import {ProvedorTema} from '@/presentation/contexts/ContextoTema';

const router = {
  future: {
    v7_startTransition: true,
    v7_relativeSplatPath: true,
  },
};

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <ProvedorTema>
      <BrowserRouter {...router}>
        <App />
      </BrowserRouter>
    </ProvedorTema>
  </React.StrictMode>
);
