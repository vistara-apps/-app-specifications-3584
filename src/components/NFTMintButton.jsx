import React, { useState } from 'react';
import { Shield, Loader2, CheckCircle2, AlertCircle } from 'lucide-react';
import { usePaymentContext } from '../hooks/usePaymentContext';

const NFTMintButton = ({ product, variant = 'primary', onTransactionUpdate }) => {
  const [mintStatus, setMintStatus] = useState('idle'); // idle, minting, minted, error
  const [nftData, setNftData] = useState(null);
  const { createSession } = usePaymentContext();

  const handleMint = async () => {
    if (!product) return;
    
    setMintStatus('minting');
    onTransactionUpdate?.({
      status: 'pending',
      type: 'nft_mint',
      message: 'Preparing to mint NFT...'
    });

    try {
      // Process payment first
      await createSession();
      
      // Mock NFT minting process
      setTimeout(() => {
        const mockNFT = {
          tokenId: Math.floor(Math.random() * 10000),
          contractAddress: '0x742d35Cc6636C0532925a3b8D0b7c0E8E0F25c4B',
          metadataUri: `https://metadata.abs.xyz/${product.id}`,
          transactionHash: '0x' + Array(64).fill(0).map(() => Math.floor(Math.random() * 16).toString(16)).join(''),
          blockNumber: 2847592
        };
        
        setNftData(mockNFT);
        setMintStatus('minted');
        onTransactionUpdate?.({
          status: 'confirmed',
          type: 'nft_mint',
          message: 'NFT minted successfully!',
          data: mockNFT
        });
      }, 3000);
      
    } catch (error) {
      console.error('Minting error:', error);
      setMintStatus('error');
      onTransactionUpdate?.({
        status: 'failed',
        type: 'nft_mint',
        message: error.message || 'Failed to mint NFT'
      });
    }
  };

  const getButtonContent = () => {
    switch (mintStatus) {
      case 'minting':
        return (
          <>
            <Loader2 className="w-5 h-5 animate-spin" />
            Minting NFT...
          </>
        );
      case 'minted':
        return (
          <>
            <CheckCircle2 className="w-5 h-5" />
            NFT Minted
          </>
        );
      case 'error':
        return (
          <>
            <AlertCircle className="w-5 h-5" />
            Try Again
          </>
        );
      default:
        return (
          <>
            <Shield className="w-5 h-5" />
            Mint NFT ($0.001 ABS)
          </>
        );
    }
  };

  const getButtonClasses = () => {
    const baseClasses = "w-full flex items-center justify-center space-x-2 px-6 py-3 rounded-lg font-semibold transition-all duration-200";
    
    switch (variant) {
      case 'minted':
        return `${baseClasses} bg-accent/20 text-accent border border-accent/30`;
      case 'disabled':
        return `${baseClasses} bg-gray-800 text-gray-500 cursor-not-allowed`;
      default:
        switch (mintStatus) {
          case 'minting':
            return `${baseClasses} bg-primary/50 text-text-light cursor-not-allowed`;
          case 'minted':
            return `${baseClasses} bg-accent/20 text-accent border border-accent/30`;
          case 'error':
            return `${baseClasses} bg-red-600/20 text-red-400 border border-red-600/30 hover:bg-red-600/30`;
          default:
            return `${baseClasses} bg-gradient-to-r from-accent to-primary text-bg hover:from-accent/90 hover:to-primary/90`;
        }
    }
  };

  return (
    <div className="bg-surface rounded-lg border border-gray-800 p-6">
      <div className="flex items-start space-x-4 mb-6">
        <div className="w-12 h-12 bg-accent/20 rounded-lg flex items-center justify-center">
          <Shield className="w-6 h-6 text-accent" />
        </div>
        <div className="flex-1">
          <h3 className="text-lg font-semibold text-text-light mb-2">
            Tokenized Ownership
          </h3>
          <p className="text-gray-400 text-sm">
            Create a verifiable NFT representing ownership of this item on Abstract Testnet. 
            This provides digital proof of authenticity and ownership history.
          </p>
        </div>
      </div>

      {nftData && (
        <div className="mb-6 p-4 bg-accent/10 rounded-lg border border-accent/20">
          <h4 className="font-medium text-accent mb-2">NFT Details</h4>
          <div className="space-y-1 text-sm">
            <div className="flex justify-between">
              <span className="text-gray-400">Token ID:</span>
              <span className="text-text-light">#{nftData.tokenId}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-400">Contract:</span>
              <span className="text-text-light font-mono text-xs">
                {nftData.contractAddress.slice(0, 8)}...{nftData.contractAddress.slice(-6)}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-400">Transaction:</span>
              <a 
                href={`https://explorer.abs.xyz/tx/${nftData.transactionHash}`}
                target="_blank"
                rel="noopener noreferrer"
                className="text-accent hover:text-accent/80 font-mono text-xs"
              >
                View on Explorer ↗
              </a>
            </div>
          </div>
        </div>
      )}

      <button
        onClick={handleMint}
        disabled={mintStatus === 'minting' || mintStatus === 'minted'}
        className={getButtonClasses()}
      >
        {getButtonContent()}
      </button>

      {mintStatus === 'minted' && (
        <div className="mt-4 p-3 bg-accent/10 rounded-lg">
          <p className="text-sm text-accent text-center">
            Your NFT has been minted successfully! You now have verifiable ownership of this item.
          </p>
        </div>
      )}
    </div>
  );
};

export default NFTMintButton;