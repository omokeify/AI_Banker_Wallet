import React from 'react';
import { useWalletAuth } from '../hooks/useWalletAuth';
import '../styles/wallet.css';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faWallet, faSignOutAlt } from '@fortawesome/free-solid-svg-icons';

export default function WalletConnect() {
  const { isConnected, isConnecting, shortenedAddress, connect, disconnect, error } = useWalletAuth();

  return (
    <div className="wallet-connect-wrapper">
      {!isConnected ? (
        isConnecting ? (
          <li className="nav-item wallet-btn-custom" style={{ cursor: 'not-allowed' }}>
            <span className="wallet-spinner"></span>
            Connecting...
          </li>
        ) : (
          <li className="nav-item wallet-btn-custom" onClick={connect} style={{ cursor: 'pointer' }}>
            <FontAwesomeIcon icon={faWallet} style={{ marginRight: '6px' }} />
            Sign In With Wallet
          </li>
        )
      ) : (
        <div className="wallet-connected-badge">
          <li className="nav-item" style={{ color: 'black' }}>
            <FontAwesomeIcon icon={faWallet} style={{ marginRight: '6px' }} />
            {shortenedAddress}
          </li>
          <li className="nav-item wallet-btn-custom" onClick={() => disconnect()} style={{ cursor: 'pointer' }}>
            <FontAwesomeIcon icon={faSignOutAlt} style={{ marginRight: '6px' }} />
            Disconnect
          </li>
        </div>
      )}
      {error && <div className="wallet-error-msg">{error}</div>}
    </div>
  );
}
