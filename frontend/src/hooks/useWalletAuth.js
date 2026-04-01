import { useState, useEffect } from 'react';
import { useAccount, useDisconnect, useConnect } from 'wagmi';
import { useConnectModal } from '@rainbow-me/rainbowkit';

export const useWalletAuth = () => {
  const { address, isConnected, isConnecting } = useAccount();
  const { disconnect } = useDisconnect();
  const { openConnectModal } = useConnectModal();
  const { error: connectError } = useConnect();
  
  const [errorText, setErrorText] = useState(null);

  useEffect(() => {
    if (connectError) {
      const msg = connectError.message || '';
      if (msg.toLowerCase().includes('not installed') || msg.toLowerCase().includes('install')) {
        setErrorText('Wallet not installed');
      } else if (msg.toLowerCase().includes('reject')) {
        setErrorText('User rejected connection');
      } else if (msg.toLowerCase().includes('chain') || msg.toLowerCase().includes('network')) {
        setErrorText('Network mismatch');
      } else {
        setErrorText('An error occurred during connection');
      }
    } else {
      setErrorText(null);
    }
  }, [connectError]);

  const shortenAddress = (addr) => {
    if (!addr) return '';
    return `${addr.slice(0, 6)}...${addr.slice(-4)}`;
  };

  return {
    address,
    shortenedAddress: shortenAddress(address),
    isConnected,
    isConnecting,
    connect: openConnectModal,
    disconnect,
    error: errorText,
  };
};
