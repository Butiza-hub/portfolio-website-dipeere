const contentArea = document.getElementById("hero-content");
const navButtons = document.querySelectorAll(".main-nav button");

/* ======================================
   PAGE SECTIONS
====================================== */

const sections = {
  about: `
    <h2>About Me</h2>

    <p>
      I am a junior front-end developer who came to code from business management, logistics and
      operations. Running a business taught me to plan ahead, make decisions with incomplete
      information and keep people informed. I now bring those habits to building web applications.
    </p>

    <p>
      I work with HTML, CSS, JavaScript and React, and I use Git, GitHub and the command line to manage
      my work. I have four live projects, listed under Projects, from a security-system dashboard to a
      React music app that I rebuilt on a different API when Spotify restricted access. My newest,
      Smart Dashboard, keeps its API key on server functions and was tested on a real phone.
    </p>

    <p>
      I am studying full-stack development with Codecademy, including testing with Mocha and Chai.
      My goal is to keep growing as a full-stack developer and to build practical software that is
      easy to use.
    </p>

    <ul class="about-highlights">
      <li>Business management, logistics and operations background</li>
      <li>Four live projects, from plain JavaScript to React</li>
      <li>HTML5, CSS3, JavaScript, React, Git and GitHub</li>
      <li>Learning full-stack development with Codecademy</li>
    </ul>
  `,

  skills: `
    <div class="skills-section">

      <h2>Skills & Technologies</h2>

      <p class="skills-intro">
        Technologies and development tools I use while building and
        developing web projects.
      </p>

      <div class="skills-grid">

        <div class="skill-card">
          <div class="skill-icon">
            <i class="devicon-html5-plain colored"></i>
          </div>
          <h3>HTML5</h3>
          <p>Semantic markup and website structure</p>
        </div>

        <div class="skill-card">
          <div class="skill-icon">
            <i class="devicon-css3-plain colored"></i>
          </div>
          <h3>CSS3</h3>
          <p>Responsive layouts, Flexbox, Grid and animations</p>
        </div>

        <div class="skill-card">
          <div class="skill-icon">
            <i class="devicon-javascript-plain colored"></i>
          </div>
          <h3>JavaScript</h3>
          <p>DOM manipulation, events and interactive features</p>
        </div>

        <div class="skill-card">
          <div class="skill-icon">
            <i class="devicon-git-plain colored"></i>
          </div>
          <h3>Git</h3>
          <p>Version control and development workflow</p>
        </div>

        <div class="skill-card">
          <div class="skill-icon">
            <i class="devicon-github-original"></i>
          </div>
          <h3>GitHub</h3>
          <p>Repository management and project deployment</p>
        </div>

        <div class="skill-card">
          <div class="skill-icon">
            <i class="devicon-bash-plain"></i>
          </div>
          <h3>Command Line</h3>
          <p>File navigation and terminal-based development</p>
        </div>

        <div class="skill-card">
          <div class="skill-icon">
            <i class="devicon-react-original colored"></i>
          </div>
          <h3>React</h3>
          <p>JSX, components and interactive user interfaces</p>
        </div>

        <div class="skill-card">
          <div class="skill-icon">✓</div>
          <h3>Testing</h3>
          <p>Vitest, React Testing Library, Mocha and Chai</p>
        </div>

      </div>

    </div>
  `,

  projects: `
    <div class="projects-showcase">

      <div class="projects-sidebar">

        <div class="projects-heading">
          <h2>Projects</h2>

          <p>
            A selection of practical web development projects demonstrating
            interface design, JavaScript functionality, and problem-solving.
          </p>
        </div>

        <div class="projects-list">

          <button type="button" class="project-link" data-project="nvip">
            <span class="project-number">01</span>

            <span>
              <strong>NVIP</strong>
              <small>Vehicle Identification & Patrol System</small>
            </span>
          </button>

          <button type="button" class="project-link" data-project="ssa">
            <span class="project-number">02</span>

            <span>
              <strong>Project 25 SSA</strong>
              <small>Security System Dashboard</small>
            </span>
          </button>

          <button type="button" class="project-link" data-project="jammming">
            <span class="project-number">03</span>

            <span>
              <strong>Jammming</strong>
              <small>React Music Search & Playlist App</small>
            </span>
          </button>

          <button type="button" class="project-link" data-project="smart-dashboard">
            <span class="project-number">04</span>

            <span>
              <strong>Smart Dashboard</strong>
              <small>React Weather, News & Markets App</small>
            </span>
          </button>

        </div>

      </div>

      <div class="projects-display">

        <div id="project-content" class="project-content-placeholder">

          <div class="project-tech-visual">
            <div class="tech-ring"></div>
            <div class="tech-core">&lt;/&gt;</div>
          </div>

          <h3>Project Showcase</h3>

          <p>
            Select a project to view its description and screenshots.
          </p>

          <div class="project-status">
            SYSTEM READY
          </div>

        </div>

      </div>

    </div>
  `,

  /* ======================================
     MY CV
  ====================================== */

  cv: `
  <div class="cv-showcase">

    <div class="cv-details">

      <span class="project-type">
        CURRICULUM VITAE
      </span>

      <h2>My CV</h2>

      <p>
        View my Junior Front-End Developer CV for an overview of my
        technical skills, development projects, education, certifications,
        and previous professional experience.
      </p>

      <div class="project-tech-stack">
        <span>Front-End Development</span>
        <span>HTML5</span>
        <span>CSS3</span>
        <span>JavaScript</span>
        <span>React</span>
      </div>

      <div class="project-actions">

        <a href="documents/cv.pdf" target="_blank" rel="noopener noreferrer" class="project-action-btn primary-action">VIEW CV</a>

        <a href="documents/cv.pdf" download class="project-action-btn">DOWNLOAD CV</a>

      </div>

    </div>

  </div>
`,

  contacts: `
    <div class="contacts-showcase">

      <div class="contacts-details">

        <div class="contacts-heading">
          <h2>Contacts</h2>

          <p>
            Feel free to connect with me through email, GitHub, or LinkedIn.
          </p>
        </div>

        <div class="contact-list">

          <a class="contact-card" href="mailto:butinyana2017@gmail.com">
            <div class="contact-icon email-contact">
              ✉
            </div>

            <div class="contact-info">
              <span class="contact-label">Email</span>
              <strong>butinyana2017@gmail.com</strong>
            </div>
          </a>

          <a class="contact-card" href="https://github.com/Butiza-hub" target="_blank" rel="noopener noreferrer">
            <div class="contact-icon">
              <i class="devicon-github-original"></i>
            </div>

            <div class="contact-info">
              <span class="contact-label">GitHub</span>
              <strong>github.com/Butiza-hub</strong>
            </div>
          </a>

          <a class="contact-card" href="https://www.linkedin.com/in/daniel-dipeere-958713175/" target="_blank" rel="noopener noreferrer">
            <div class="contact-icon">
              <i class="devicon-linkedin-plain colored"></i>
            </div>

            <div class="contact-info">
              <span class="contact-label">LinkedIn</span>
              <strong>Daniel Dipeere</strong>
            </div>
          </a>

        </div>

      </div>

      <div class="contacts-visual" id="contact-animation">

        <div class="network-display">

          <div class="network-core">
            <span>CONNECT</span>
          </div>

          <div class="network-line line-email"></div>
          <div class="network-line line-github"></div>
          <div class="network-line line-linkedin"></div>

          <div class="network-node email-node">
            <span>✉</span>
            <small>Email</small>
          </div>

          <div class="network-node github-node">
            <i class="devicon-github-original"></i>
            <small>GitHub</small>
          </div>

          <div class="network-node linkedin-node">
            <i class="devicon-linkedin-plain colored"></i>
            <small>LinkedIn</small>
          </div>

          <span class="signal-dot signal-email"></span>
          <span class="signal-dot signal-github"></span>
          <span class="signal-dot signal-linkedin"></span>

        </div>

        <h3>Professional Network</h3>

        <p>
          Connect through email, GitHub, or LinkedIn.
        </p>

        <div class="animation-hint">
          CLICK TO ACTIVATE NETWORK
        </div>

      </div>

    </div>
  `
};

