class CustomFooter extends HTMLElement {
  connectedCallback() {
    this.attachShadow({ mode: "open" });

    this.shadowRoot.innerHTML = `
      <style>
        :host {
          display: block;
          background-color: #1f2937;
          color: #f9fafb;
          padding: 3rem 0;
          font-family: 'Inter', sans-serif;
        }

        .container {
          max-width: 1200px;
          margin: 0 auto;
          padding: 0 1rem;
        }

        .footer-content {
          display: grid;
          gap: 3rem;
        }

        @media (min-width: 768px) {
          .footer-content {
            grid-template-columns: repeat(4, 1fr);
          }
        }

        .footer-logo {
          font-size: 1.5rem;
          font-weight: 700;
          margin-bottom: 1rem;
          display: inline-block;
          text-decoration: none;
        }

        .footer-logo span {
          color: #8b5cf6;
        }

        .footer-description {
          color: #d1d5db;
          margin-bottom: 1.5rem;
          line-height: 1.5;
        }

        .footer-heading {
          font-weight: 600;
          font-size: 1.125rem;
          margin-bottom: 1.5rem;
        }

        .footer-links {
          display: flex;
          flex-direction: column;
          gap: 0.75rem;
        }

        .footer-link {
          color: #d1d5db;
          text-decoration: none;
          transition: color 0.2s;
        }

        .footer-link:hover {
          color: #0ea5e9;
        }

        .social-links {
          display: flex;
          gap: 1rem;
        }

        .social-link {
          width: 2.5rem;
          height: 2.5rem;
          border-radius: 50%;
          background: #374151;
          display: flex;
          align-items: center;
          justify-content: center;
          transition: all 0.2s;
          color: white;
        }

        .social-link svg {
          width: 18px;
          height: 18px;
          fill: currentColor;
        }

        .social-link:hover {
          background: #0ea5e9;
          transform: translateY(-2px);
        }

        .footer-bottom {
          margin-top: 3rem;
          padding-top: 2rem;
          border-top: 1px solid #374151;
          text-align: center;
          color: #9ca3af;
          font-size: 0.875rem;
          letter-spacing: 0.02rem;
        }

        .back-to-top {
          position: fixed;
          bottom: 2rem;
          right: 2rem;
          width: 3rem;
          height: 3rem;
          border-radius: 50%;
          background: #0ea5e9;
          color: white;
          display: flex;
          align-items: center;
          justify-content: center;
          box-shadow: 0 12px 35px rgba(14,165,233,0.45);
          cursor: pointer;
          font-size: 1.5rem;
          font-weight: 600;
          opacity: 0;
          visibility: hidden;
          transition: all 0.3s;
        }

        .back-to-top.visible {
          opacity: 1;
          visibility: visible;
        }

        .back-to-top:hover {
          background: #0284c7;
          transform: translateY(-3px);
        }
      </style>

      <div class="container">
        <div class="footer-content">
          <div>
            <a href="index.html" class="footer-logo">TalkEase <span>Zyra</span></a>
            <p class="footer-description">
              AI-powered website solutions for small businesses and entrepreneurs.
              We help you establish and grow your digital presence.
            </p>

            <div class="social-links">
              <!-- Facebook app logo -->
              <a href="#" class="social-link">
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M22.675 0h-21.35C.597 0 0 .597 0 1.326v21.348C0 23.403.597 24 1.326 24h11.495v-9.294H9.691V11.01h3.13V8.309c0-3.1 1.893-4.788 4.659-4.788 1.325 0 2.463.099 2.795.143v3.24l-1.918.001c-1.504 0-1.796.715-1.796 1.763v2.31h3.587l-.467 3.696h-3.12V24h6.116C23.403 24 24 23.403 24 22.674V1.326C24 .597 23.403 0 22.675 0z"/>
                </svg>
              </a>

              <!-- X (Twitter) app logo -->
              <a href="#" class="social-link">
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M18.244 2H21.5l-7.18 8.205L22.5 22h-6.47l-5.065-6.63L4.86 22H1.5l7.69-8.79L1.5 2h6.6l4.58 6.01L18.244 2z"/>
                </svg>
              </a>

              <!-- Instagram app logo -->
              <a href="#" class="social-link">
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M7.75 2h8.5A5.75 5.75 0 0 1 22 7.75v8.5A5.75 5.75 0 0 1 16.25 22h-8.5A5.75 5.75 0 0 1 2 16.25v-8.5A5.75 5.75 0 0 1 7.75 2zm0 1.5A4.25 4.25 0 0 0 3.5 7.75v8.5A4.25 4.25 0 0 0 7.75 20.5h8.5a4.25 4.25 0 0 0 4.25-4.25v-8.5A4.25 4.25 0 0 0 16.25 3.5h-8.5zM12 7a5 5 0 1 1 0 10 5 5 0 0 1 0-10zm0 1.5a3.5 3.5 0 1 0 0 7 3.5 3.5 0 0 0 0-7zm5.75-.88a1.13 1.13 0 1 1 0 2.26 1.13 1.13 0 0 1 0-2.26z"/>
                </svg>
              </a>

              <!-- LinkedIn app logo -->
              <a href="#" class="social-link">
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M22.23 0H1.77C.79 0 0 .774 0 1.727v20.545C0 23.227.79 24 1.77 24h20.46c.98 0 1.77-.773 1.77-1.728V1.727C24 .774 23.21 0 22.23 0zM7.09 20.452H3.56V9h3.53v11.452zM5.325 7.433c-1.13 0-2.045-.92-2.045-2.053 0-1.133.915-2.053 2.045-2.053 1.13 0 2.045.92 2.045 2.053 0 1.133-.915 2.053-2.045 2.053zM20.452 20.452h-3.53v-5.569c0-1.328-.027-3.037-1.852-3.037-1.852 0-2.135 1.445-2.135 2.94v5.666h-3.53V9h3.39v1.561h.047c.472-.896 1.623-1.84 3.34-1.84 3.57 0 4.23 2.35 4.23 5.407v6.324z"/>
                </svg>
              </a>
            </div>
          </div>

          <div>
            <h3 class="footer-heading">Services</h3>
            <div class="footer-links">
              <a href="index.html#services" class="footer-link">Business Websites</a>
              <a href="index.html#services" class="footer-link">E-Commerce Stores</a>
              <a href="index.html#services" class="footer-link">Website Redesign</a>
              <a href="index.html#services" class="footer-link">SEO Services</a>
              <a href="index.html#services" class="footer-link">Website Maintenance</a>
            </div>
          </div>

          <div>
            <h3 class="footer-heading">Company</h3>
            <div class="footer-links">
              <a href="about.html" class="footer-link">About Us</a>
              <a href="about.html#team" class="footer-link">Our Team</a>
              <a href="index.html#portfolio" class="footer-link">Portfolio</a>
              <a href="index.html#testimonials" class="footer-link">Testimonials</a>
              <a href="careers.html" class="footer-link">Careers</a>
            </div>
          </div>

          <div>
            <h3 class="footer-heading">Contact</h3>
            <div class="footer-links">
              <a href="mailto:hello@talkeasezyra.com" class="footer-link">hello@talkeasezyra.com</a>
              <a href="tel:+919876543210" class="footer-link">+91 98765 43210</a>
              <a href="#" class="footer-link">123 Business Park, Mumbai</a>
              <a href="chat.html" class="footer-link">Chat with Zyra</a>
            </div>
          </div>
        </div>

        <div class="footer-bottom">
          &copy; ${new Date().getFullYear()} TalkEase Zyra. All rights reserved.
        </div>
      </div>

      <!-- Keyboard-style arrow -->
      <button id="backToTop" class="back-to-top">↑</button>
    `;

    const btn = this.shadowRoot.getElementById("backToTop");

    window.addEventListener("scroll", () => {
      btn.classList.toggle("visible", window.scrollY > 300);
    });

    btn.onclick = () =>
      window.scrollTo({ top: 0, behavior: "smooth" });
  }
}

customElements.define("custom-footer", CustomFooter);
