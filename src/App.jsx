import React, { useState } from 'react';
import { ConnectButton } from '@rainbow-me/rainbowkit';
import { useAccount } from 'wagmi';
import AppShell from './components/AppShell';
import CameraScanner from './components/CameraScanner';
import ProductCard from './components/ProductCard';
import NFTMintButton from './components/NFTMintButton';
import TransactionStatus from './components/TransactionStatus';
import { Camera, Zap, TrendingUp, Shield } from 'lucide-react';

function App() {
  const { isConnected } = useAccount();
  const [scanResult, setScanResult] = useState(null);
  const [isScanning, setIsScanning] = useState(false);
  const [transaction, setTransaction] = useState(null);

  const handleScanComplete = (result) => {
    setScanResult(result);
    setIsScanning(false);
  };

  const handleStartScan = () => {
    setIsScanning(true);
    setScanResult(null);
  };

  const handleTransactionUpdate = (txData) => {
    setTransaction(txData);
  };

  if (!isConnected) {
    return (
      <AppShell>
        <div className="min-h-screen flex flex-col items-center justify-center px-4">
          <div className="text-center max-w-md mx-auto">
            <div className="mb-8">
              <div className="w-20 h-20 mx-auto mb-6 bg-gradient-to-br from-accent to-primary rounded-full flex items-center justify-center">
                <Camera className="w-10 h-10 text-bg" />
              </div>
              <h1 className="text-4xl font-bold text-text-light mb-4">
                Scan & Price
              </h1>
              <p className="text-lg text-gray-400 mb-8">
                Uncover the value of any item with a snap
              </p>
            </div>

            <div className="space-y-6 mb-8">
              <div className="flex items-center space-x-4 text-left">
                <div className="w-12 h-12 bg-surface rounded-lg flex items-center justify-center">
                  <Camera className="w-6 h-6 text-accent" />
                </div>
                <div>
                  <h3 className="font-semibold text-text-light">Visual Item Identification</h3>
                  <p className="text-sm text-gray-400">Instantly identify any physical item</p>
                </div>
              </div>

              <div className="flex items-center space-x-4 text-left">
                <div className="w-12 h-12 bg-surface rounded-lg flex items-center justify-center">
                  <TrendingUp className="w-6 h-6 text-accent" />
                </div>
                <div>
                  <h3 className="font-semibold text-text-light">Real-time Pricing</h3>
                  <p className="text-sm text-gray-400">Get current market prices from multiple sources</p>
                </div>
              </div>

              <div className="flex items-center space-x-4 text-left">
                <div className="w-12 h-12 bg-surface rounded-lg flex items-center justify-center">
                  <Shield className="w-6 h-6 text-accent" />
                </div>
                <div>
                  <h3 className="font-semibold text-text-light">NFT Ownership</h3>
                  <p className="text-sm text-gray-400">Mint NFTs for verifiable ownership</p>
                </div>
              </div>
            </div>

            <ConnectButton />

            <p className="text-xs text-gray-500 mt-4">
              Connect your wallet to start scanning items
            </p>
          </div>
        </div>
      </AppShell>
    );
  }

  return (
    <AppShell>
      <div className="min-h-screen flex flex-col">
        {/* Header */}
        <header className="bg-surface/50 backdrop-blur-sm border-b border-gray-800 sticky top-0 z-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center justify-between h-16">
              <div className="flex items-center space-x-3">
                <div className="w-8 h-8 bg-gradient-to-br from-accent to-primary rounded-lg flex items-center justify-center">
                  <Camera className="w-5 h-5 text-bg" />
                </div>
                <h1 className="text-xl font-bold text-text-light">Scan & Price</h1>
              </div>
              <ConnectButton />
            </div>
          </div>
        </header>

        {/* Main Content */}
        <main className="flex-1 max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-6">
          {isScanning ? (
            <CameraScanner onScanComplete={handleScanComplete} onCancel={() => setIsScanning(false)} />
          ) : scanResult ? (
            <div className="space-y-6">
              <ProductCard product={scanResult} />
              <NFTMintButton 
                product={scanResult} 
                onTransactionUpdate={handleTransactionUpdate}
              />
              {transaction && (
                <TransactionStatus transaction={transaction} />
              )}
            </div>
          ) : (
            <div className="text-center py-12">
              <div className="max-w-md mx-auto">
                <div className="w-24 h-24 mx-auto mb-6 bg-gradient-to-br from-accent/20 to-primary/20 rounded-full flex items-center justify-center">
                  <Camera className="w-12 h-12 text-accent" />
                </div>
                <h2 className="text-2xl font-bold text-text-light mb-4">
                  Ready to scan an item?
                </h2>
                <p className="text-gray-400 mb-8">
                  Point your camera at any physical item to get instant pricing and market insights
                </p>
                <button
                  onClick={handleStartScan}
                  className="inline-flex items-center px-6 py-3 bg-gradient-to-r from-accent to-primary text-bg font-semibold rounded-lg hover:from-accent/90 hover:to-primary/90 transition-all duration-200 scan-button-glow"
                >
                  <Camera className="w-5 h-5 mr-2" />
                  Start Scanning
                </button>
              </div>
            </div>
          )}
        </main>

        {/* Bottom Navigation */}
        <nav className="bg-surface border-t border-gray-800 px-4 py-3">
          <div className="flex justify-around max-w-md mx-auto">
            <button 
              onClick={handleStartScan}
              className="flex flex-col items-center space-y-1 text-accent"
            >
              <Camera className="w-6 h-6" />
              <span className="text-xs">Scan</span>
            </button>
            <button className="flex flex-col items-center space-y-1 text-gray-400">
              <TrendingUp className="w-6 h-6" />
              <span className="text-xs">History</span>
            </button>
            <button className="flex flex-col items-center space-y-1 text-gray-400">
              <Shield className="w-6 h-6" />
              <span className="text-xs">NFTs</span>
            </button>
            <button className="flex flex-col items-center space-y-1 text-gray-400">
              <Zap className="w-6 h-6" />
              <span className="text-xs">Premium</span>
            </button>
          </div>
        </nav>
      </div>
    </AppShell>
  );
}

export default App;