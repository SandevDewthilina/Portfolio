import type { Education as EducationType } from '../data/portfolioData';
import './Education.css';

interface EducationProps {
  education: EducationType[];
}

export const Education = ({ education }: EducationProps) => {
  return (
    <section id="education" className="education-section">
      <div className="section-container">
        <h2 className="section-title">Education</h2>
        <div className="education-list">
          {education.map((edu, index) => (
            <div key={index} className="education-item">
              <div className="education-header">
                <div>
                  <h3 className="education-degree">{edu.degree}</h3>
                  <p className="education-institution">{edu.institution} • {edu.location}</p>
                </div>
                <span className="education-period">{edu.period}</span>
              </div>
              {edu.details && (
                <p className="education-details">{edu.details}</p>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
