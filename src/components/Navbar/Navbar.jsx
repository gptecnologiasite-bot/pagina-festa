import React, { useContext, useState } from 'react';
import { Link } from 'react-router-dom';
import { AppContext } from '../../context/AppContext';
import { FiShoppingCart, FiSun, FiMoon, FiMenu, FiX } from 'react-icons/fi';
import { motion, AnimatePresence } from 'framer-motion';
import styles from './Navbar.module.css';

const Navbar = () => {
  const { theme, toggleTheme, cart } = useContext(AppContext);
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const cartItemCount = cart.reduce((acc, item) => acc + item.quantity, 0);

  const closeMenu = () => setIsMobileOpen(false);

  return (
    <>
      <header className={styles.header}>
        <div className={`container ${styles.navContainer}`}>
          <Link to="/" className={styles.logo} onClick={closeMenu}>
            Fest<span>Joy</span>
          </Link>
          
          <nav className={styles.nav}>
            <Link to="/" className={styles.navLink}>Início</Link>
            <Link to="/catalogo" className={styles.navLink}>Catálogo</Link>
            <Link to="/galeria" className={styles.navLink}>Galeria</Link>
          </nav>

          <div className={styles.actions}>
            <button onClick={toggleTheme} className={styles.iconBtn} aria-label="Alternar Tema">
              {theme === 'light' ? <FiMoon /> : <FiSun />}
            </button>
            
            <Link to="/carrinho" className={styles.cartBtn} onClick={closeMenu}>
              <FiShoppingCart />
              {cartItemCount > 0 && <span className={styles.cartBadge}>{cartItemCount}</span>}
            </Link>

            <button className={styles.mobileMenuBtn} onClick={() => setIsMobileOpen(true)}>
              <FiMenu />
            </button>
          </div>
        </div>
      </header>

      {/* Menu Lateral para Celulares */}
      <AnimatePresence>
        {isMobileOpen && (
          <motion.div 
            className={styles.mobileDrawerOverlay}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <motion.div 
              className={styles.mobileDrawer}
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'tween', duration: 0.3 }}
            >
              <div className={styles.drawerHeader}>
                <h3 className={styles.logo}>Fest<span>Joy</span></h3>
                <button className={styles.closeDrawerBtn} onClick={closeMenu}>
                  <FiX />
                </button>
              </div>
              <nav className={styles.drawerNav}>
                <Link to="/" className={styles.drawerLink} onClick={closeMenu}>Início</Link>
                <Link to="/catalogo" className={styles.drawerLink} onClick={closeMenu}>Catálogo</Link>
                <Link to="/galeria" className={styles.drawerLink} onClick={closeMenu}>Galeria</Link>
              </nav>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Navbar;
