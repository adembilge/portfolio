import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import '@fontsource/big-shoulders-display/latin-700';
import '@fontsource/big-shoulders-display/latin-ext-700';
import '@fontsource/big-shoulders-display/latin-900';
import '@fontsource/big-shoulders-display/latin-ext-900';
import '@fontsource-variable/newsreader/opsz.css';
import '@fontsource-variable/newsreader/opsz-italic.css';
import '@fontsource/ibm-plex-mono/latin-400.css';
import '@fontsource/ibm-plex-mono/latin-ext-400.css';
import '@fontsource/ibm-plex-mono/latin-500.css';
import 'lenis/dist/lenis.css';
import './styles/base.css';
import './styles/chapters.css';
import './styles/chapters2.css';
import './styles/backdrops.css';
import './styles/figures.css';
import './styles/cv.css';
import { App } from './App';
import { fullMotion } from './lib/hooks';

if (fullMotion) document.documentElement.dataset.motion = 'full';

/**
 * Render once the display and text fonts are ready, so headings do not first paint in a wide fallback
 * (Arial Narrow is often missing on Windows) and then snap narrower. Capped so a slow network never blocks the page.
 */
const FONT_WAIT_MS = 1000;
const fontsReady = Promise.all(
  ['900 40px "Big Shoulders Display"', '700 21px "Big Shoulders Display"', '400 13px "IBM Plex Mono"', '16px "Newsreader Variable"'].map((f) =>
    document.fonts.load(f).catch(() => undefined),
  ),
);
const timeout = new Promise((resolve) => setTimeout(resolve, FONT_WAIT_MS));

void Promise.race([fontsReady, timeout]).then(() => {
  createRoot(document.getElementById('root')!).render(
    <StrictMode>
      <App />
    </StrictMode>,
  );
});

