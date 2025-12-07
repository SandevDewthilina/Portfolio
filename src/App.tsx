import './App.css'
import { Header } from './components/Header'
import { Hero } from './components/Hero'
import { Experience } from './components/Experience'
import { Education } from './components/Education'
import { Certifications } from './components/Certifications'
import { Skills } from './components/Skills'
import { Contact } from './components/Contact'
import { portfolioData } from './data/portfolioData'

function App() {
  return (
    <div className="app">
      <Header />
      <main>
        <Hero
          name={portfolioData.personalInfo.name}
          title={portfolioData.personalInfo.title}
          about={portfolioData.about}
        />
        <Experience experiences={portfolioData.experience} />
        <Education education={portfolioData.education} />
        <Certifications certifications={portfolioData.certifications} />
        <Skills skills={portfolioData.skills} />
        <Contact
          email={portfolioData.personalInfo.email}
          phone={portfolioData.personalInfo.phone}
          location={portfolioData.personalInfo.location}
          linkedin={portfolioData.personalInfo.linkedin}
          github={portfolioData.personalInfo.github}
          website={portfolioData.personalInfo.website}
        />
      </main>
    </div>
  )
}

export default App
