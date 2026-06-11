import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Layout from '../../../components/Layout/Layout';
import styles from './Galeria.module.css';

const galleryImages = [
  { id: 1, src: '/images/1.png', category: 'Infláveis', alt: 'Festa com Pula-Pula' },
  { id: 2, src: '/images/2.png', category: 'Camas Elásticas', alt: 'Crianças na Cama Elástica' },
  { id: 3, src: '/images/3.png', category: 'Para Bebês', alt: 'Piscina de Bolinhas' },
  { id: 4, src: '/images/4.png', category: 'Infláveis', alt: 'Tobogã Gigante' },
  { id: 5, src: '/images/5.png', category: 'Alimentação', alt: 'Carrinho de Algodão Doce' },
  { id: 6, src: '/images/6.png', category: 'Radicais', alt: 'Touro Mecânico' }
];

const Galeria = () => {
  const [selectedImage, setSelectedImage] = useState(null);
  const [filter, setFilter] = useState('Todas');

  const categories = ['Todas', ...new Set(galleryImages.map(img => img.category))];
  
  const filteredImages = filter === 'Todas' 
    ? galleryImages 
    : galleryImages.filter(img => img.category === filter);

  return (
    <Layout>
      <div className={`container ${styles.galeriaPage}`}>
        <div className={styles.header}>
          <h1>Galeria de Eventos</h1>
          <p>Confira algumas das festas que ajudamos a tornar inesquecíveis!</p>
        </div>

        <div className={styles.filters}>
          {categories.map(cat => (
            <button
              key={cat}
              className={`${styles.filterBtn} ${filter === cat ? styles.active : ''}`}
              onClick={() => setFilter(cat)}
            >
              {cat}
            </button>
          ))}
        </div>

        <motion.div className={styles.grid} layout>
          {filteredImages.map(image => (
            <motion.div
              key={image.id}
              className={styles.imageCard}
              layoutId={`image-${image.id}`}
              onClick={() => setSelectedImage(image)}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.8 }}
              transition={{ duration: 0.3 }}
            >
              <img src={image.src} alt={image.alt} loading="lazy" />
              <div className={styles.overlay}>
                <span>Ampliar</span>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Lightbox Modal */}
        <AnimatePresence>
          {selectedImage && (
            <motion.div
              className={styles.lightbox}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedImage(null)}
            >
              <motion.img
                src={selectedImage.src}
                alt={selectedImage.alt}
                layoutId={`image-${selectedImage.id}`}
                className={styles.lightboxImage}
              />
              <button 
                className={styles.closeBtn}
                onClick={() => setSelectedImage(null)}
              >
                &times;
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </Layout>
  );
};

export default Galeria;
