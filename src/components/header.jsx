import React ,{useState} from 'react';
import styles from '../styles/Header.module.scss';
import { FaRegCopy, FaDownload, FaRegEye, FaCheck } from 'react-icons/fa';
import myProfilePic from '../assets/images/alexisss.jpg';
import resumeImage from '../assets/images/resume-pic.png';
import HireModal from './HireModal';
import CertModal from './CertModal';

const Header = () => {
  const [copied, setCopied] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isResumeOpen, setIsResumeOpen] = useState(false);
  const email = 'alexisbolanio07@gmail.com';
  const cvUrl = '/resume.pdf';

  const handleCopy = () => {
    navigator.clipboard.writeText(email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleDownloadCV = () => {
    const link = document.createElement('a');
    link.href = cvUrl;
    link.download = 'ALEXIS-BOLANIO-RESUME.pdf';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const handleViewCV = () => {
    setIsResumeOpen(true);
  };
  return (
    <header className={styles.header}>
      <div className={styles.leftSide}>
        <div className={styles.profileCircle}>
          <img src={myProfilePic} alt="Alexis" />
        </div>
        <div className={styles.nameInfo}> 
            <div className={styles.nameInfo}>
              <h1>HI I'M, ALEXIS VENEGAS BOLANIO</h1>
              <div className={styles.emailContainer} onClick={handleCopy} title="Click to copy email">
                <span>{email}</span>
                <button className={styles.copyBtn}>
                  {copied ? <FaCheck style={{ color: 'green' }} /> : <FaRegCopy />}
                </button>
                {copied && <span className={styles.tooltip}>Copied!</span>}
              </div>
          </div>
          <button 
              className={styles.hireBtn} 
              onClick={() => setIsModalOpen(true)}
            >
              + Hire Me
            </button>
            <HireModal 
              isOpen={isModalOpen} 
              onClose={() => setIsModalOpen(false)} 
            />
            <CertModal 
              isOpen={isResumeOpen}
              onClose={() => setIsResumeOpen(false)}
              imgSrc={resumeImage}
              certName="Resume"
            />
              </div>
      </div>

      <div className={styles.rightSide}>
        <p>#514 Maligaya Street Bunlo, Bocaue, Bulacan</p>
        <a href="https://www.linkedin.com/in/alexis-bolanio-9538a2200/" target="_blank" rel="noopener noreferrer" className={styles.link}>
          LinkedIn
        </a>
        <div className={styles.actionButtons}>
          <button className={styles.darkBtn} onClick={handleDownloadCV}>
            <FaDownload /> Download CV
          </button>
          <button className={styles.darkBtn} onClick={handleViewCV}>
            <FaRegEye /> View My CV
          </button>
        </div>
      </div>
    </header>
  );
};

export default Header;