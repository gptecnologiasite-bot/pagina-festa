import React, { useContext, useState } from 'react';
import { FiTrash2, FiPlus, FiMinus } from 'react-icons/fi';
import { motion, AnimatePresence } from 'framer-motion';
import { AppContext } from '../../../context/AppContext';
import Layout from '../../../components/Layout/Layout';
import styles from './Carrinho.module.css';

const Carrinho = () => {
  const { cart, removeFromCart, updateQuantity } = useContext(AppContext);
  const [showPix, setShowPix] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [comprovante, setComprovante] = useState(null);
  
  const [formData, setFormData] = useState({
    nome: '',
    telefone: '',
    dataEvento: '',
    endereco: '',
    cidade: '',
    observacoes: ''
  });

  const subtotal = cart.reduce((acc, item) => acc + (item.price * item.quantity), 0);
  const taxaEntrega = subtotal > 0 ? 50.00 : 0;
  const total = subtotal + taxaEntrega;

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleCheckout = (e) => {
    e.preventDefault();
    if (cart.length === 0) {
      alert("Seu carrinho está vazio!");
      return;
    }
    // Abre o modal de PIX ao invés de ir pro WhatsApp direto
    setShowPix(true);
  };

  const handleFinalizePix = () => {
    setShowPix(false);
    setIsSuccess(true);
  };

  const generateMessage = () => {
    let mensagem = `*RECIBO DE ALUGUEL - FESTJOY*%0A%0A`;
    mensagem += `*Cliente:* ${formData.nome}%0A`;
    mensagem += `*Telefone:* ${formData.telefone}%0A`;
    mensagem += `*Data do Evento:* ${formData.dataEvento}%0A`;
    mensagem += `*Endereço:* ${formData.endereco}, ${formData.cidade}%0A`;
    if (formData.observacoes) {
      mensagem += `*Obs:* ${formData.observacoes}%0A`;
    }
    mensagem += `%0A*ITENS:*%0A`;
    
    cart.forEach(item => {
      mensagem += `- ${item.quantity}x ${item.name} (R$ ${(item.price * item.quantity).toFixed(2)})%0A`;
    });
    
    mensagem += `%0A*Subtotal:* R$ ${subtotal.toFixed(2)}`;
    mensagem += `%0A*Taxa de Entrega:* R$ ${taxaEntrega.toFixed(2)}`;
    mensagem += `%0A*TOTAL:* R$ ${total.toFixed(2)}`;
    mensagem += `%0A*Pagamento:* PIX`;
    return mensagem;
  };

  const enviarLoja = () => {
    const numeroWhatsApp = "5511999999999"; 
    const url = `https://wa.me/${numeroWhatsApp}?text=${generateMessage()}%0A*Atenção:* Comprovante anexado no site.`;
    window.open(url, '_blank');
  };

  const enviarCliente = () => {
    const numeroCliente = formData.telefone.replace(/\D/g, ''); 
    let num = numeroCliente;
    if (num.length === 10 || num.length === 11) {
        num = '55' + num;
    }
    const url = `https://wa.me/${num}?text=${generateMessage()}%0A%0A_Agradecemos a preferência!_`;
    window.open(url, '_blank');
  };

  const baixarPDF = () => {
    window.print();
  };

  const handleFileChange = (e) => {
    if (e.target.files && e.target.files.length > 0) {
      setComprovante(e.target.files[0]);
    }
  };

  return (
    <Layout>
      <div className={`container ${styles.carrinhoPage}`}>
        <div className={styles.header}>
          <h1>Carrinho e Checkout</h1>
        </div>

        <div className={styles.content}>
          <div className={styles.cartItems}>
            <h2>Seus Produtos</h2>
            {cart.length === 0 ? (
              <div className={styles.empty}>Seu carrinho está vazio.</div>
            ) : (
              <div className={styles.itemList}>
                {cart.map(item => (
                  <div key={item.id} className={styles.item}>
                    <img src={item.image} alt={item.name} className={styles.itemImage} />
                    <div className={styles.itemInfo}>
                      <h3>{item.name}</h3>
                      <p className={styles.itemPrice}>R$ {item.price.toFixed(2)}/dia</p>
                    </div>
                    
                    <div className={styles.quantityControls}>
                      <button type="button" onClick={() => updateQuantity(item.id, item.quantity - 1)}><FiMinus /></button>
                      <span>{item.quantity}</span>
                      <button type="button" onClick={() => updateQuantity(item.id, item.quantity + 1)}><FiPlus /></button>
                    </div>
                    
                    <div className={styles.itemTotal}>
                      R$ {(item.price * item.quantity).toFixed(2)}
                    </div>
                    
                    <button 
                      type="button"
                      className={styles.removeBtn} 
                      onClick={() => removeFromCart(item.id)}
                      aria-label="Remover item"
                    >
                      <FiTrash2 />
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>

          <div className={styles.checkoutForm}>
            <h2>Dados do Evento</h2>
            <form onSubmit={handleCheckout}>
              <div className={styles.formGroup}>
                <label>Nome Completo</label>
                <input type="text" name="nome" value={formData.nome} onChange={handleInputChange} required />
              </div>
              
              <div className={styles.formRow}>
                <div className={styles.formGroup}>
                  <label>Telefone / WhatsApp</label>
                  <input type="text" name="telefone" value={formData.telefone} onChange={handleInputChange} required />
                </div>
                <div className={styles.formGroup}>
                  <label>Data do Evento</label>
                  <input type="date" name="dataEvento" value={formData.dataEvento} onChange={handleInputChange} required />
                </div>
              </div>

              <div className={styles.formGroup}>
                <label>Endereço de Entrega</label>
                <input type="text" name="endereco" value={formData.endereco} onChange={handleInputChange} required />
              </div>

              <div className={styles.formGroup}>
                <label>Cidade</label>
                <input type="text" name="cidade" value={formData.cidade} onChange={handleInputChange} required />
              </div>

              <div className={styles.formGroup}>
                <label>Observações</label>
                <textarea name="observacoes" rows="3" value={formData.observacoes} onChange={handleInputChange}></textarea>
              </div>

              <div className={styles.summary}>
                <div className={styles.summaryRow}>
                  <span>Subtotal</span>
                  <span>R$ {subtotal.toFixed(2)}</span>
                </div>
                <div className={styles.summaryRow}>
                  <span>Taxa de Entrega</span>
                  <span>R$ {taxaEntrega.toFixed(2)}</span>
                </div>
                <div className={`${styles.summaryRow} ${styles.totalRow}`}>
                  <span>Total Geral</span>
                  <span>R$ {total.toFixed(2)}</span>
                </div>
              </div>

              <div className={styles.cartActionButtons}>
                <button type="submit" className={styles.submitBtn} disabled={cart.length === 0}>
                  Finalizar Compra
                </button>
                <button type="button" className={styles.pdfOutlineBtn} onClick={(e) => { e.preventDefault(); baixarPDF(); }} disabled={cart.length === 0}>
                  📄 Baixar Orçamento (PDF)
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>

      {/* Modal PIX */}
      <AnimatePresence>
        {showPix && (
          <motion.div 
            className={styles.modalOverlay}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <motion.div 
              className={styles.pixModal}
              initial={{ y: 50, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: 50, opacity: 0 }}
            >
              <h2>Pagamento via PIX</h2>
              <p>Escaneie o QR Code abaixo com o aplicativo do seu banco para realizar o pagamento (Demonstrativo).</p>
              
              <div className={styles.qrCodeContainer}>
                <img 
                  src={`https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=00020126580014br.gov.bcb.pix0136festjoy@email.com.br5204000053039865802BR5915FestJoy%20Aluguel6009Sao%20Paulo62070503***6304`} 
                  alt="QR Code PIX" 
                  className={styles.qrCode}
                />
              </div>

              <div className={styles.pixInfo}>
                <p><strong>Chave PIX:</strong> festjoy@email.com.br</p>
                <p><strong>Valor Total:</strong> R$ {total.toFixed(2)}</p>
              </div>

              <div className={styles.uploadSection}>
                <p className={styles.uploadInstruction}>Faça o upload do seu comprovante de pagamento abaixo para liberar o envio:</p>
                <input 
                  type="file" 
                  accept="image/*,application/pdf" 
                  id="comprovante" 
                  onChange={handleFileChange} 
                  className={styles.fileInput}
                />
                <label htmlFor="comprovante" className={`${styles.fileLabel} ${comprovante ? styles.fileSelected : ''}`}>
                  {comprovante ? `📄 ${comprovante.name}` : "📎 Escolher arquivo do comprovante"}
                </label>
              </div>

              <div className={styles.modalActions}>
                <button type="button" className={styles.cancelBtn} onClick={() => { setShowPix(false); setComprovante(null); }}>
                  Cancelar
                </button>
                <button 
                  type="button" 
                  className={styles.whatsappBtn} 
                  onClick={handleFinalizePix}
                >
                  {comprovante ? "Confirmar e Prosseguir" : "Avançar sem Comprovante"}
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Modal Sucesso / Recibo */}
      <AnimatePresence>
        {isSuccess && (
          <motion.div 
            className={styles.modalOverlay}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <motion.div 
              className={styles.successModal}
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
            >
              <h2>🎉 Pedido Concluído!</h2>
              <p>Como você deseja enviar o recibo?</p>
              
              <div className={styles.successActions}>
                <button type="button" className={styles.whatsappBtn} onClick={enviarLoja}>
                  📲 Enviar para a Loja
                </button>
                <button type="button" className={styles.whatsappBtn} onClick={enviarCliente} disabled={!formData.telefone}>
                  💬 Enviar para o Cliente
                </button>
                <button type="button" className={styles.pdfBtn} onClick={baixarPDF}>
                  📄 Baixar Recibo (PDF)
                </button>
                <button type="button" className={styles.cancelBtn} onClick={() => { setIsSuccess(false); setComprovante(null); }}>
                  Fechar
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Área Oculta para Impressão do Recibo PDF */}
      <div className={styles.printArea}>
        <h1>FestJoy - Recibo de Aluguel</h1>
        <hr />
        <p><strong>Data do Pedido:</strong> {new Date().toLocaleDateString()}</p>
        <p><strong>Cliente:</strong> {formData.nome}</p>
        <p><strong>Telefone:</strong> {formData.telefone}</p>
        <p><strong>Data do Evento:</strong> {formData.dataEvento}</p>
        <p><strong>Endereço:</strong> {formData.endereco}, {formData.cidade}</p>
        {formData.observacoes && <p><strong>Observações:</strong> {formData.observacoes}</p>}
        <hr />
        <h3>Itens Alugados</h3>
        <ul>
          {cart.map(item => (
            <li key={item.id}>{item.quantity}x {item.name} - R$ {(item.price * item.quantity).toFixed(2)}</li>
          ))}
        </ul>
        <hr />
        <p><strong>Subtotal:</strong> R$ {subtotal.toFixed(2)}</p>
        <p><strong>Taxa de Entrega:</strong> R$ {taxaEntrega.toFixed(2)}</p>
        <h2>Total: R$ {total.toFixed(2)}</h2>
        <p><strong>Forma de Pagamento:</strong> PIX (Pago)</p>
      </div>
    </Layout>
  );
};

export default Carrinho;
