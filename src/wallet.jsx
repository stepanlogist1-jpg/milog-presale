// Область кошелька: кнопка Reown AppKit (все кошельки) + проброс подключённого адреса наверх.
import { useEffect } from 'react';
import { useAppKitAccount } from '@reown/appkit/react';

export default function WalletArea({ onAddress, compact }) {
  const { address, isConnected, caipAddress } = useAppKitAccount();
  useEffect(() => {
    onAddress?.(isConnected ? (address || caipAddress || '') : '');
  }, [address, isConnected, caipAddress, onAddress]);
  return (
    <div className="wallet-area">
      {/* Веб-компонент AppKit: открывает модалку со всеми кошельками (EVM+Solana) */}
      <appkit-button balance="hide" label={compact ? 'Connect' : 'Connect wallet'} />
    </div>
  );
}
