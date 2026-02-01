import './App.css'
import Dog from './components/Dog'
import { Canvas } from '@react-three/fiber'

function App() {


  return (
    <>
      <main>
        <div className="images">
          <img id='tomorrowland' src="/tommorowland.png" alt="" />
          <img id='navy-pier' src="/navy-pier.png" alt="" />
          <img id='msi-chicago' src="/msi-chicago.png" alt="" />
          <img id='phone' src="/phone.png" alt="" />
          <img id='kikk' src="/kikk.png" alt="" />
          <img id='kennedy' src="/kennedy.png" alt="" />
          <img id='opera' src="/opera.png" alt="" />
        </div>
        <Canvas
          id='canvas-elem'
          style={{
            height: "100vh",
            width: "100vw",
            position: "fixed",
            top: 0,
            left: 0,
            zIndex: 1,
          }} >
          <Dog />
        </Canvas>
        <header className="page-header page-header-transparent">
          <nav className="header-nav">
            <a href="#features" className="header-link header-link-accent">Features</a>
            <a href="#section-2" className="header-link">FAQ</a>
            <a href="#contact" className="header-link">Contact us</a>
            <div className="header-dropdown">
              <button type="button" className="header-link header-link-pages" aria-expanded="false" aria-haspopup="true">
                Pages
                <svg className="header-chevron" width="12" height="12" viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden><path d="M3 4.5L6 7.5L9 4.5"/></svg>
              </button>
              <ul className="header-dropdown-menu" role="menu">
                <li role="none"><a href="#pricing" className="header-dropdown-item" role="menuitem">Pricing</a></li>
                <li role="none"><a href="#payment" className="header-dropdown-item" role="menuitem">Payment</a></li>
                <li role="none"><a href="#checkout" className="header-dropdown-item" role="menuitem">Checkout</a></li>
                <li role="none"><a href="#help" className="header-dropdown-item" role="menuitem">Help Center</a></li>
              </ul>
            </div>
          </nav>
        </header>
        <section id='section-1' >
          <div className="middle">
            <div className="left">
              <h1>Loan<br />Credit<br />Hub</h1>
            </div>
            <div className="right"></div>
          </div>
          <div className="bottom">
            <div className="left"></div>
            <div className="right">
              <p>
                Empower your finance and credit teams with a secure,<br />
                scalable platform that simplifies risk assessment,<br />
                automates workflows, and improves operational<br />
                performance.
              </p>
            </div>
          </div>

          <div className="first-line"></div>
          <div className="second-line"></div>

        </section>
        <section id='section-2' >
          <div className="titles">
            <div img-title="tomorrowland" className="title title-credit-system">
              <div className="title-content">
                <h2 className="title-heading">What is Credit Management System?</h2>
                <p className="title-body">Our Credit Management System is a comprehensive platform designed to streamline credit application processes, manage customer accounts, track approvals, and handle all aspects of credit management efficiently.</p>
              </div>
            </div>
            <div img-title="navy-pier" className="title title-get-started">
              <div className="title-content">
                <h2 className="title-heading">How do I get started?</h2>
                <p className="title-body">Getting started is easy! Simply sign up for an account, complete your profile, and you can begin submitting credit applications right away. Our intuitive interface guides you through each step.</p>
              </div>
            </div>
            <div img-title="msi-chicago" className="title title-data-secure">
              <div className="title-content">
                <h2 className="title-heading">Is my data secure?</h2>
                <p className="title-body">Absolutely! We use enterprise-grade security measures including encryption, secure data storage, and regular security audits to ensure your data is always protected.</p>
              </div>
            </div>
            <div img-title="phone" className="title title-features-included">
              <div className="title-content">
                <h2 className="title-heading">What features are included?</h2>
                <p className="title-body">Our platform includes credit application management, approval workflows, document management, customer accounts, vehicle tracking, quotation management, and comprehensive reporting tools.</p>
              </div>
            </div>
            <div img-title="kikk" className="title title-customer-support">
              <div className="title-content">
                <h2 className="title-heading">Do you offer customer support?</h2>
                <p className="title-body">Yes, we provide 24/7 customer support through multiple channels including email, live chat, and phone. Our support team is always ready to help you with any questions or issues.</p>
              </div>
            </div>
            <div img-title="kennedy" className="title title-features-included">
              <div className="title-content">
                <h2 className="title-heading">What features are included?</h2>
                <p className="title-body">Our platform includes credit application management, approval workflows, document management, customer accounts, vehicle tracking, quotation management, and comprehensive reporting tools.</p>
              </div>
            </div>
            <div img-title="opera" className="title title-customer-support">
              <div className="title-content">
                <h2 className="title-heading">Do you offer customer support?</h2>
                <p className="title-body">Yes, we provide 24/7 customer support through multiple channels including email, live chat, and phone. Our support team is always ready to help you with any questions or issues.</p>
              </div>
            </div>
          </div>
        </section>
        <section className="get-in-touch-section" aria-labelledby="get-in-touch-heading">
          <div className="get-in-touch-wrap">
            <div className="contact-block contact-form-block contact-form-transparent glass-block">
              <h3 id="get-in-touch-heading" className="contact-block-title">Get in Touch</h3>
              <form className="contact-form" onSubmit={(e) => e.preventDefault()}>
                <label className="contact-label">
                  Name
                  <input type="text" className="contact-input" placeholder="Enter your name" />
                </label>
                <label className="contact-label">
                  Email
                  <input type="email" className="contact-input" placeholder="Enter your email" />
                </label>
                <label className="contact-label">
                  Message
                  <textarea className="contact-textarea" placeholder="Enter your message" rows={4} />
                </label>
                <button type="submit" className="contact-submit glass-btn">
                  Send Message
                </button>
              </form>
            </div>
          </div>
        </section>
        <section id="contact" className="contact-section">
          <div className="contact-block contact-info-block glass-block">
            <h3 className="contact-block-title">Contact Information</h3>
            <div className="contact-info-list">
              <div className="contact-info-item">
                <span className="contact-info-icon" aria-hidden>
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></svg>
                </span>
                <div>
                  <strong className="contact-info-label">Email</strong>
                  <p className="contact-info-value">support@loancredithub.com</p>
                </div>
              </div>
              <div className="contact-info-item">
                <span className="contact-info-icon" aria-hidden>
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg>
                </span>
                <div>
                  <strong className="contact-info-label">Phone</strong>
                  <p className="contact-info-value">+1 (555) 123-4567</p>
                </div>
              </div>
              <div className="contact-info-item">
                <span className="contact-info-icon" aria-hidden>
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>
                </span>
                <div>
                  <strong className="contact-info-label">Address</strong>
                  <p className="contact-info-value">123 Business St, Suite 100<br />City, State 12345</p>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
    </>
  )
}

export default App
