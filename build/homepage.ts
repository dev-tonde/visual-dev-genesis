import { createServer, type Plugin, type UserConfig } from 'vite';

export const homepageHtml = (resolve: UserConfig['resolve']): Plugin => {
  let mode: string;

  return {
    name: 'portfolio-homepage-html',
    apply: 'build',
    configResolved(config) {
      mode = config.mode;
    },
    transformIndexHtml: {
      order: 'pre',
      async handler(html) {
        const server = await createServer({
          configFile: false,
          mode,
          resolve,
          ssr: { noExternal: ['react-helmet-async'] },
          server: { middlewareMode: true, hmr: false, ws: false, watch: null },
        });

        try {
          const { renderHomepage } = await server.ssrLoadModule('/src/entry-server.tsx');
          return html.replace('<!-- homepage -->', () => renderHomepage());
        } finally {
          await server.close();
        }
      },
    },
  };
};
