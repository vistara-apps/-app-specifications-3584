import React from 'react';

const AppShell = ({ children, variant = 'default' }) => {
  const shellClasses = variant === 'minimal' 
    ? 'min-h-screen bg-bg'
    : 'min-h-screen bg-bg';

  return (
    <div className={shellClasses}>
      {children}
    </div>
  );
};

export default AppShell;