import React from 'react';
import './App.css';
import { TemaProvider } from './context/TemaContext.jsx';
import AppContent from './components/AppContent';

function App() {
  return (
    <TemaProvider>
      <AppContent />
    </TemaProvider>
  );
}

export default App;