/* ======================================
   PROJECT IMAGE HINT
====================================== */

const addImageHint = () => {
  const oldHint = document.querySelector(".image-hint");

  if (oldHint) {
    oldHint.remove();
  }

  const container = document.querySelector(".project-images");

  if (!container) return;

  const hint = document.createElement("p");

  hint.className = "image-hint";
  hint.textContent =
    "Tip: Click image to enlarge, double-click for full view.";

  container.after(hint);
};

/* ======================================
   PROJECT IMAGE INTERACTION
====================================== */

const setupProjectImages = () => {
  const imgs = document.querySelectorAll(".project-screenshot");

  if (imgs.length === 0) return;

  const lightbox = document.getElementById("image-lightbox");
  const lightboxImg = document.getElementById("lightbox-img");
  const closeBtn = document.querySelector(".lightbox-close");

  imgs.forEach((img) => {
    let timer = null;

    img.addEventListener("click", () => {
      timer = setTimeout(() => {
        imgs.forEach((otherImg) => {
          if (otherImg !== img) {
            otherImg.classList.remove("large");
          }
        });

        img.classList.toggle("large");
      }, 200);
    });

    img.addEventListener("dblclick", () => {
      clearTimeout(timer);

      if (lightbox && lightboxImg) {
        lightbox.style.display = "flex";
        lightboxImg.src = img.src;
      }
    });
  });

  if (closeBtn && lightbox) {
    closeBtn.onclick = () => {
      lightbox.style.display = "none";
    };
  }

  if (lightbox) {
    lightbox.onclick = (e) => {
      if (e.target === lightbox) {
        lightbox.style.display = "none";
      }
    };
  }

  addImageHint();
};

