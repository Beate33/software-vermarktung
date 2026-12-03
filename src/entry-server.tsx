// Für das Vorab-Erzeugen der Seiten beim Bauen (fertiges HTML für Google).
import { renderToString } from 'react-dom/server';
import App from './App';

export function render(url: string): string {
  return renderToString(<App initialPath={url} />);
}
