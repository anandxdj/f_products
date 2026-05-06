import React from 'react'
import ProductList from './components/ProductList'
import './App.css'

function App() {
  return (
    <div className="app">
      <header className="premium-header">
        <div className="header-content">
          <div className="brand-container">
            <span className="brand-logo">V</span>
            <h1 className="brand-name">VELOCITY</h1>
          </div>
          <nav className="header-nav">
            <span>COLLECTIONS</span>
            <span>BOUTIQUE</span>
            <span>ABOUT</span>
          </nav>
        </div>
      </header>
      <main>
        <ProductList />
      </main>
    </div>
  )
}

export default App
