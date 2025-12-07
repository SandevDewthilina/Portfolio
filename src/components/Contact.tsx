import './Contact.css';

interface ContactProps {
  email: string;
  phone: string;
  location: string;
  linkedin?: string;
  github?: string;
  website?: string;
}

export const Contact = ({ email, phone, location, linkedin, github, website }: ContactProps) => {
  return (
    <section id="contact" className="contact-section">
      <div className="section-container">
        <h2 className="section-title">Get In Touch</h2>
        <div className="contact-content">
          <p className="contact-intro">
            I'm always open to new opportunities and collaborations. Feel free to reach out!
          </p>

          <div className="contact-info">
            <div className="contact-item">
              <span className="contact-icon">📧</span>
              <a href={`mailto:${email}`}>{email}</a>
            </div>

            <div className="contact-item">
              <span className="contact-icon">📱</span>
              <a href={`tel:${phone}`}>{phone}</a>
            </div>

            <div className="contact-item">
              <span className="contact-icon">📍</span>
              <span>{location}</span>
            </div>
          </div>

          {(linkedin || github || website) && (
            <div className="social-links">
              {linkedin && (
                <a href={linkedin} target="_blank" rel="noopener noreferrer" className="social-link">
                  LinkedIn
                </a>
              )}
              {github && (
                <a href={github} target="_blank" rel="noopener noreferrer" className="social-link">
                  GitHub
                </a>
              )}
              {website && (
                <a href={website} target="_blank" rel="noopener noreferrer" className="social-link">
                  Website
                </a>
              )}
            </div>
          )}
        </div>
      </div>
    </section>
  );
};
