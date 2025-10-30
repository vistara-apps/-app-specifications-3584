import React from 'react';
import { Loader2, CheckCircle2, XCircle, Clock } from 'lucide-react';

const TransactionStatus = ({ transaction, variant = 'pending' }) => {
  if (!transaction) return null;

  const getStatusIcon = () => {
    switch (transaction.status) {
      case 'pending':
        return <Loader2 className="w-5 h-5 animate-spin" />;
      case 'confirmed':
      case 'success':
        return <CheckCircle2 className="w-5 h-5" />;
      case 'failed':
        return <XCircle className="w-5 h-5" />;
      default:
        return <Clock className="w-5 h-5" />;
    }
  };

  const getStatusClasses = () => {
    const baseClasses = "flex items-center space-x-3 p-4 rounded-lg border";
    
    switch (transaction.status) {
      case 'pending':
        return `${baseClasses} bg-blue-600/10 border-blue-600/20 text-blue-400`;
      case 'confirmed':
      case 'success':
        return `${baseClasses} bg-accent/10 border-accent/20 text-accent`;
      case 'failed':
        return `${baseClasses} bg-red-600/10 border-red-600/20 text-red-400`;
      default:
        return `${baseClasses} bg-gray-600/10 border-gray-600/20 text-gray-400`;
    }
  };

  const getStatusMessage = () => {
    if (transaction.message) return transaction.message;
    
    switch (transaction.status) {
      case 'pending':
        return 'Transaction is being processed...';
      case 'confirmed':
      case 'success':
        return 'Transaction completed successfully!';
      case 'failed':
        return 'Transaction failed. Please try again.';
      default:
        return 'Processing transaction...';
    }
  };

  return (
    <div className={getStatusClasses()}>
      {getStatusIcon()}
      <div className="flex-1">
        <p className="font-medium">
          {getStatusMessage()}
        </p>
        {transaction.data?.transactionHash && (
          <a
            href={`https://explorer.abs.xyz/tx/${transaction.data.transactionHash}`}
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm opacity-80 hover:opacity-100 transition-opacity"
          >
            View on Explorer ↗
          </a>
        )}
      </div>
    </div>
  );
};

export default TransactionStatus;