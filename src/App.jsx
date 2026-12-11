
import "./App.css";

function App() {
  return (
    <div>
      {/* Navigation Bar */}
      <nav className="navbar">
        <h2 className="logo">Akshayasri.</h2>

        <div className="nav-links">
          <a href="#home">Home</a>
          <a href="#about">About</a>
          <a href="#skills">Skills</a>
          <a href="#experience">Experience</a>
          <a href="#education">Education</a>
          <a href="#projects">Projects</a>
          <a href="#contact">Contact</a>
        </div>
      </nav>

      {/* Home Section */}
      <section className="home" id="home">
        <div className="home-content">

          <p className="welcome">HELLO, I'M</p>

          <h1>Bokka Akshayasri</h1>

          <h2>Aspiring Software Development Engineer</h2>

          <p className="description">
            I am a Computer Science and Engineering student
            passionate about software development, problem-solving,
            and exploring new technologies.
            I enjoy building projects and continuously improving
            my technical skills.
          </p>

          <div className="buttons">

          <a
          href="/Akshayasri_Resume.pdf"
          download="Akshayasri_Resume.pdf"
          className="btn"
          >
          Download Resume
          </a>

            <a href="#projects" className="btn">
              View My Projects
            </a>

            <a href="#contact" className="btn btn-outline">
              Contact Me
            </a>
          </div>

        </div>
      </section>

      {/* About Section */}
      <section className="about" id="about">
        <h2>About Me</h2>

        <p>
          I am currently pursuing B.Tech in Computer Science
          and Engineering (Honors) at Shri Vishnu Engineering
          College for Women, with an expected graduation year
          of 2028.

          I have a strong interest in software development,
          data structures and algorithms, and building
          technology-driven solutions.
        </p>
      </section>


{/* Skills Section */}
<section className="skills" id="skills">

  <h2>My Technical Skills</h2>

  <p className="skills-description">
    Technologies and programming languages I use
    to build and explore software solutions.
  </p>

  <div className="skills-container">

    <div className="skill-card">
      <h3>Java</h3>
    </div>

    <div className="skill-card">
      <h3>C</h3>
    </div>

    <div className="skill-card">
      <h3>SQL</h3>
    </div>

    <div className="skill-card">
      <h3>HTML</h3>
    </div>

    <div className="skill-card">
      <h3>CSS</h3>
    </div>

    <div className="skill-card">
      <h3>JavaScript</h3>
    </div>

  </div>

</section>



{/* Experience Section */}
<section className="experience" id="experience">

  <h2>My Experience</h2>

  <p className="experience-description">
    My professional journey and industry experience.
  </p>

  <div className="experience-container">

    <div className="experience-card">

      <div className="experience-header">
        <div>
          <h3>Software Engineering Intern</h3>
          <h4>Amazon</h4>
        </div>

        <span className="experience-tag">
          Internship
        </span>
      </div>

      <ul>
        <li>
          Worked on WebLab cleanup activities.
        </li>

        <li>
          Worked on alarm creation to support monitoring
          and operational workflows.
        </li>

        <li>
          Gained exposure to real-world engineering
          processes and team collaboration.
        </li>
      </ul>

    </div>

  </div>

</section>


{/* Education Section */}
<section className="education" id="education">

  <h2>Education</h2>

  <p className="education-description">
    My academic background and qualifications.
  </p>

  <div className="education-container">

    <div className="education-card">

      <span className="education-tag">
        2024 - 2028
      </span>

      <h3>B.Tech - Computer Science and Engineering (Honors)</h3>

      <h4>Shri Vishnu Engineering College for Women</h4>

      <p>
        Currently pursuing undergraduate studies
        with a focus on computer science and
        software development.
      </p>

      <div className="cgpa">
        CGPA: 9.33 / 10
      </div>

    </div>

  </div>

</section>



{/* Projects Section */}

<div className="project_container">

  {/* Project 1 */}
  <div className="project-card">
    <h3>YOLOv8 Object Detection</h3>
    <p>
      Developed an object detection project using YOLOv8
      and the VisDrone dataset. Experimented with YOLOv8n
      and YOLOv8s models to improve small object detection
      in aerial images.
    </p>
    <hr />
    <p>mAP@50: 0.322 → 0.410</p>
  </div>

  {/* Project 2 */}
  <div className="project-card">
    <h3>E-commerce Website</h3>
    <p>
      Developed an E-commerce Website that allows users
      to browse products and explore shopping options
      through an organized and user-friendly interface.
    </p>
  </div>

  {/* Project 3 */}
  <div className="project-card">
    <h3>LookMatch AI (Shop the Look)</h3>
    <p>
      Designed an AI-powered visual commerce application
      that converts outfit images into curated,
      ready-to-purchase fashion bundles.
    </p>
    <p>
      Integrated Google Gemini AI with a FastAPI backend
      to extract fashion attributes and generate product
      recommendations.
    </p>
    <p>
      Implemented bundle pricing, order generation,
      and Razorpay Checkout.
    </p>
    <p><strong>Technologies:</strong> Gemini AI, FastAPI, Razorpay</p>
  </div>

</div>



{/* Contact Section */}
<section id="contact" className="contact">
  <h2>Contact Me</h2>
  <p>
    I am open to internship opportunities, collaborations,
    and connecting with fellow developers.
  </p>

  <div className="contact-links">
    <a href="mailto:akshayasri1977@gmail.com">
      Email Me
    </a>

    <a
      href="https://www.linkedin.com/in/akshayasri-bokka-7081b6330/"
      target="_blank"
      rel="noreferrer"
    >
      LinkedIn
    </a>

    <a
      href="https://github.com/Akshaya030506"
      target="_blank"
      rel="noreferrer"
    >
      GitHub
    </a>
  </div>
</section>


{/* Footer */}
<footer className="footer">
  <p>© 2026 Akshayasri Bokka. All rights reserved.</p>
  <p>Built with React</p>
</footer>

    </div>
  );
}

export default App;
