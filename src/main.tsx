import { createRoot } from 'react-dom/client';
import { RouterProvider } from '@tanstack/react-router';
import { LocaleProvider } from './context/LocaleProvider';
import { router } from './router';
import './styles.css';

const container = document.getElementById('root');
if (!container) throw new Error('Portfolio root element is missing');
createRoot(container).render(<LocaleProvider><RouterProvider router={router} /></LocaleProvider>);
