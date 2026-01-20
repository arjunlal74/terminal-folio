import React, { useState } from 'react';
import { AnimatePresence } from 'framer-motion';
import SplashTerminal from './components/SplashTerminal';
import PortfolioLayout from './components/PortfolioLayout';

function App() {
  const [showSplash, setShowSplash] = useState(true);

  return (
    <>
      <AnimatePresence>
        {showSplash && (
          <SplashTerminal onComplete={() => setShowSplash(false)} />
        )}
      </AnimatePresence>

      {!showSplash && <PortfolioLayout />}
    </>
  );
}

export default App;
