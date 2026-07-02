import React from 'react';
import { createRoot } from 'react-dom/client';
import App from './App.jsx';
import './styles.css';

const cfg = (typeof window !== 'undefined' && window.MILOG_CONFIG) || {};
const projectId = cfg.reownProjectId || '';
const apiBase = cfg.apiBase || '';
const root = createRoot(document.getElementById('root'));

async function bootstrap() {
  if (projectId) {
    try {
      const [{ buildAppKit }, { WagmiProvider }, { QueryClientProvider }] = await Promise.all([
        import('./appkit.js'), import('wagmi'), import('@tanstack/react-query'),
      ]);
      const { wagmiConfig, queryClient } = buildAppKit(projectId);
      root.render(
        <React.StrictMode>
          <WagmiProvider config={wagmiConfig}>
            <QueryClientProvider client={queryClient}>
              <App walletEnabled apiBase={apiBase} />
            </QueryClientProvider>
          </WagmiProvider>
        </React.StrictMode>,
      );
      return;
    } catch (e) {
      console.error('wallet init failed:', e);
    }
  }
  root.render(<React.StrictMode><App walletEnabled={false} apiBase={apiBase} /></React.StrictMode>);
}
bootstrap();
