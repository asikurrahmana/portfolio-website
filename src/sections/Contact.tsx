import React, { useState } from 'react';
import { motion } from 'framer-motion';

const API_ENDPOINT = '/api/contact';

interface ContactProps {
    theme: 'light' | 'dark';
    hideExtras?: boolean;
    variant?: 'classic' | 'step';
}

type Status = 'idle' | 'sending' | 'success' | 'error';

const Contact: React.FC<ContactProps> = () => {
    const [status, setStatus] = useState<Status>('idle');
    const [formData, setFormData] = useState({ name: '', email: '', phone: '', message: '' });

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!formData.name || !formData.email || !formData.message) return;
        setStatus('sending');

        const payload = {
            name: formData.name,
            email: formData.email,
            phone: formData.phone,
            message: formData.message,
            sent_time: new Date().toLocaleString('en-US', { timeZone: 'Asia/Dhaka', hour12: true }),
        };

        try {
            const response = await fetch(API_ENDPOINT, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(payload),
            });

            if (!response.ok) throw new Error('Submission failed');

            setStatus('success');
            setFormData({ name: '', email: '', phone: '', message: '' });
            setTimeout(() => setStatus('idle'), 5000);
        } catch (err) {
            console.error('Submission error:', err);
            setStatus('error');
            setTimeout(() => setStatus('idle'), 4000);
        }
    };

    const buttonLabels: Record<Status, string> = {
        idle: 'Request Free SEO Audit ↗',
        sending: 'Sending...',
        success: 'Message Sent ✓',
        error: 'Something went wrong — Try Again',
    };

    const fieldStyle: React.CSSProperties = {
        width: '100%',
        padding: '0.9rem 1rem',
        backgroundColor: 'rgba(var(--text-color-rgb), 0.03)',
        border: '1px solid var(--border-color)',
        color: 'var(--text-color)',
        fontSize: '0.95rem',
        outline: 'none',
        boxSizing: 'border-box',
        fontFamily: 'inherit',
    };

    return (
        <section
            id="contact"
            style={{
                backgroundColor: 'var(--bg-color)',
                color: 'var(--text-color)',
                position: 'relative',
                zIndex: 2,
                padding: 'clamp(4rem, 8vw, 7rem) 0',
                borderTop: '1px solid var(--border-color)',
            }}
        >
            <div className="container">
                <div
                    style={{
                        display: 'grid',
                        gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 340px), 1fr))',
                        gap: 'clamp(2.5rem, 5vw, 5rem)',
                        alignItems: 'start',
                    }}
                >
                    {/* Left Column: Clear CTA + Phone & Email */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                        style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}
                    >
                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                            <div style={{ width: '28px', height: '1px', backgroundColor: 'var(--accent-color)' }} />
                            <span
                                style={{
                                    fontSize: '10px',
                                    fontWeight: 800,
                                    letterSpacing: '0.3em',
                                    opacity: 0.7,
                                    textTransform: 'uppercase',
                                }}
                            >
                                GET IN TOUCH
                            </span>
                        </div>

                        <h2
                            style={{
                                fontSize: 'clamp(2rem, 4.5vw, 3.6rem)',
                                fontWeight: 800,
                                lineHeight: 1.02,
                                letterSpacing: '-0.03em',
                                margin: 0,
                            }}
                        >
                            Ready to Help Your{' '}
                            <span style={{ color: 'var(--accent-color)' }}>Business Grow.</span>
                        </h2>

                        <p
                            style={{
                                fontSize: '1rem',
                                lineHeight: 1.7,
                                fontWeight: 300,
                                opacity: 0.82,
                                maxWidth: '480px',
                                margin: 0,
                            }}
                        >
                            Whether you want to rank your website on Page 1 of Google, optimize your Google Business
                            Profile, or fix Local Citations and Technical SEO—send a quick message for a free audit
                            and practical growth plan.
                        </p>

                        {/* Direct Contact Details (Phone & Email) */}
                        <div
                            style={{
                                display: 'flex',
                                flexDirection: 'column',
                                gap: '1rem',
                                paddingTop: '1.25rem',
                                borderTop: '1px solid var(--border-color)',
                            }}
                        >
                            <div>
                                <div
                                    style={{
                                        fontSize: '10px',
                                        fontWeight: 800,
                                        letterSpacing: '0.2em',
                                        opacity: 0.55,
                                        textTransform: 'uppercase',
                                        marginBottom: '0.25rem',
                                    }}
                                >
                                    Phone
                                </div>
                                <a
                                    href="tel:01604567736"
                                    style={{
                                        fontSize: '1.1rem',
                                        fontWeight: 700,
                                        color: 'var(--accent-color)',
                                        textDecoration: 'none',
                                    }}
                                >
                                    01604567736
                                </a>
                            </div>

                            <div>
                                <div
                                    style={{
                                        fontSize: '10px',
                                        fontWeight: 800,
                                        letterSpacing: '0.2em',
                                        opacity: 0.55,
                                        textTransform: 'uppercase',
                                        marginBottom: '0.25rem',
                                    }}
                                >
                                    Email
                                </div>
                                <a
                                    href="mailto:asikurrahmana608@gmail.com"
                                    style={{
                                        fontSize: '1.1rem',
                                        fontWeight: 700,
                                        color: 'var(--text-color)',
                                        textDecoration: 'none',
                                        borderBottom: '1px solid var(--border-color)',
                                        paddingBottom: '2px',
                                    }}
                                >
                                    asikurrahmana608@gmail.com
                                </a>
                            </div>
                        </div>
                    </motion.div>

                    {/* Right Column: Clean Single-View Form */}
                    <motion.form
                        onSubmit={handleSubmit}
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
                        style={{
                            border: '1px solid var(--border-color)',
                            backgroundColor: 'rgba(var(--text-color-rgb), 0.02)',
                            padding: 'clamp(1.75rem, 3.5vw, 2.5rem)',
                            display: 'flex',
                            flexDirection: 'column',
                            gap: '1.25rem',
                        }}
                    >
                        <div>
                            <label
                                htmlFor="contact-name"
                                style={{
                                    display: 'block',
                                    fontSize: '11px',
                                    fontWeight: 700,
                                    letterSpacing: '0.12em',
                                    textTransform: 'uppercase',
                                    opacity: 0.75,
                                    marginBottom: '0.5rem',
                                }}
                            >
                                Your Name
                            </label>
                            <input
                                id="contact-name"
                                name="name"
                                type="text"
                                required
                                placeholder="e.g. John Smith"
                                value={formData.name}
                                onChange={handleChange}
                                style={fieldStyle}
                            />
                        </div>

                        <div>
                            <label
                                htmlFor="contact-email"
                                style={{
                                    display: 'block',
                                    fontSize: '11px',
                                    fontWeight: 700,
                                    letterSpacing: '0.12em',
                                    textTransform: 'uppercase',
                                    opacity: 0.75,
                                    marginBottom: '0.5rem',
                                }}
                            >
                                Email Address
                            </label>
                            <input
                                id="contact-email"
                                name="email"
                                type="email"
                                required
                                placeholder="you@yourbusiness.com"
                                value={formData.email}
                                onChange={handleChange}
                                style={fieldStyle}
                            />
                        </div>

                        <div>
                            <label
                                htmlFor="contact-phone"
                                style={{
                                    display: 'block',
                                    fontSize: '11px',
                                    fontWeight: 700,
                                    letterSpacing: '0.12em',
                                    textTransform: 'uppercase',
                                    opacity: 0.75,
                                    marginBottom: '0.5rem',
                                }}
                            >
                                Phone Number
                            </label>
                            <input
                                id="contact-phone"
                                name="phone"
                                type="tel"
                                placeholder="+1 (555) 123-4567"
                                value={formData.phone}
                                onChange={handleChange}
                                style={fieldStyle}
                            />
                        </div>

                        <div>
                            <label
                                htmlFor="contact-message"
                                style={{
                                    display: 'block',
                                    fontSize: '11px',
                                    fontWeight: 700,
                                    letterSpacing: '0.12em',
                                    textTransform: 'uppercase',
                                    opacity: 0.75,
                                    marginBottom: '0.5rem',
                                }}
                            >
                                Website URL &amp; How I Can Help
                            </label>
                            <textarea
                                id="contact-message"
                                name="message"
                                rows={4}
                                required
                                placeholder="Share your website URL, business name, and what you want to rank for..."
                                value={formData.message}
                                onChange={handleChange}
                                style={{ ...fieldStyle, resize: 'vertical' }}
                            />
                        </div>

                        <button
                            type="submit"
                            disabled={status === 'sending'}
                            style={{
                                marginTop: '0.25rem',
                                padding: '1rem 1.75rem',
                                backgroundColor:
                                    status === 'success'
                                        ? '#00c853'
                                        : status === 'error'
                                        ? '#d32f2f'
                                        : 'var(--accent-color)',
                                color: '#ffffff',
                                border: 'none',
                                fontSize: '12px',
                                fontWeight: 800,
                                letterSpacing: '0.14em',
                                textTransform: 'uppercase',
                                cursor: status === 'sending' ? 'wait' : 'pointer',
                                alignSelf: 'flex-start',
                            }}
                        >
                            {buttonLabels[status]}
                        </button>
                    </motion.form>
                </div>
            </div>
        </section>
    );
};

export default Contact;
