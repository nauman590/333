import React from 'react';
import LeftSideMenu from './components/LeftSideMenu/LeftSideMenu';

function App() {
  return (
    <div style={{ display: 'flex' }}>
      <LeftSideMenu />
      <main style={{ marginLeft: 260, padding: 32, flex: 1 }}>
        <h1 style={{ color: '#1e293b' }}>Oakwood Residences Dashboard</h1>
        <p style={{ color: '#64748b', marginTop: 8 }}>
          Select a menu item from the sidebar to navigate.
        </p>
      </main>
    </div>
  );
}

export default App;