/* ======================================
   PROJECT DISPLAY
====================================== */

const showProject = (projectId) => {
  const projectContent = document.getElementById("project-content");

  if (!projectContent) return;

  let html = "";

  /* NVIP */

  if (projectId === "nvip") {
    html = `
      <div class="project-details project-nvip">

        <span class="project-type">
          FLAGSHIP DEVELOPMENT PROJECT
        </span>

        <h3>NVIP — National Vehicle Identification Program</h3>

        <p>
          A front-end prototype for checking vehicles and supporting patrols.
          You can identify a vehicle, open its record with a QR code and see
          its status. The patrol beacon, vehicle records, tracking and
          enforcement alerts are all simulated.
        </p>

        <div class="project-tech-stack">
          <span>HTML5</span>
          <span>CSS3</span>
          <span>JavaScript</span>
          <span>Responsive UI</span>
          <span>Git</span>
          <span>GitHub</span>
        </div>

        <div class="project-actions">
          <a href="https://butiza-hub.github.io/NVIP-ZA/" target="_blank" rel="noopener noreferrer" class="project-action-btn primary-action">LIVE DEMO</a>
          <a href="https://github.com/Butiza-hub/NVIP-ZA" target="_blank" rel="noopener noreferrer" class="project-action-btn">VIEW CODE</a>
        </div>

        <div class="project-images">

          <img
            src="images/nvip/nvip1.png"
            class="project-screenshot"
            alt="NVIP main project interface"
          >

          <img
            src="images/nvip/nvip2.png"
            class="project-screenshot"
            alt="NVIP Patrol Beacon Monitor"
          >

          <img
            src="images/nvip/nvip3.png"
            class="project-screenshot"
            alt="NVIP QR vehicle identification interface"
          >

        </div>

      </div>
    `;
  }

  /* JAMMMING */

  if (projectId === "jammming") {
    html = `
      <div class="project-details">

        <span class="project-type">
          MUSIC PLAYLIST APPLICATION
        </span>

        <h3>Jammming</h3>

        <p>
          A React application for searching music, building a custom playlist,
          and saving it for later — including audio preview playback and full
          playlist management. Originally built on the Spotify Web API, the
          search feature was independently re-engineered to use the iTunes
          Search API after a Spotify API policy change restricted free-tier
          developer access mid-project.
        </p>

        <div class="project-tech-stack">
          <span>React</span>
          <span>Vite</span>
          <span>iTunes Search API</span>
          <span>Web Audio API</span>
          <span>localStorage</span>
          <span>Vitest</span>
          <span>React Testing Library</span>
          <span>Git</span>
          <span>GitHub</span>
        </div>

        <div class="project-actions">
          <a href="https://butiza-hub.github.io/Jammming/" target="_blank" rel="noopener noreferrer" class="project-action-btn primary-action">LIVE DEMO</a>
          <a href="https://github.com/Butiza-hub/Jammming" target="_blank" rel="noopener noreferrer" class="project-action-btn">VIEW CODE</a>
        </div>

        <div class="project-images">

          <img
            src="images/jammming-music-player/jammming.png"
            class="project-screenshot"
            alt="Jammming project screenshot"
          >

        </div>

      </div>
    `;
  }

  /* PROJECT 25 SSA */

  if (projectId === "ssa") {
    html = `
      <div class="project-details">

        <span class="project-type">
          SECURITY SYSTEM SIMULATION
        </span>

        <h3>Project 25 – Security System Administrator</h3>

        <p>
          A front-end residential security system simulation featuring
          interactive security zones, system states, visual alerts,
          event logging, and responsive dashboard behaviour.
        </p>

        <div class="project-tech-stack">
          <span>HTML5</span>
          <span>CSS3</span>
          <span>JavaScript</span>
          <span>Local Storage</span>
          <span>GitHub Pages</span>
          <span>Mocha</span>
        </div>

        <div class="project-actions">
          <a href="https://butiza-hub.github.io/ssa-root-7.7/" target="_blank" rel="noopener noreferrer" class="project-action-btn primary-action">LIVE DEMO</a>
          <a href="https://github.com/Butiza-hub/ssa-root-7.7" target="_blank" rel="noopener noreferrer" class="project-action-btn">VIEW CODE</a>
        </div>

        <div class="project-images">

          <img
            src="images/ssa/ssa1.png"
            class="project-screenshot"
            alt="SSA project dashboard screenshot"
          >

          <img
            src="images/ssa/ssa2.png"
            class="project-screenshot"
            alt="SSA project security zone screenshot"
          >

          <img
            src="images/ssa/ssa3.png"
            class="project-screenshot"
            alt="SSA project system status screenshot"
          >

        </div>

      </div>
    `;
  }

  /* SMART DASHBOARD */

  if (projectId === "smart-dashboard") {
    html = `
      <div class="project-details">

        <span class="project-type">
          PERSONAL DASHBOARD APPLICATION
        </span>

        <h3>Smart Dashboard</h3>

        <p>
          A React dashboard with a world clock, weather forecast, news,
          market widgets, a daily quote and film lists. News, quotes and
          movies load through small server functions that keep the API key
          private and check what they receive. The layout works on phones
          in portrait and landscape, and was tested on a real device.
        </p>

        <div class="project-tech-stack">
          <span>React</span>
          <span>Vite</span>
          <span>React Router</span>
          <span>Netlify Functions</span>
          <span>Open-Meteo API</span>
          <span>TMDB API</span>
          <span>Vitest</span>
          <span>React Testing Library</span>
          <span>Git</span>
          <span>GitHub</span>
        </div>

        <div class="project-actions">
          <a href="https://smart-dashboard-btz.netlify.app/" target="_blank" rel="noopener noreferrer" class="project-action-btn primary-action">LIVE DEMO</a>
          <a href="https://github.com/Butiza-hub/smart-dashboard" target="_blank" rel="noopener noreferrer" class="project-action-btn">VIEW CODE</a>
        </div>

        <div class="project-images">

          <img
            src="images/smart-dashboard/coast-day.webp"
            class="project-screenshot"
            alt="Smart Dashboard coast scene by day"
          >

          <img
            src="images/smart-dashboard/coast-night.webp"
            class="project-screenshot"
            alt="Smart Dashboard coast scene by night"
          >

          <img
            src="images/smart-dashboard/weather.png"
            class="project-screenshot"
            alt="Smart Dashboard weather page with current conditions and a 7-day forecast"
          >

        </div>

      </div>
    `;
  }

  projectContent.innerHTML = html;

  setupProjectImages();
};

