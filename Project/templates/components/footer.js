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
          opacity: 0;
          visibility: hidden;
          transition: all 0.3s;
        }

        .back-to-top svg {
          width: 18px;
          height: 18px;
          fill: currentColor;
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
              <!-- Facebook -->
              <a href="#" class="social-link">
                <svg viewBox="0 0 24 24">
                  <path d="M22 12a10 10 0 1 0-11.6 9.9v-7H7.1v-2.9h3.3V9.4c0-3.3 2-5.1 5-5.1 1.4 0 2.8.2 2.8.2v3h-1.6c-1.6 0-2.1 1-2.1 2v2.4h3.6l-.6 2.9h-3v7A10 10 0 0 0 22 12z"/>
                </svg>
              </a>

              <!-- Twitter / X -->
              <a href="#" class="social-link">
                <svg viewBox="0 0 24 24">
                  <path d="M18.2 2H21l-6.4 7.3L22 22h-6.6l-5.1-6.7L4.7 22H2l6.9-7.9L2 2h6.7l4.6 6.1L18.2 2z"/>
                </svg>
              </a>

              <!-- Instagram -->
              <a href="#" class="social-link">
                <svg viewBox="0 0 24 24">
                  <path d="M7 2h10a5 5 0 0 1 5 5v10a5 5 0 0 1-5 5H7a5 5 0 0 1-5-5V7a5 5 0 0 1 5-5zm5 5.8A4.2 4.2 0 1 0 16.2 12 4.2 4.2 0 0 0 12 7.8z"/>
                </svg>
              </a>

              <!-- LinkedIn -->
              <a href="#" class="social-link">
                <svg viewBox="0 0 24 24">
                  <path d="M4.98 3.5A2.48 2.48 0 1 0 5 8.46 2.48 2.48 0 0 0 4.98 3.5zM3 9h4v12H3zM9 9h3.8v1.6h.1c.5-.9 1.8-1.8 3.7-1.8 4 0 4.7 2.6 4.7 6V21h-4v-5.3c0-1.3 0-3-1.9-3s-2.2 1.4-2.2 2.9V21H9z"/>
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

      <button id="backToTop" class="back-to-top">
        <svg viewBox="0 0 24 24">
          <path d="M12 5l7 7h-4v7h-6v-7H5z"/>
        </svg>
      </button>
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