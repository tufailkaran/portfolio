import { motion } from 'framer-motion';
import { contactInfo } from '../../data/content';
import './Contact.css';

const channels = [
  {
    icon: '✉',
    label: 'Email',
    value: contactInfo.email,
    href: `mailto:${contactInfo.email}`
  },
  {
    icon: '☎',
    label: 'Phone / WhatsApp',
    value: contactInfo.phone,
    href: `tel:${contactInfo.phone.replace(/\s/g, '')}`
  },
  {
    icon: 'in',
    label: 'LinkedIn',
    value: 'in/tufailkaran',
    href: contactInfo.linkedin,
    external: true
  }
];

const Contact = () => (
  <section className="contact-section" id="contact">
    <div className="container">
      <span className="section-subtitle">Contact</span>
      <h2 className="section-title">Let&apos;s Build Something</h2>

      <motion.div
        initial={{ opacity: 0, y: 34 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
        className="contact-cta glass-card"
      >
        <div className="contact-cta-glow" aria-hidden="true" />

        <h3 className="cta-title">Ready to scale your next project?</h3>
        <p className="cta-text">
          Specialized in Adobe Commerce systems, warehouse automation, and
          high-performance backend architecture. Available for full-time roles,
          contracts, and consulting.
        </p>

        <div className="contact-channels">
          {channels.map((channel, index) => (
            <motion.a
              key={channel.label}
              href={channel.href}
              className="channel-card"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.12 + index * 0.08, duration: 0.45 }}
              whileHover={{ y: -5 }}
              {...(channel.external ? { target: '_blank', rel: 'noreferrer' } : {})}
            >
              <span className="channel-icon" aria-hidden="true">{channel.icon}</span>
              <span className="channel-label">{channel.label}</span>
              <span className="channel-value">{channel.value}</span>
            </motion.a>
          ))}
        </div>

        <div className="contact-actions">
          <motion.a
            href={`mailto:${contactInfo.email}`}
            className="btn-primary"
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.97 }}
          >
            Get In Touch
          </motion.a>
          <motion.a
            href={contactInfo.github}
            target="_blank"
            rel="noreferrer"
            className="btn-secondary"
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.97 }}
          >
            View GitHub
          </motion.a>
        </div>
      </motion.div>
    </div>
  </section>
);

export default Contact;
