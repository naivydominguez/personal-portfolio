import { useState } from "react";
import projects from "../data/projects";
import ProjectList from "./ProjectList";
import "../styles/Browser.css";

function Browser() {
  // Search state
  const [searchQuery, setSearchQuery] = useState("");
  const [showAll, setShowAll] = useState(false);

  // Window state
  const [expanded, setExpanded] = useState(false);
  const [hidden, setHidden] = useState(false);

  // Sidebar and navigation
  const [sidebar, setSidebar] = useState(() => window.innerWidth > 700);

  const [about, setAbout] = useState(false);

  // Load saved bookmarks
  const [saved, setSaved] = useState(() => {
    try {
      const stored = JSON.parse(localStorage.getItem("naivy.saved"));

      if (Array.isArray(stored)) {
        return stored;
      }
    } catch {
      // Browser storage may be unavailable
    }

    return projects
      .filter((project) => project.featured)
      .map((project) => project.id);
  });

  // Add or remove bookmarks
  function toggleSaved(id) {
    const updated = saved.includes(id)
      ? saved.filter((item) => item !== id)
      : [...saved, id];

    setSaved(updated);

    try {
      localStorage.setItem("naivy.saved", JSON.stringify(updated));
    } catch {
      // Keep bookmarks during the current session
    }
  }

  // Normalize search
  const normalizedQuery = searchQuery.trim().toLowerCase();

  // Featured projects
  const featuredProjects = projects.filter((project) => project.featured);

  // Filter projects
  const filteredProjects = projects.filter(
    (project) =>
      project.title.toLowerCase().includes(normalizedQuery) ||
      project.category.toLowerCase().includes(normalizedQuery) ||
      project.technologies.join(" ").toLowerCase().includes(normalizedQuery) ||
      project.description.toLowerCase().includes(normalizedQuery),
  );

  // Handle search
  function handleSearch(text) {
    setSearchQuery(text);
    setShowAll(false);
    setAbout(false);

    if (window.innerWidth <= 700) {
      setSidebar(false);
    }
  }

  // Navigation
  function navigate(page) {
    setSearchQuery("");
    setAbout(page === "about");
    setShowAll(page === "projects");

    if (window.innerWidth <= 700) {
      setSidebar(false);
    }
  }

  // I'm Feeling Lucky
  function handleLucky() {
    const availableProjects =
      filteredProjects.length > 0 ? filteredProjects : projects;

    if (availableProjects.length === 0) return;

    const randomIndex = Math.floor(Math.random() * availableProjects.length);

    handleSearch(availableProjects[randomIndex].title);
  }

  // Close browser
  function closeBrowser() {
    navigate("home");
    setExpanded(false);
    setHidden(true);
  }

  // Minimized browser
  if (hidden) {
    return (
      <button className="browser-reopen" onClick={() => setHidden(false)}>
        🌐 Open Naivy Browser
      </button>
    );
  }

  return (
    <div className={`browser-window ${expanded ? "maximized" : ""}`}>
      {/* Windows XP title bar */}

      <header className="browser-titlebar">
        <div className="browser-title">🌐 Naivy! – Browser</div>

        <div className="window-controls">
          <button aria-label="Minimize" onClick={() => setHidden(true)}>
            −
          </button>

          <button
            aria-label={expanded ? "Restore" : "Maximize"}
            onClick={() => setExpanded(!expanded)}
          >
            □
          </button>

          <button
            className="close-button"
            aria-label="Close"
            onClick={closeBrowser}
          >
            ×
          </button>
        </div>
      </header>

      <div className="browser-body">
        {/* Retractable sidebar */}

        {sidebar && (
          <aside className="browser-sidebar">
            {/* Sidebar toolbar */}

            <div className="sidebar-toolbar">
              <button onClick={() => navigate("home")} aria-label="Home">
                ⌂
              </button>

              <button
                onClick={() => navigate("projects")}
                aria-label="Projects"
              >
                ▤
              </button>

              <button
                onClick={() => setSidebar(false)}
                aria-label="Hide sidebar"
              >
                «
              </button>

              <div className="address-bar">
                naivy://
                {about
                  ? "about"
                  : normalizedQuery || showAll
                    ? "projects"
                    : "home"}
              </div>
            </div>

            {/* Saved navigation */}

            <details open>
              <summary>Saved</summary>

              <button onClick={() => navigate("about")}>📝 About me</button>

              <button onClick={() => navigate("projects")}>
                📂 All projects
              </button>

              <a
                href="https://github.com/naivydominguez"
                target="_blank"
                rel="noopener noreferrer"
              >
                🌐 GitHub
              </a>
            </details>

            {/* Bookmarks */}

            <details open>
              <summary>Bookmarks</summary>

              {projects
                .filter((project) => saved.includes(project.id))
                .map((project) => (
                  <button
                    key={project.id}
                    onClick={() => handleSearch(project.title)}
                  >
                    ⭐ {project.title}
                  </button>
                ))}

              {saved.length === 0 && <p>No saved projects yet.</p>}
            </details>

            {/* Project categories */}

            <details>
              <summary>Browse by topic</summary>

              {[...new Set(projects.map((project) => project.category))].map(
                (category) => (
                  <button key={category} onClick={() => handleSearch(category)}>
                    📁 {category}
                  </button>
                ),
              )}
            </details>
          </aside>
        )}

        {/* Main browser page */}

        <main className="browser-page">
          {/* Navigation bar */}

          <nav className="browser-nav">
            <button
              className="sidebar-toggle"
              aria-expanded={sidebar}
              onClick={() => setSidebar(!sidebar)}
            >
              ▥ Saved
            </button>

            <button onClick={() => navigate("home")}>Home</button>

            <button onClick={() => navigate("about")}>About</button>

            <button onClick={() => navigate("projects")}>Projects</button>

            <a
              href="https://github.com/naivydominguez"
              target="_blank"
              rel="noopener noreferrer"
            >
              GitHub
            </a>
          </nav>

          <div className="browser-content">
            {/* Search engine logo */}

            <h1 className="naivy-logo" aria-label="Naivy!">
              <span>N</span>
              <span>a</span>
              <span>i</span>
              <span>v</span>
              <span>y</span>
              <span>!</span>
            </h1>

            {/* About me */}

            {about ? (
              <div className="about-section">
                <h2>Naivy Dominguez</h2>

                <p>
                  I'm studying Computer Science at UIUC, with interests in
                  software engineering, backend development, robotics and
                  autonomous systems.
                </p>

                <p>
                  I created this little corner of the internet to bring back the
                  technological optimism of the early 2000s.
                </p>

                <button
                  className="glass-button"
                  onClick={() => navigate("projects")}
                >
                  Explore my projects
                </button>
              </div>
            ) : (
              <>
                {/* Search form */}

                <form
                  className="search-form"
                  role="search"
                  onSubmit={(event) => {
                    event.preventDefault();
                    setShowAll(true);
                  }}
                >
                  <input
                    type="search"
                    placeholder="Search my portfolio..."
                    aria-label="Search portfolio"
                    value={searchQuery}
                    onChange={(event) => handleSearch(event.target.value)}
                  />

                  <div className="search-buttons">
                    <button type="submit" className="glass-button">
                      Naivy Search
                    </button>

                    <button
                      type="button"
                      className="glass-button"
                      onClick={handleLucky}
                    >
                      I'm Feeling Lucky
                    </button>
                  </div>
                </form>

                {/* Search history */}

                {!normalizedQuery && !showAll ? (
                  <div className="search-history">
                    {featuredProjects.map((project) => (
                      <button
                        key={project.id}
                        className="history-item"
                        onClick={() => handleSearch(project.title)}
                      >
                        <span className="history-clock" aria-hidden="true" />

                        {project.title}
                      </button>
                    ))}

                    <button
                      className="view-all"
                      onClick={() => setShowAll(true)}
                    >
                      View all {projects.length} projects →
                    </button>
                  </div>
                ) : (
                  <div className="search-results">
                    <button
                      className="back-button"
                      onClick={() => navigate("home")}
                    >
                      ← Featured projects
                    </button>

                    <p role="status" className="result-count">
                      {filteredProjects.length === 0
                        ? "No results found. Try another search."
                        : filteredProjects.length +
                          " matching project" +
                          (filteredProjects.length === 1 ? "" : "s")}
                    </p>

                    {filteredProjects.map((project) => (
                      <div className="search-result" key={project.id}>
                        <ProjectList projects={[project]} />

                        <button
                          className="glass-button"
                          aria-pressed={saved.includes(project.id)}
                          onClick={() => toggleSaved(project.id)}
                        >
                          {saved.includes(project.id) ? "★ Saved" : "☆ Save"}
                        </button>
                      </div>
                    ))}
                  </div>
                )}
              </>
            )}
          </div>
        </main>
      </div>
    </div>
  );
}

export default Browser;
