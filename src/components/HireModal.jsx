import React, { useState } from 'react';
import emailjs from '@emailjs/browser';
import styles from '../styles/HireModal.module.scss';

const HireModal = ({ isOpen, onClose }) => {
  const [formData, setFormData] = useState({ from_name: '', from_email: '', message: '' });
  const [status, setStatus] = useState('');

  if (!isOpen) return null; // Huwag i-render kung hindi open

  const sendEmail = (e) => {
    e.preventDefault();
    setStatus('Sending...');

    emailjs.send(
      'service_yd5r1m2', 
      'YOUR_TEMPLATE_ID', 
      formData, 
      'QWWzLUT-LmPJNYCWt'
    )
    .then(() => {
      setStatus('Message Sent! 🚀');
      setTimeout(() => { onClose(); setStatus(''); }, 2000);
    })
    .catch(() => setStatus('Failed to send. ❌'));
  };

  return (
    <div className={styles.overlay} onClick={onClose}>
      <div className={styles.modal} onClick={(e) => e.stopPropagation()}>
        <h2>Hire Me</h2>
        <form onSubmit={sendEmail}>
          <input 
            type="text" placeholder="Your Name" required 
            onChange={(e) => setFormData({...formData, from_name: e.target.value})}
          />
          <input 
            type="email" placeholder="Your Email" required 
            onChange={(e) => setFormData({...formData, from_email: e.target.value})}
          />
          <textarea 
            placeholder="Tell me about your project..." required
            onChange={(e) => setFormData({...formData, message: e.target.value})}
          ></textarea>
          <div className={styles.actions}>
            <button type="button" onClick={onClose}>Cancel</button>
            <button type="submit" className={styles.sendBtn}>Send Message</button>
          </div>
          {status && <p className={styles.status}>{status}</p>}
        </form>
      </div>
    </div>
  );
};

export default HireModal;