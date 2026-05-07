import React from 'react';
import styles from '../styles/CertModal.module.scss';
import { FaTimes } from 'react-icons/fa';

const CertModal = ({ isOpen, onClose, imgSrc, certName }) => {
  if (!isOpen || !imgSrc) return null; 

  return (
    <div className={styles.overlay} onClick={onClose}>
      <div className={styles.modal} onClick={(e) => e.stopPropagation()}>
        <div className={styles.header}>
          <h3>{certName}</h3>
          <button className={styles.closeBtn} onClick={onClose}>
            <FaTimes />
          </button>
        </div>
        <div className={styles.body}>
          <img src={imgSrc} alt={certName} />
        </div>
      </div>
    </div>
  );
};

export default CertModal;