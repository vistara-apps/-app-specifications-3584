import React, { useState, useRef, useEffect } from 'react';
import { Camera, X, Loader2 } from 'lucide-react';

const CameraScanner = ({ onScanComplete, onCancel }) => {
  const [isProcessing, setIsProcessing] = useState(false);
  const [stream, setStream] = useState(null);
  const videoRef = useRef(null);
  const canvasRef = useRef(null);

  useEffect(() => {
    startCamera();
    return () => {
      if (stream) {
        stream.getTracks().forEach(track => track.stop());
      }
    };
  }, [stream]);

  const startCamera = async () => {
    try {
      const mediaStream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: 'environment' }
      });
      setStream(mediaStream);
      if (videoRef.current) {
        videoRef.current.srcObject = mediaStream;
      }
    } catch (error) {
      console.error('Error accessing camera:', error);
      // Fallback for demo purposes
      mockCameraFeed();
    }
  };

  const mockCameraFeed = () => {
    // Create a mock camera feed for demo
    if (videoRef.current) {
      videoRef.current.style.background = 'linear-gradient(45deg, #1a1a1a, #2a2a2a)';
    }
  };

  const captureImage = async () => {
    setIsProcessing(true);
    
    // Mock image capture and processing
    setTimeout(() => {
      const mockProduct = {
        id: 'wine-2019-chardonnay',
        name: '2019 Chardonnay Reserve',
        description: 'Premium white wine from Napa Valley with crisp citrus notes and oak aging',
        category: 'Wine & Spirits',
        manufacturer: 'Vineyard Estate',
        modelNumber: 'VE-CHR-2019',
        imageUrl: 'https://images.unsplash.com/photo-1506377247377-2a5b3b417ebb?w=400',
        confidence: 0.94,
        pricing: {
          average: 45.99,
          min: 39.99,
          max: 52.99,
          currency: 'USD',
          sources: [
            { name: 'Wine.com', price: 45.99, url: '#' },
            { name: 'Total Wine', price: 42.99, url: '#' },
            { name: 'BevMo', price: 48.99, url: '#' },
            { name: 'Local Wine Shop', price: 52.99, url: '#' }
          ]
        },
        historical: [
          { date: '2024-01', price: 44.99 },
          { date: '2024-02', price: 46.99 },
          { date: '2024-03', price: 45.99 }
        ]
      };
      
      onScanComplete(mockProduct);
      setIsProcessing(false);
    }, 2000);
  };

  return (
    <div className="fixed inset-0 bg-bg z-50 flex flex-col">
      {/* Header */}
      <div className="flex items-center justify-between p-4 bg-surface/80 backdrop-blur-sm">
        <h2 className="text-lg font-semibold text-text-light">Scan Item</h2>
        <button
          onClick={onCancel}
          className="p-2 text-gray-400 hover:text-text-light transition-colors"
        >
          <X className="w-6 h-6" />
        </button>
      </div>

      {/* Camera View */}
      <div className="flex-1 relative">
        <video
          ref={videoRef}
          autoPlay
          playsInline
          muted
          className="w-full h-full object-cover"
        />
        
        {/* Scanning Overlay */}
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="camera-overlay w-64 h-64 sm:w-80 sm:h-80">
            <div className="w-full h-full bg-transparent border-2 border-accent rounded-lg relative">
              {/* Corner indicators */}
              <div className="absolute top-2 left-2 w-6 h-6 border-l-2 border-t-2 border-accent"></div>
              <div className="absolute top-2 right-2 w-6 h-6 border-r-2 border-t-2 border-accent"></div>
              <div className="absolute bottom-2 left-2 w-6 h-6 border-l-2 border-b-2 border-accent"></div>
              <div className="absolute bottom-2 right-2 w-6 h-6 border-r-2 border-b-2 border-accent"></div>
              
              {/* Center crosshair */}
              <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
                <div className="w-8 h-8 border border-accent rounded-full flex items-center justify-center">
                  <div className="w-2 h-2 bg-accent rounded-full"></div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Processing Overlay */}
        {isProcessing && (
          <div className="absolute inset-0 bg-bg/80 flex items-center justify-center">
            <div className="bg-surface rounded-lg p-6 text-center">
              <Loader2 className="w-8 h-8 text-accent animate-spin mx-auto mb-3" />
              <h3 className="text-lg font-semibold text-text-light mb-2">Identifying Item...</h3>
              <p className="text-gray-400">Please wait while we analyze your item</p>
            </div>
          </div>
        )}
      </div>

      {/* Bottom Controls */}
      <div className="p-6 bg-surface/80 backdrop-blur-sm">
        <div className="flex items-center justify-center">
          <button
            onClick={captureImage}
            disabled={isProcessing}
            className="w-16 h-16 bg-gradient-to-r from-accent to-primary rounded-full flex items-center justify-center disabled:opacity-50 disabled:cursor-not-allowed hover:scale-105 transition-transform scan-button-glow"
          >
            {isProcessing ? (
              <Loader2 className="w-8 h-8 text-bg animate-spin" />
            ) : (
              <Camera className="w-8 h-8 text-bg" />
            )}
          </button>
        </div>
        
        <p className="text-center text-sm text-gray-400 mt-3">
          Position the item within the frame and tap to capture
        </p>
      </div>
    </div>
  );
};

export default CameraScanner;