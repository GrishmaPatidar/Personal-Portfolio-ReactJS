import React from 'react';

const Contact = () => (
  <section id="contact-me">
    <h2>Contact Me</h2>
    <p>You can reach me through the following platforms:</p>
    <div className="contact-icons">
      <a href="mailto:grishmapatidar28@gmail.com" aria-label="Email">
        <i className="fas fa-envelope"></i>
      </a>
      <a href="https://www.linkedin.com/in/grishma-patidar-4a6583266" target="_blank" rel="noreferrer" aria-label="LinkedIn">
        <i className="fab fa-linkedin-in"></i>
      </a>
      <a href="https://github.com/GrishmaPatidar/" target="_blank" rel="noreferrer" aria-label="GitHub">
        <i className="fab fa-github"></i>
      </a>
    </div>
  </section>
);

export default Contact;
