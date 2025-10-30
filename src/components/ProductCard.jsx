import React, { useState } from 'react';
import { TrendingUp, ExternalLink, Star, BarChart3 } from 'lucide-react';

const ProductCard = ({ product, variant = 'default' }) => {
  const [showHistorical, setShowHistorical] = useState(false);

  if (!product) return null;

  const isCompact = variant === 'compact';

  return (
    <div className="bg-surface rounded-lg border border-gray-800 overflow-hidden">
      {/* Product Header */}
      <div className="p-6">
        <div className="flex flex-col sm:flex-row gap-4">
          {/* Product Image */}
          <div className="flex-shrink-0">
            <div className="w-24 h-24 sm:w-32 sm:h-32 bg-gray-800 rounded-lg overflow-hidden">
              {product.imageUrl ? (
                <img 
                  src={product.imageUrl} 
                  alt={product.name}
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center">
                  <BarChart3 className="w-8 h-8 text-gray-600" />
                </div>
              )}
            </div>
          </div>

          {/* Product Info */}
          <div className="flex-1 min-w-0">
            <div className="flex items-start justify-between mb-2">
              <h2 className="text-xl font-bold text-text-light truncate">
                {product.name}
              </h2>
              {product.confidence && (
                <div className="flex items-center space-x-1 bg-accent/10 px-2 py-1 rounded-md">
                  <Star className="w-4 h-4 text-accent" />
                  <span className="text-sm text-accent font-medium">
                    {Math.round(product.confidence * 100)}%
                  </span>
                </div>
              )}
            </div>
            
            <p className="text-gray-400 text-sm mb-3 line-clamp-2">
              {product.description}
            </p>
            
            <div className="flex flex-wrap gap-2 text-xs">
              <span className="bg-gray-800 px-2 py-1 rounded text-gray-300">
                {product.category}
              </span>
              <span className="bg-gray-800 px-2 py-1 rounded text-gray-300">
                {product.manufacturer}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Pricing Section */}
      {product.pricing && (
        <div className="border-t border-gray-800 p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-text-light">Current Market Price</h3>
            <button
              onClick={() => setShowHistorical(!showHistorical)}
              className="flex items-center space-x-1 text-accent hover:text-accent/80 transition-colors"
            >
              <TrendingUp className="w-4 h-4" />
              <span className="text-sm">History</span>
            </button>
          </div>

          {/* Price Display */}
          <div className="grid grid-cols-3 gap-4 mb-6">
            <div className="text-center">
              <p className="text-sm text-gray-400">Min</p>
              <p className="text-lg font-semibold text-text-light">
                ${product.pricing.min}
              </p>
            </div>
            <div className="text-center">
              <p className="text-sm text-gray-400">Average</p>
              <p className="text-2xl font-bold text-accent">
                ${product.pricing.average}
              </p>
            </div>
            <div className="text-center">
              <p className="text-sm text-gray-400">Max</p>
              <p className="text-lg font-semibold text-text-light">
                ${product.pricing.max}
              </p>
            </div>
          </div>

          {/* Historical Data */}
          {showHistorical && product.historical && (
            <div className="mb-6 p-4 bg-bg rounded-lg">
              <h4 className="text-sm font-medium text-text-light mb-3">Price History</h4>
              <div className="space-y-2">
                {product.historical.map((item, index) => (
                  <div key={index} className="flex justify-between text-sm">
                    <span className="text-gray-400">{item.date}</span>
                    <span className="text-text-light">${item.price}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Price Sources */}
          <div>
            <h4 className="text-sm font-medium text-text-light mb-3">Price Sources</h4>
            <div className="space-y-2">
              {product.pricing.sources.map((source, index) => (
                <div key={index} className="flex items-center justify-between p-3 bg-bg rounded-lg hover:bg-gray-800 transition-colors">
                  <div className="flex items-center space-x-3">
                    <div className="w-8 h-8 bg-primary/20 rounded-full flex items-center justify-center">
                      <ExternalLink className="w-4 h-4 text-primary" />
                    </div>
                    <span className="text-sm text-text-light">{source.name}</span>
                  </div>
                  <span className="text-sm font-medium text-accent">
                    ${source.price}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ProductCard;