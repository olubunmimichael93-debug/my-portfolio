export default function Contact() {
  return (
    <section className="section contact" id="contact">
      <div className="container">
        <p className="eyebrow">Let's Work Together</p>
        <h2>Start a project with Nexora.</h2>
        <div className="contact-card">
          <div>
            <h2>Tell us what you're building.</h2>
            <p className="lead">Whether it's a website, software, SEO, advertising, video or branding — send us a message and we'll get back to you.</p>
            <div className="contact-methods">
              <a href="mailto:hello@sognexora.com"><span className="ci">&#9993;</span> hello@sognexora.com</a>
              <a href="tel:+2347040564333"><span className="ci">&#9742;</span> +234 704 056 4333</a>
              <a href="#top"><span className="ci">&#8962;</span> Ibadan, Nigeria</a>
            </div>
          </div>
          <form action="mailto:hello@sognexora.com" method="post" encType="text/plain">
            <div className="field"><label>Name</label><input type="text" required placeholder="Your name" /></div>
            <div className="field"><label>Email</label><input type="email" required placeholder="you@company.com" /></div>
            <div className="field"><label>Service</label><input type="text" placeholder="e.g. Website Development" /></div>
            <div className="field"><label>Message</label><textarea required placeholder="Tell us about your project..."></textarea></div>
            <button type="submit" className="btn btn-primary">Send Message</button>
          </form>
        </div>
      </div>
    </section>
  );
}
