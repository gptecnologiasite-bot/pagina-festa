import React from 'react';
import { FiInstagram, FiFacebook } from 'react-icons/fi';
import { FaWhatsapp } from 'react-icons/fa';
import styles from './Footer.module.css';

const Footer = () => {
  return (
    <footer className={styles.footer}>
      <div className={`container ${styles.footerContent}`}>
        <div>
          <h3 className={styles.logo}>Fest<span>Joy</span></h3>
          <p className={styles.desc}>Alegria e diversão garantida para a sua festa. Aluguel de brinquedos e equipamentos com qualidade e segurança.</p>
        </div>
        <div>
          <h4 className={styles.title}>Links Úteis</h4>
          <ul className={styles.links}>
            <li><a href="/catalogo">Catálogo</a></li>
            <li><a href="/galeria">Galeria</a></li>
            <li><a href="/login">Área do Cliente</a></li>
          </ul>
        </div>
        <div>
          <h4 className={styles.title}>Contato e Redes Sociais</h4>
          <p className={styles.desc}>WhatsApp: (11) 99999-9999</p>
          <p className={styles.desc}>Email: contato@festjoy.com.br</p>
          <div className={styles.socialIcons}>
            <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" aria-label="Instagram">
              <FiInstagram />
            </a>
            <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" aria-label="Facebook">
              <FiFacebook />
            </a>
            <a href="https://wa.me/5511999999999" target="_blank" rel="noopener noreferrer" aria-label="WhatsApp">
              <FaWhatsapp />
            </a>
          </div>
        </div>
      </div>
      <div className={styles.bottom}>
        <p>&copy; {new Date().getFullYear()} FestJoy. Todos os direitos reservados.</p>
      </div>
    </footer>
  );
};

export default Footer;
