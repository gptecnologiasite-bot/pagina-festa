import React from 'react'
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom'
import { AppProvider } from './context/AppContext'
import Home from './pages/Public/Home/Home'
import Catalogo from './pages/Public/Catalogo/Catalogo'
import Carrinho from './pages/Public/Carrinho/Carrinho'
import Galeria from './pages/Public/Galeria/Galeria'
import Layout from './components/Layout/Layout'

const NotFound = () => (
  <Layout>
    <div style={{ textAlign: 'center', padding: '100px 20px' }}>
      <h1>Página não encontrada</h1>
      <p style={{ marginBottom: '20px', color: 'var(--color-text-muted)' }}>A página que você tentou acessar não existe.</p>
      <Link to="/" style={{ color: 'var(--color-primary)', fontWeight: 'bold' }}>Voltar para a Home</Link>
    </div>
  </Layout>
);

function App() {
  return (
    <AppProvider>
      <Router>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/catalogo" element={<Catalogo />} />
          <Route path="/carrinho" element={<Carrinho />} />
          <Route path="/galeria" element={<Galeria />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </Router>
    </AppProvider>
  )
}

export default App
