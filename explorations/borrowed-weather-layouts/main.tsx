import { createRoot } from 'react-dom/client';
import { MotionProvider } from '../../src/website/MotionProvider';
import { Review } from './Review';
import './base.css';
import '../../src/website/website.css';
import '../../src/website/pages.css';
import './review.css';
createRoot(document.getElementById('root')!).render(<MotionProvider><Review /></MotionProvider>);
