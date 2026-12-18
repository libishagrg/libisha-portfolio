import { useState } from 'react';
import { Briefcase, FolderGit2, Mail, Send } from 'lucide-react';
import Section from './Section';
import { contact } from '../data/portfolio';
import './Contact.css';

const LINKS = [
  { icon: Mail, label: 'Email', value: contact.email, href: `mailto:${contact.email}` },
  { icon: Briefcase, label: 'LinkedIn', value: 'View profile', href: contact.linkedin, external: true },
  { icon: FolderGit2, label: 'GitHub', value: 'View repositories', href: contact.github, external: true },
];

const EMPTY_FORM = { name: '', email: '', subject: '', message: '' };

function validate(values) {
  const errors = {};
  if (!values.name.trim()) errors.name = 'Please enter your name.';
  if (!values.email.trim()) errors.email = 'Please enter your email.';
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email)) errors.email = 'Please enter a valid email address.';
  if (!values.subject.trim()) errors.subject = 'Please enter a subject.';
  if (!values.message.trim()) errors.message = 'Please enter a message.';
  return errors;
}

export default function Contact() {
  const [form, setForm] = useState(EMPTY_FORM);
  const [errors, setErrors] = useState({});
  const [sent, setSent] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: undefined }));
  };

  /*
   * There is no backend, so the form opens the visitor's email app with the
   * message pre-filled. To receive messages directly instead, you can later
   * connect a free service such as Formspree or EmailJS here.
   */
  const handleSubmit = (e) => {
    e.preventDefault();
    const found = validate(form);
    setErrors(found);
    if (Object.keys(found).length > 0) {
      // Move focus to the first invalid field
      document.getElementById(`contact-${Object.keys(found)[0]}`)?.focus();
      return;
    }

    const body = `${form.message}\n\n\u2014 ${form.name} (${form.email})`;
    window.location.href =
      `mailto:${contact.email}?subject=${encodeURIComponent(form.subject)}` +
      `&body=${encodeURIComponent(body)}`;

    setSent(true);
    setForm(EMPTY_FORM);
  };

  const field = (name, label, type = 'text') => (
    <div className="form-field">
      <label htmlFor={`contact-${name}`}>{label}</label>
      {type === 'textarea' ? (
        <textarea
          id={`contact-${name}`}
          name={name}
          rows={5}
          value={form[name]}
          onChange={handleChange}
          aria-invalid={Boolean(errors[name])}
          aria-describedby={errors[name] ? `contact-${name}-error` : undefined}
        />
      ) : (
        <input
          id={`contact-${name}`}
          name={name}
          type={type}
          value={form[name]}
          onChange={handleChange}
          autoComplete={name === 'name' ? 'name' : name === 'email' ? 'email' : 'off'}
          aria-invalid={Boolean(errors[name])}
          aria-describedby={errors[name] ? `contact-${name}-error` : undefined}
        />
      )}
      {errors[name] && (
        <p id={`contact-${name}-error`} className="form-error">
          {errors[name]}
        </p>
      )}
    </div>
  );

  return (
    <Section id="contact" eyebrow="06. Contact" title="Let's Connect" className="section-alt">
      <div className="contact-grid">
        <div className="contact-info">
          <p className="contact-lead">
            I&apos;m currently looking for QA Internship and Junior QA Engineer opportunities.
            Whether you have a role in mind or just want to talk about testing, my inbox is open.
          </p>

          <ul className="contact-links">
            {LINKS.map(({ icon: Icon, label, value, href, external }) => (
              <li key={label}>
                <a
                  href={href}
                  {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                >
                  <span className="contact-icon">
                    <Icon size={18} aria-hidden="true" />
                  </span>
                  <span>
                    <span className="contact-label">{label}</span>
                    <span className="contact-value">{value}</span>
                  </span>
                  {external && <span className="sr-only"> (opens in a new tab)</span>}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <form className="contact-form" onSubmit={handleSubmit} noValidate>
          <div className="form-row">
            {field('name', 'Name')}
            {field('email', 'Email', 'email')}
          </div>
          {field('subject', 'Subject')}
          {field('message', 'Message', 'textarea')}

          <button type="submit" className="btn btn-primary">
            <Send size={18} aria-hidden="true" /> Send Message
          </button>

          <p className="form-status" role="status">
            {sent && 'Thanks! Your email app should open with your message ready to send.'}
          </p>
        </form>
      </div>
    </Section>
  );
}
