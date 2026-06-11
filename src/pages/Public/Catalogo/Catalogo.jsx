import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { products } from '../../../data/products';
import ProductCard from '../../../components/ProductCard/ProductCard';
import Layout from '../../../components/Layout/Layout';
import styles from './Catalogo.module.css';

const Catalogo = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('Todas');
  
  const categories = ['Todas', ...new Set(products.map(p => p.category))];

  const filteredProducts = products.filter(product => {
    const matchesSearch = product.name.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === 'Todas' || product.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <Layout>
      <div className={`container ${styles.catalogo}`}>
        <motion.div 
          className={styles.header}
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <h1>Catálogo de Produtos</h1>
          <p>Encontre o brinquedo perfeito para a sua festa!</p>
        </motion.div>

        <div className={styles.filters}>
          <input 
            type="text" 
            placeholder="Buscar brinquedos..." 
            className={styles.searchInput}
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
          
          <div className={styles.categoryFilter}>
            {categories.map(category => (
              <button 
                key={category}
                className={`${styles.categoryBtn} ${selectedCategory === category ? styles.active : ''}`}
                onClick={() => setSelectedCategory(category)}
              >
                {category}
              </button>
            ))}
          </div>
        </div>

        <motion.div 
          className={styles.grid}
          layout
        >
          {filteredProducts.length > 0 ? (
            filteredProducts.map(product => (
              <ProductCard key={product.id} product={product} />
            ))
          ) : (
            <div className={styles.empty}>
              <p>Nenhum produto encontrado.</p>
            </div>
          )}
        </motion.div>
      </div>
    </Layout>
  );
};

export default Catalogo;
