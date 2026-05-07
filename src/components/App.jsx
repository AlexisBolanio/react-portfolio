import React, { useState } from 'react';
import { FaRegCopy, FaRegEye } from 'react-icons/fa';
import styles from '../styles/App.module.scss';
import Header from './header';
import CertModal from './CertModal';
import ProjectGalleryModal from './ProjectGalleryModal';

import cyberCertImg from "../assets/images/introduction_cybersecurity.png";
import capstoneCertImg from "../assets/images/public_forum.png";
import bikeShop1 from '../assets/images/bike-shop-1.png';
import bikeShop2 from '../assets/images/bike-shop-2.png';
import bikeShop3 from '../assets/images/bike-shop-3.png';
import bikeShop4 from '../assets/images/bike-shop-4.png';
import bikeShop5 from '../assets/images/bike-shop-5.png';
import pdmHeroes1 from '../assets/images/pdm-heroes-1.png';
import pdmHeroes2 from '../assets/images/pdm-heroes-2.png';
import pdmHeroes3 from '../assets/images/pdm-heroes-3.png';
import pdmHeroes4 from '../assets/images/pdm-heroes-4.png';
import pdmHeroes5 from '../assets/images/pdm-heroes-5.jpg';

const projectGalleries = {
  bikeShop3D: {
    title: '3D Product View for Bike Shop',
    images: [bikeShop1, bikeShop2, bikeShop3, bikeShop4, bikeShop5],
  },
  pdmHeroes: {
    title: 'PDM Heroes AR Game',
    images: [pdmHeroes1, pdmHeroes2, pdmHeroes3, pdmHeroes4, pdmHeroes5],
  },
};

function App() {
  const [modalData, setModalData] = useState({ isOpen: false, imgSrc: null, certName: '' });
  const [projectModal, setProjectModal] = useState({ isOpen: false, projectKey: null });

  const openCert = (img, name) => {
    setModalData({ isOpen: true, imgSrc: img, certName: name });
  };

  const closeCert = () => {
    setModalData({ isOpen: false, imgSrc: null, certName: '' });
  };

  const openProjectGallery = (projectKey) => {
    setProjectModal({ isOpen: true, projectKey });
  };

  const closeProjectGallery = () => {
    setProjectModal({ isOpen: false, projectKey: null });
  };
  return (
    <div className={styles.container}>
      <Header />

      <div className={styles.gridTwoCols}>
        <section className={styles.cardBioCertificates}>
          <p className={styles.bioText}>
          Motivated BSIT graduate skilled in end-to-end software development. 
          I bridge the gap between full-stack web technologies and hardware systems, 
          ensuring that software doesn't just look good, but runs efficiently on the metal.
          With a disciplined approach to QA testing, I am committed to delivering clean,
          scalable code and high-performance digital solutions that prioritize user
          experience and technical reliability.
          </p>
        </section>
        
        <section className={styles.cardBioCertificates}>
          <h3>CERTIFICATES</h3>
          <p className={styles.sub}>Click on the eye icon to view each certificate.</p>
          <div className={styles.certItem}>INTRODUCTION TO CYBERSECURITY
             <button 
              className={styles.eyeBtn} 
              onClick={() => openCert(cyberCertImg, 'Introduction to Cybersecurity')}
            >
              <FaRegEye />
            </button></div>
          <div className={styles.certItem}>CAPSTONE PUBLIC FORUM <button 
              className={styles.eyeBtn} 
              onClick={() => openCert(capstoneCertImg, 'Capstone Public Forum')}
            >
              <FaRegEye />
            </button></div>
        </section>
      </div>

      <div className={styles.gridTwoColsEven}>
        <section className={styles.cardTechSkills}>
          <h3>TECH STACK</h3>
          <div className={styles.techGrid}>
            <button className={styles.html}>HTML & CSS</button>
            <button className={styles.mysql}>MYSQL</button>
            <button className={styles.js}>JAVASCRIPT</button>
            <button className={styles.php}>PHP</button>
            <button className={styles.csharp}>C#</button>
            <button className={styles.unity}>UNITY</button>
          </div>
        </section>

        <section className={styles.cardTechSkills}>
          <h3>SKILLS</h3>
          <div className={styles.skillsGrid}>
            <span>Full Stack Development</span>
            <span>Back End Development</span>
            <span>Unity Development</span>
            <span>Software Quality Assurance</span>
            <span>Database Design</span>
            <span>Data Flow Diagram</span>
            <span>Database Management</span>
          </div>
        </section>
      </div>

      <div className={styles.gridTwoColsEven}>
        <section className={styles.cardExperienceProjects}>
          <h3>EXPERIENCE</h3>
          <div className={styles.expItem}>
            <strong>1. Project Leader , Software Quality Assurance and Developer</strong>
            <br />
            <span className={styles.date}>March 2025 - Nov 2025</span>
            <p>Led the development of an AR application, 
              focusing on database design, backend engineering,
              and system analysis to deliver a high-performance, 
              integrated solution.</p>
          </div>
          <div className={styles.expItem}>
            <strong>2. System Solution Officer Intern </strong>
            <br />
            <span className={styles.date}>January 2026 - April 2026</span>
            <p>Technical-minded intern specializing in system optimization. 
            I excel at debugging and developing robust solutions using AppSheet,
            while ensuring data integrity through meticulous data cleaning and 
            analysis. Proficient in QA testing and documenting functional 
            specifications to improve existing system workflows.</p>
          </div>
        </section>

        <section className={styles.cardExperienceProjects}>
          <h3>SAMPLE PROJECTS</h3>
          <p className={styles.sub}>Click to view the live or the images will pop up</p>
          <div className={styles.projList}>
            <button className={styles.pRed}><a href="https://tilefits.com" target="_blank" rel="noopener noreferrer" className={styles.link}>Ordering & Billing With AR Fitting For Tile Shop (Capstone)</a></button>
            <button className={styles.pLime}><a href="https://ojt.infinityfreeapp.com" target="_blank" rel="noopener noreferrer" className={styles.link}>On-the-Job Training (OJT) TRACKER WITH DD LIST OF TASK</a></button>
            <button className={styles.pTeal} onClick={() => openProjectGallery('bikeShop3D')}>Ordering & Billing With 3D Product View For Bike Shop</button>
            <div className={styles.flexRow}>
              <button className={styles.pBrown}><a href="https://e-sulat-tula.infinityfreeapp.com/" target="_blank" rel="noopener noreferrer" className={styles.link}>E-Sulat-Tula</a></button>
              <button className={styles.pGreen} onClick={() => openProjectGallery('pdmHeroes')}>PDM HEROES AR GAME</button>
            </div>
          </div>
        </section>
      </div>
      <CertModal 
        isOpen={modalData.isOpen} 
        onClose={closeCert} 
        imgSrc={modalData.imgSrc} 
        certName={modalData.certName} />
      <ProjectGalleryModal
        isOpen={projectModal.isOpen}
        onClose={closeProjectGallery}
        title={projectModal.projectKey ? projectGalleries[projectModal.projectKey].title : ''}
        images={projectModal.projectKey ? projectGalleries[projectModal.projectKey].images : []}
      />
    </div>
  );
}

export default App;