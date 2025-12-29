class CustomNavbar extends HTMLElement {
  connectedCallback() {
    this.attachShadow({ mode: "open" });
    this.shadowRoot.innerHTML = `
      <style>
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap');

        :host {
          display: block;
          width: 100%;
          position: fixed;
          top: 0;
          left: 0;
          z-index: 50;
          background-color: white;
          box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
          font-family: 'Inter', sans-serif;
        }

        .container {
          max-width: 1200px;
          margin: 0 auto;
          padding: 0 1rem;
        }

        .nav-container {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: 1rem 0;
        }

        .logo {
          display: flex;
          align-items: center;
          font-size: 1.5rem;
          font-weight: 700;
          color: #0ea5e9;
          text-decoration: none;
        }

        .logo span {
          color: #8b5cf6;
        }

        .nav-links {
          display: flex;
          gap: 2rem;
        }

        .nav-link {
          font-weight: 500;
          color: #4b5563;
          text-decoration: none;
          transition: color 0.2s;
        }

        .nav-link:hover {
          color: #0ea5e9;
        }

        .nav-link.active {
          color: #0ea5e9;
          font-weight: 600;
        }

        .cta-button {
          background: linear-gradient(90deg, #0ea5e9, #8b5cf6);
          color: white;
          padding: 0.5rem 1.5rem;
          border-radius: 0.375rem;
          font-weight: 500;
          transition: all 0.2s;
        }

        .cta-button:hover {
          transform: translateY(-2px);
          box-shadow: 0 10px 20px rgba(0, 0, 0, 0.1);
        }

        .mobile-menu-button {
          display: none;
          background: none;
          border: none;
          cursor: pointer;
          font-size: 1.5rem;
          color: #4b5563;
        }

        .mobile-menu {
          display: none;
          flex-direction: column;
          gap: 1rem;
          padding: 1rem;
          background-color: white;
        }

        @media (max-width: 768px) {
          .nav-links,
          .cta-container {
            display: none;
          }

          .mobile-menu-button {
            display: block;
          }

          .mobile-menu.open {
            display: flex;
          }
        }
      </style>

      <!-- Font Awesome (icons only) -->
      <link
        rel="stylesheet"
        href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.1/css/all.min.css"
      />

      <div class="container">
        <div class="nav-container">
          <a href="/" class="logo">
            TalkEase <span>Zyra</span>
          </a>

          <div class="hidden md:flex nav-links">
            <a href="index.html" class="nav-link">Home</a>
            <a href="index.html#services" class="nav-link">Services</a>
            <a href="chat.html" class="nav-link">Zyra AI</a>
            <a href="index.html#portfolio" class="nav-link">Portfolio</a>
            <a href="about.html" class="nav-link">About</a>
          </div>

          <div class="hidden md:block cta-container">
            <a href="chat.html" class="cta-button">Get Started</a>
          </div>

          <button class="mobile-menu-button md:hidden" onclick="toggleMobileMenu()">
            <i class="fa-solid fa-bars"></i>
          </button>
        </div>

        <div id="mobile-menu" class="mobile-menu md:hidden hidden">
          <a href="index.html" class="nav-link">Home</a>
          <a href="services" class="nav-link">Services</a>
          <a href="chat.html" class="nav-link">Zyra AI</a>
          <a href="portfolio" class="nav-link">Portfolio</a>
          <a href="about.html" class="nav-link">About</a>
          <a href="chat.html" class="cta-button w-max">Get Started</a>
        </div>
      </div>
    `;
  }
}

customElements.define("custom-navbar", CustomNavbar);