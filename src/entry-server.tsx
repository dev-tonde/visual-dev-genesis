import { renderToString } from 'react-dom/server';
import { StaticRouter } from 'react-router-dom/server';
import App from './App';

export const renderHomepage = () =>
  renderToString(
    <StaticRouter location="/">
      <App />
    </StaticRouter>
  );
