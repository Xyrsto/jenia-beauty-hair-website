import { renderToString } from 'react-dom/server';
import App from './App.jsx';

export { head, HTML_LANG, PATHS, SITE } from './seo.js';
export const render = (lang) => renderToString(<App lang={lang} />);
