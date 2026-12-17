import { createRoot } from 'react-dom/client';
import App from './App.jsx';
import '@fontsource-variable/inter/wght.css';
import './styles.css';

createRoot(document.getElementById('root')).render(<App />);

if ('serviceWorker' in navigator && location.protocol === 'https:' && !/claude|anthropic/.test(location.hostname)) {
  navigator.serviceWorker.register('sw.js').catch(() => {});
}
