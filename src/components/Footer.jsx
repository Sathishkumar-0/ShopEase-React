import "./Footer.css";

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer__container">
        {/* Brand Column */}
        <div className="footer__col footer__col--brand">
          <h2 className="footer__logo">ShopEase</h2>
          <p className="footer__description">
            Your ultimate shopping destination. Experience premium quality products, secure payments, and fast shipping right to your door.
          </p>
          <div className="footer__socials">
            <a href="#facebook" aria-label="Facebook" className="footer__social-link">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/></svg>
            </a>
            <a href="#instagram" aria-label="Instagram" className="footer__social-link">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/></svg>
            </a>
            <a href="#twitter" aria-label="Twitter" className="footer__social-link">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M23 3a10.9 10.9 0 0 1-3.14 1.53 4.48 4.48 0 0 0-7.86 3v1A10.66 10.66 0 0 1 3 4s-4 9 5 13a11.64 11.64 0 0 1-7 2c9 5 20 0 20-11.5a4.5 4.5 0 0 0-.08-.83A7.72 7.72 0 0 0 23 3z"/></svg>
            </a>
            <a href="#linkedin" aria-label="LinkedIn" className="footer__social-link">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/><rect x="2" y="9" width="4" height="12"/><circle cx="4" cy="4" r="2"/></svg>
            </a>
          </div>
        </div>

        {/* Categories Links Column */}
        <div className="footer__col">
          <h4 className="footer__heading">Categories</h4>
          <ul className="footer__links">
            <li><a href="#electronics">Electronics</a></li>
            <li><a href="#mobiles">Mobile Phones</a></li>
            <li><a href="#laptops">Laptops</a></li>
            <li><a href="#accessories">Accessories</a></li>
          </ul>
        </div>

        {/* Customer Service Column */}
        <div className="footer__col">
          <h4 className="footer__heading">Customer Care</h4>
          <ul className="footer__links">
            <li><a href="#help">Help Center</a></li>
            <li><a href="#track">Track Order</a></li>
            <li><a href="#returns">Returns & Refunds</a></li>
            <li><a href="#shipping">Shipping Info</a></li>
          </ul>
        </div>

        {/* Newsletter Column */}
        <div className="footer__col footer__col--newsletter">
          <h4 className="footer__heading">Stay Connected</h4>
          <p className="footer__newsletter-text">
            Subscribe to our newsletter to receive updates on new arrivals, special offers, and discount updates.
          </p>
          <form className="footer__form" onSubmit={(e) => e.preventDefault()}>
            <input
              type="email"
              className="footer__input"
              placeholder="Your email address"
              aria-label="Email Address"
              required
            />
            <button type="submit" className="footer__form-btn">
              Join
            </button>
          </form>
        </div>
      </div>

      {/* Footer Bottom */}
      <div className="footer__bottom">
        <div className="footer__bottom-container">
          <p className="footer__copy">
            &copy; {new Date().getFullYear()} ShopEase. All rights reserved.
          </p>
          <div className="footer__payments">
            <span className="footer__payment-card" title="Visa">💳 Visa</span>
            <span className="footer__payment-card" title="Mastercard">💳 Mastercard</span>
            <span className="footer__payment-card" title="PayPal">💳 PayPal</span>
            <span className="footer__payment-card" title="Apple Pay">💳 Apple Pay</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
