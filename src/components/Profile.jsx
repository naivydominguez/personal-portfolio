import { useRef } from "react";
import "../styles/Profile.css";
import education from "../data/education";

function Profile({ onProjects }) {
  const resumeViewer = useRef(null);

  const resumeUrl =
    import.meta.env.BASE_URL + "Naivy_Dominguez_Resume_Public.pdf";

  function openResume() {
    resumeViewer.current.showModal();
  }

  function closeResume() {
    resumeViewer.current.close();
  }

  return (
    <section className="naivy-profile">
      {/* About Me */}

      <h2>Naivy Dominguez</h2>

      <p>
        I'm studying Computer Science at UIUC, with interests in software
        engineering, backend development, robotics and autonomous systems.
      </p>

      <p>
        I created this little corner of the internet to bring back the
        technological optimism of the early 2000s.
      </p>

      {/* Profile Buttons */}

      <div className="profile-actions">
        <button className="glass-button" onClick={onProjects}>
          Explore my projects
        </button>

        <button className="glass-button" onClick={openResume}>
          View resume
        </button>
      </div>

      {/* Education */}

      <details>
        <summary>Education</summary>

        {education.map((edu) => (
          <article className="profile-entry" key={edu.id}>
            <h3>{edu.institution}</h3>

            <p>{edu.degree}</p>

            <span className="profile-date">
              {edu.completed ? "Graduated" : "Expected"} {edu.graduationDate}
            </span>

            {edu.gpa != null && (
              <p>
                <strong>GPA:</strong> {edu.gpa}/4.0
              </p>
            )}

            {/* Coursework */}

            {edu.coursework.length > 0 && (
              <>
                <p>
                  <strong>Relevant Coursework</strong>
                </p>

                <ul>
                  {edu.coursework.map((course) => (
                    <li key={course}>{course}</li>
                  ))}
                </ul>
              </>
            )}

            {/* Awards */}

            {edu.awards.length > 0 && (
              <>
                <p>
                  <strong>Awards & Scholarships</strong>
                </p>

                <ul>
                  {edu.awards.map((award) => (
                    <li key={award}>{award}</li>
                  ))}
                </ul>
              </>
            )}

            {/* Involvement */}

            {edu.involvement.length > 0 && (
              <>
                <p>
                  <strong>Campus Involvement</strong>
                </p>

                <ul>
                  {edu.involvement.map((activity) => (
                    <li key={activity}>{activity}</li>
                  ))}
                </ul>
              </>
            )}
          </article>
        ))}
      </details>

      {/* Experience */}

      <details>
        <summary>Experience</summary>

        <article className="profile-entry">
          <h3>Break Through Tech AI Fellow</h3>

          <p>Break Through Tech</p>

          <span className="profile-date">May 2026 – Present</span>

          <ul>
            <li>
              Selected from over 4,000 applicants for a 12-month technical AI
              fellowship.
            </li>
            <li>
              Trained and evaluated machine learning models for classification,
              natural language processing and computer vision.
            </li>
          </ul>
        </article>

        <article className="profile-entry">
          <h3>SEO Tech Developer Fellow</h3>

          <p>Sponsors for Educational Opportunity</p>

          <span className="profile-date">June 2026 – July 2026</span>

          <ul>
            <li>
              Collaborated with a five-person Agile team to build ImmerBot, an
              AI-powered language learning application.
            </li>
            <li>
              Developed eight onboarding screens using React Native and
              TypeScript.
            </li>
            <li>
              Integrated Google OAuth with Supabase and FastAPI endpoints.
            </li>
          </ul>
        </article>

        <article className="profile-entry">
          <h3>Coding Instructor</h3>

          <p>Code Ninjas</p>

          <span className="profile-date">November 2025 – June 2026</span>

          <ul>
            <li>
              Mentored over 20 students in JavaScript, game development and
              debugging.
            </li>
            <li>
              Customized coding lessons to encourage independent
              problem-solving.
            </li>
          </ul>
        </article>
      </details>

      {/* Technical Skills */}

      <details>
        <summary>Technical Skills</summary>

        <h3>Programming Languages</h3>

        <div className="profile-skills">
          {["Python", "C++", "Java", "JavaScript", "SQL", "HTML", "CSS"].map(
            (skill) => (
              <span className="skill-tag" key={skill}>
                {skill}
              </span>
            ),
          )}
        </div>

        <h3>Backend & Development</h3>

        <div className="profile-skills">
          {[
            "FastAPI",
            "Flask",
            "REST APIs",
            "Supabase",
            "React",
            "React Native",
            "Expo",
            "Git",
            "GitHub",
            "pytest",
          ].map((skill) => (
            <span className="skill-tag" key={skill}>
              {skill}
            </span>
          ))}
        </div>

        <h3>Artificial Intelligence & Machine Learning</h3>

        <div className="profile-skills">
          {[
            "PyTorch",
            "Hugging Face",
            "LangGraph",
            "scikit-learn",
            "NumPy",
            "Pandas",
          ].map((skill) => (
            <span className="skill-tag" key={skill}>
              {skill}
            </span>
          ))}
        </div>

        <h3>Robotics & Autonomous Systems</h3>

        <div className="profile-skills">
          {[
            "ROS 2",
            "LiDAR",
            "PID Control",
            "Path Planning",
            "CasADi",
            "IPOPT",
          ].map((skill) => (
            <span className="skill-tag" key={skill}>
              {skill}
            </span>
          ))}
        </div>
      </details>

      {/* Leadership */}

      <details>
        <summary>Leadership & Community</summary>

        <article className="profile-entry">
          <h3>RT Technical Projects Chair</h3>

          <p>Society of Hispanic Professional Engineers (SHPE)</p>

          <span className="profile-date">October 2026 – Present</span>

          <ul>
            <li>
              Organize technical workshops, engineering projects and team
              meetings.
            </li>
            <li>
              Coordinate events involving CAD, hardware and engineering design.
            </li>
          </ul>
        </article>

        <article className="profile-entry">
          <h3>Vice President</h3>

          <p>Latinos Unidos</p>

          <span className="profile-date">January 2025 – December 2025</span>

          <ul>
            <li>
              Led seven cultural awareness and engagement events reaching
              approximately 75 students.
            </li>
            <li>
              Organized a study abroad workshop that inspired four scholarship
              applications.
            </li>
          </ul>
        </article>
      </details>

      {/* Contact */}

      <div className="profile-contact">
        <a href="mailto:naivydominguez05@gmail.com">Email</a>

        <a
          href="https://www.linkedin.com/in/naivydominguez/"
          target="_blank"
          rel="noopener noreferrer"
        >
          LinkedIn
        </a>

        <a
          href="https://github.com/naivydominguez"
          target="_blank"
          rel="noopener noreferrer"
        >
          GitHub
        </a>
      </div>

      {/* Resume Viewer */}

      <dialog
        ref={resumeViewer}
        className="resume-viewer"
        aria-label="Naivy Dominguez resume"
      >
        <header>
          <span>Naivy Dominguez — Resume</span>

          <button onClick={closeResume} aria-label="Close resume">
            ×
          </button>
        </header>

        <div>
          <a href={resumeUrl} target="_blank" rel="noopener noreferrer">
            Open in new tab
          </a>

          <a href={resumeUrl} download>
            Download PDF
          </a>
        </div>

        <iframe src={resumeUrl} title="Naivy Dominguez Resume" loading="lazy" />
      </dialog>
    </section>
  );
}

export default Profile;
