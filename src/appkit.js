// Reown AppKit — мультичейн подключение ВСЕХ кошельков:
//  EVM/BSC: MetaMask, WalletConnect (300+ кошельков), Coinbase, Trust, Rainbow, …
//  Solana:  Phantom, Solflare, Backpack, Trust, …
// projectId — бесплатный с cloud.reown.com (передаётся из рантайм-конфига).
import { createAppKit } from '@reown/appkit/react';
import { WagmiAdapter } from '@reown/appkit-adapter-wagmi';
import { SolanaAdapter } from '@reown/appkit-adapter-solana/react';
import { bsc, mainnet, solana } from '@reown/appkit/networks';
import { QueryClient } from '@tanstack/react-query';

export function buildAppKit(projectId) {
  const networks = [bsc, mainnet, solana];
  const wagmiAdapter = new WagmiAdapter({ networks, projectId, ssr: false });
  const solanaAdapter = new SolanaAdapter();

  createAppKit({
    adapters: [wagmiAdapter, solanaAdapter],
    networks,
    projectId,
    metadata: {
      name: 'milog',
      description: 'milog — modular back office for freight forwarders. Pay per module, in fiat or token.',
      url: 'https://presale.milog.org',
      icons: ['https://presale.milog.org/favicon.svg'],
    },
    features: { analytics: false, email: false, socials: [] },
    themeMode: 'light',
    themeVariables: { '--w3m-accent': '#FF6A00', '--w3m-border-radius-master': '2px' },
  });

  return { wagmiConfig: wagmiAdapter.wagmiConfig, queryClient: new QueryClient() };
}
