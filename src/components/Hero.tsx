import './Hero.css';

interface HeroProps {
  name: string;
  title: string;
  about: string;
}

export const Hero = ({ name, title, about }: HeroProps) => {
  return (
    <section id="about" className="hero">
      <div className="hero-content">
        <h1 className="hero-title">{name}</h1>
        <h2 className="hero-subtitle">{title}</h2>
        <p className="hero-about">{about}</p>
      </div>
    </section>
  );
};
