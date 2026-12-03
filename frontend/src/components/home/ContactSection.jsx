import { useState } from 'react';
import { contactsApi } from '../../api/services';
import MaterialIcon from '../common/MaterialIcon';

const WHATSAPP_URL =
  'https://wa.me/919876543210?text=' +
  encodeURIComponent(
    'Hello Divine Financial Services, I would like to inquire about loan or recovery services.'
  );

const INITIAL_CONTACT = {
  name: '',
  info: '',
  subject: '',
  message: '',
};

export default function ContactSection() {
  const [contactData, setContactData] = useState(INITIAL_CONTACT);
  const [status, setStatus] = useState('idle');
  const [statusMessage, setStatusMessage] = useState('');

  const handleChange = (e) => {
    const { name, value } = e.target;
    setContactData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const { name, info, subject, message } = contactData;
    if (!name.trim() || !info.trim() || !subject.trim() || !message.trim()) {
      setStatus('error');
      setStatusMessage('Please complete all required fields before sending your message.');
      return;
    }

    setStatus('submitting');
    setStatusMessage('');

    try {
      const res = await contactsApi.create({
        name: name.trim(),
        contactInfo: info.trim(),
        subject: subject.trim(),
        message: message.trim(),
      });
      setStatus('success');
      setStatusMessage(
        res.message ||
          'Thank you for contacting Divine Financial Services. Our team will respond shortly.'
      );
      setContactData(INITIAL_CONTACT);
    } catch (err) {
      setStatus('error');
      setStatusMessage(err.message || 'Unable to send your message. Please try again.');
    }
  };

  return (
    <section
      id="contact"
      className="py-section-md lg:py-section-lg bg-light-surface-container-lowest border-t border-light-outline-variant"
    >
      <div className="max-w-7xl mx-auto px-gutter-md sm:px-gutter-lg lg:px-gutter-xl">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl">
          <div className="lg:col-span-5 flex flex-col gap-gutter-lg">
            <div className="flex flex-col gap-gutter-sm">
              <span className="font-label text-label-md text-royal-blue uppercase tracking-wider">
                Get In Touch
              </span>
              <h2 className="font-headline text-headline-xl-mobile lg:text-headline-xl text-navy text-balance">
                Contact Divine Financial Services
              </h2>
              <p className="font-body text-body-md text-light-on-surface-variant">
                Reach our advisory desk by phone, WhatsApp, email, or visit our office for an
                in-person consultation.
              </p>
            </div>

            <div className="flex flex-col gap-gutter-md p-gutter-lg rounded-md bg-light-surface-container-low border border-light-outline-variant">
              <div className="flex items-start gap-gutter-md">
                <div className="w-10 h-10 rounded bg-navy text-gold flex items-center justify-center shrink-0">
                  <MaterialIcon name="apartment" className="text-[20px]" />
                </div>
                <div>
                  <p className="font-label text-label-sm text-light-on-surface-variant uppercase">
                    Company Name
                  </p>
                  <p className="font-headline text-title-md text-navy">
                    Divine Financial Services
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-gutter-md">
                <div className="w-10 h-10 rounded bg-navy text-gold flex items-center justify-center shrink-0">
                  <MaterialIcon name="call" className="text-[20px]" />
                </div>
                <div>
                  <p className="font-label text-label-sm text-light-on-surface-variant uppercase">
                    Contact Number
                  </p>
                  <a
                    href="tel:+919876543210"
                    className="font-mono text-mono-md text-royal-blue hover:underline tabular-nums"
                  >
                    +91 98765 43210
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-gutter-md">
                <div className="w-10 h-10 rounded bg-navy text-gold flex items-center justify-center shrink-0">
                  <MaterialIcon name="mail" className="text-[20px]" />
                </div>
                <div>
                  <p className="font-label text-label-sm text-light-on-surface-variant uppercase">
                    Official Email
                  </p>
                  <a
                    href="mailto:advisory@divinefinancialservices.in"
                    className="font-body text-body-md text-royal-blue hover:underline break-all"
                  >
                    advisory@divinefinancialservices.in
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-gutter-md">
                <div className="w-10 h-10 rounded bg-navy text-gold flex items-center justify-center shrink-0">
                  <MaterialIcon name="location_on" className="text-[20px]" />
                </div>
                <div>
                  <p className="font-label text-label-sm text-light-on-surface-variant uppercase">
                    Office Address
                  </p>
                  <p className="font-body text-body-md text-light-on-surface-variant">
                    Suite 402, Corporate Financial Tower, MG Road, Business District
                  </p>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
              <a
                id="whatsapp-inquiry-btn"
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-gutter-sm px-gutter-md py-3 rounded bg-success text-on-success font-headline text-label-lg shadow-sm hover:brightness-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-navy transition-colors duration-state-change"
              >
                <MaterialIcon name="chat" className="text-[20px]" />
                <span>WhatsApp Inquiry</span>
              </a>

              <a
                id="call-now-btn"
                href="tel:+919876543210"
                className="inline-flex items-center justify-center gap-gutter-sm px-gutter-md py-3 rounded bg-gold text-on-gold-soft font-headline text-label-lg shadow-sm hover:brightness-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-navy transition-colors duration-state-change"
              >
                <MaterialIcon name="call" className="text-[20px]" />
                <span>Call Now</span>
              </a>
            </div>

            <div className="rounded-md border border-light-outline-variant bg-light-surface-container p-gutter-md flex items-center justify-between gap-gutter-md">
              <div className="flex items-center gap-gutter-sm">
                <div className="w-10 h-10 rounded bg-light-secondary-container text-light-on-secondary-container flex items-center justify-center shrink-0">
                  <MaterialIcon name="map" className="text-[22px]" />
                </div>
                <div>
                  <p className="font-headline text-title-md text-navy">Google Maps Location</p>
                  <p className="font-body text-body-sm text-light-on-surface-variant">
                    Interactive map embed placeholder — Business District
                  </p>
                </div>
              </div>
              <a
                href="https://maps.google.com/?q=MG+Road+Business+District"
                target="_blank"
                rel="noopener noreferrer"
                className="font-headline text-label-md text-royal-blue hover:underline shrink-0"
              >
                Open Map
              </a>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="p-gutter-lg sm:p-gutter-xl rounded-lg bg-light-surface-container-low border border-light-outline-variant shadow-sm h-full flex flex-col justify-center">
              <h3 className="font-headline text-headline-md text-navy mb-gutter-xs">
                Send Us a Direct Message
              </h3>
              <p className="font-body text-body-sm text-light-on-surface-variant mb-gutter-lg">
                Have a general question or institutional partnership inquiry? Write to us below.
              </p>

              <form id="contact-form" noValidate onSubmit={handleSubmit} className="flex flex-col gap-gutter-md">
                {status === 'success' && (
                  <div
                    id="contact-form-success"
                    role="status"
                    aria-live="polite"
                    className="p-gutter-md rounded bg-success-container text-on-success-container border border-success/30 flex items-center gap-gutter-sm"
                  >
                    <MaterialIcon name="check_circle" filled className="text-success text-[20px]" />
                    <span className="font-body text-body-sm">{statusMessage}</span>
                  </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
                  <label className="flex flex-col gap-gutter-xs">
                    <span className="font-label text-label-md text-navy">Your Name *</span>
                    <input
                      id="contact-name"
                      name="name"
                      type="text"
                      required
                      value={contactData.name}
                      onChange={handleChange}
                      placeholder="Full name"
                      className="w-full px-3.5 py-2.5 rounded border border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface font-body text-body-md focus:border-royal-blue focus:ring-2 focus:ring-light-secondary-container focus:outline-none"
                    />
                  </label>

                  <label className="flex flex-col gap-gutter-xs">
                    <span className="font-label text-label-md text-navy">Phone or Email *</span>
                    <input
                      id="contact-info"
                      name="info"
                      type="text"
                      required
                      value={contactData.info}
                      onChange={handleChange}
                      placeholder="Phone number or email"
                      className="w-full px-3.5 py-2.5 rounded border border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface font-body text-body-md focus:border-royal-blue focus:ring-2 focus:ring-light-secondary-container focus:outline-none"
                    />
                  </label>
                </div>

                <label className="flex flex-col gap-gutter-xs">
                  <span className="font-label text-label-md text-navy">Subject *</span>
                  <input
                    id="contact-subject"
                    name="subject"
                    type="text"
                    required
                    value={contactData.subject}
                    onChange={handleChange}
                    placeholder="How can we assist you?"
                    className="w-full px-3.5 py-2.5 rounded border border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface font-body text-body-md focus:border-royal-blue focus:ring-2 focus:ring-light-secondary-container focus:outline-none"
                  />
                </label>

                <label className="flex flex-col gap-gutter-xs">
                  <span className="font-label text-label-md text-navy">Message *</span>
                  <textarea
                    id="contact-message"
                    name="message"
                    rows="4"
                    required
                    value={contactData.message}
                    onChange={handleChange}
                    placeholder="Write your message here..."
                    className="w-full px-3.5 py-2.5 rounded border border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface font-body text-body-md focus:border-royal-blue focus:ring-2 focus:ring-light-secondary-container focus:outline-none"
                  />
                </label>

                {status === 'error' && (
                  <div id="contact-form-error" role="alert" className="font-body text-body-sm text-light-error">
                    {statusMessage}
                  </div>
                )}

                <div className="pt-gutter-xs">
                  <button
                    type="submit"
                    disabled={status === 'submitting'}
                    className="inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-3 rounded bg-navy text-light-on-primary font-headline text-label-lg hover:bg-royal-blue disabled:opacity-60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold transition-colors duration-state-change"
                  >
                    <span>{status === 'submitting' ? 'Sending...' : 'Send Message'}</span>
                    <MaterialIcon name="send" className="text-[18px]" />
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
