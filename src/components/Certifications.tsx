import type { Certification } from '../data/portfolioData';
import './Certifications.css';

interface CertificationsProps {
  certifications: Certification[];
}

export const Certifications = ({ certifications }: CertificationsProps) => {
  return (
    <section id="certifications" className="certifications-section">
      <div className="section-container">
        <h2 className="section-title">Certifications</h2>
        <div className="certifications-list">
          {certifications.map((cert, index) => (
            <div key={index} className="certification-item">
              <div className="certification-icon">
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" width="24" height="24">
                  <path d="M12 2L15.09 8.26L22 9.27L17 14.14L18.18 21.02L12 17.77L5.82 21.02L7 14.14L2 9.27L8.91 8.26L12 2Z"/>
                </svg>
              </div>
              <div className="certification-content">
                <h3 className="certification-name">{cert.name}</h3>
                <p className="certification-issuer">{cert.issuer}</p>
              </div>
              <span className="certification-year">{cert.year}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