/* ======================================
   CONTACT NETWORK ANIMATION
====================================== */

const setupContactAnimation = () => {
  const contactVisual = document.getElementById("contact-animation");

  if (!contactVisual) return;

  let animationRunning = false;

  contactVisual.addEventListener("click", () => {
    if (animationRunning) return;

    animationRunning = true;

    const hint = contactVisual.querySelector(".animation-hint");

    contactVisual.classList.remove("network-active");

    void contactVisual.offsetWidth;

    contactVisual.classList.add("network-active");

    if (hint) {
      hint.textContent = "ACTIVATING NETWORK...";
    }

    setTimeout(() => {
      if (hint) {
        hint.textContent = "SIGNAL ORBIT ACTIVE";
      }
    }, 800);

    setTimeout(() => {
      if (hint) {
        hint.textContent = "CONNECTING NODES...";
      }
    }, 1750);

    setTimeout(() => {
      if (hint) {
        hint.textContent = "NETWORK CONNECTED";
      }
    }, 2550);

    setTimeout(() => {
      contactVisual.classList.remove("network-active");

      if (hint) {
        hint.textContent = "CLICK TO ACTIVATE NETWORK";
      }

      animationRunning = false;
    }, 3600);
  });
};

/* ======================================
   MAIN NAVIGATION
====================================== */

const renderPage = () => {
  const { section, project } = parseHash(window.location.hash);

  contentArea.innerHTML = sections[section];

  navButtons.forEach((button) => {
    button.classList.toggle("active", button.dataset.section === section);
  });

  if (section === "projects") {
    document.querySelectorAll(".project-link").forEach((link) => {
      link.classList.toggle("active-project", link.dataset.project === project);

      link.addEventListener("click", () => {
        window.location.hash = buildHash("projects", link.dataset.project);
      });
    });

    showProject(project);
  }

  if (section === "contacts") {
    setupContactAnimation();
  }
};

navButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    const section = btn.dataset.section;
    const project = section === "projects" ? "nvip" : null;

    window.location.hash = buildHash(section, project);
  });
});

window.addEventListener("hashchange", renderPage);

renderPage();