import React from 'react';
import styles from '../styles/ProjectGalleryModal.module.scss';
import { FaTimes } from 'react-icons/fa';

const ProjectGalleryModal = ({ isOpen, onClose, title, images }) => {
  if (!isOpen || !images?.length) return null;

  return (
    <div className={styles.overlay} onClick={onClose}>
      <div className={styles.modal} onClick={(e) => e.stopPropagation()}>
        <div className={styles.header}>
          <h3>{title}</h3>
          <button className={styles.closeBtn} onClick={onClose}>
            <FaTimes />
          </button>
        </div>
        <div className={styles.body}>
          <div className={styles.imagesGrid}>
            {images.map((src, index) => (
              <div key={index} className={styles.imageCard}>
                <img src={src} alt={`${title} screenshot ${index + 1}`} loading="lazy" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProjectGalleryModal;
