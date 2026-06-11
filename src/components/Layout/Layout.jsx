import React from 'react';
import Navbar from '../Navbar/Navbar';
import Footer from '../Footer/Footer';
import FloatingWhatsApp from '../FloatingWhatsApp/FloatingWhatsApp';
import styles from './Layout.module.css';

const Layout = ({ children }) => {
  return (
    <div className={styles.layout}>
      <div className={styles.demoBanner}>
        ⚠️ <strong>Site Demonstrativo</strong>: Este é um projeto de teste. Nenhum serviço real está sendo oferecido e os pagamentos não são processados.
      </div>
      <Navbar />
      <main className={styles.main}>
        {children}
      </main>
      <Footer />
      <FloatingWhatsApp />
    </div>
  );
};

export default Layout;
