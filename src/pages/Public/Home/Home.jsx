import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { products } from '../../../data/products';
import ProductCard from '../../../components/ProductCard/ProductCard';
import Layout from '../../../components/Layout/Layout';
import styles from './Home.module.css';

const Home = () => {
  const featuredProducts = products.slice(0, 4);

  return (
    <Layout>
      {/* Hero Section */}
      <section className={styles.hero}>
        <div className={`container ${styles.heroContent}`}>
          <motion.div 
            className={styles.heroText}
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
          >
            <h1>Alegria garantida para a sua festa!</h1>
            <p>Alugue os melhores brinquedos e equipamentos com segurança e preço justo. Entregamos e montamos para você.</p>
            <div className={styles.heroButtons}>
              <Link to="/catalogo" className={styles.btnPrimary}>Ver Catálogo</Link>
              <Link to="/carrinho" className={styles.btnSecondary}>Meu Carrinho</Link>
            </div>
          </motion.div>
          
          <motion.div 
            className={styles.heroImageContainer}
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <img src="https://images.unsplash.com/photo-1543888365-1d07255f0532?auto=format&fit=crop&q=80&w=800" alt="Crianças brincando" className={styles.heroImage} />
          </motion.div>
        </div>
      </section>

      {/* Featured Products */}
      <section className={styles.featured}>
        <div className={`container`}>
          <div className={styles.sectionHeader}>
            <h2>Produtos em Destaque</h2>
            <Link to="/catalogo" className={styles.viewAll}>Ver Todos</Link>
          </div>
          
          <div className={styles.grid}>
            {featuredProducts.map(product => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* Info Section */}
      <section className={styles.info}>
        <div className={`container ${styles.infoGrid}`}>
          <div className={styles.infoCard}>
            <div className={styles.infoIcon}>🚚</div>
            <h3>Entrega e Montagem</h3>
            <p>Nossa equipe entrega e monta os equipamentos no local da sua festa.</p>
          </div>
          <div className={styles.infoCard}>
            <div className={styles.infoIcon}>🛡️</div>
            <h3>Segurança em 1º Lugar</h3>
            <p>Todos os brinquedos são higienizados e passam por manutenção rigorosa.</p>
          </div>
          <div className={styles.infoCard}>
            <div className={styles.infoIcon}>⭐</div>
            <h3>Qualidade Premium</h3>
            <p>Equipamentos novos, coloridos e das melhores marcas do mercado.</p>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Home;
