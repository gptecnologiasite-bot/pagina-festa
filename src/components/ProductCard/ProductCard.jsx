import React, { useContext } from 'react';
import { motion } from 'framer-motion';
import { FiShoppingCart, FiStar } from 'react-icons/fi';
import { AppContext } from '../../context/AppContext';
import styles from './ProductCard.module.css';

const ProductCard = ({ product }) => {
  const { addToCart } = useContext(AppContext);

  return (
    <motion.div 
      className={styles.card}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      whileHover={{ y: -5 }}
      transition={{ duration: 0.3 }}
    >
      <div className={styles.imageContainer}>
        <img src={product.image} alt={product.name} className={styles.image} />
        {!product.available && <span className={styles.badge}>Indisponível</span>}
      </div>
      
      <div className={styles.content}>
        <div className={styles.category}>{product.category}</div>
        <h3 className={styles.title}>{product.name}</h3>
        
        <div className={styles.rating}>
          <FiStar className={styles.starIcon} />
          <span>{product.rating}</span>
        </div>
        
        <div className={styles.footer}>
          <div className={styles.price}>
            <span className={styles.currency}>R$</span>
            {product.price.toFixed(2)}
            <span className={styles.period}>/dia</span>
          </div>
          
          <button 
            className={styles.addBtn}
            onClick={() => addToCart(product)}
            disabled={!product.available}
            aria-label="Adicionar ao carrinho"
          >
            <FiShoppingCart />
          </button>
        </div>
      </div>
    </motion.div>
  );
};

export default ProductCard;
