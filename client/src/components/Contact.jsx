import React, { useState } from 'react';
import contactImg from '../assets/contact-img.png';
import './Contact.css';
import AnimatedSection from './AnimatedSection';

const Contact = () => {
    const [formData, setFormData] = useState({ name: '', email: '', message: '' });
    const [status, setStatus] = useState('');

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setStatus('Sending...');
        try {
            const response = await fetch('http://localhost:5000/contact', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(formData),
            });
            if (response.ok) {
                setStatus('Message Sent! I will get back to you soon.');
                setFormData({ name: '', email: '', message: '' });
            } else {
                setStatus('Something went wrong. Please try again.');
            }
        } catch (error) {
            console.error('Error:', error);
            setStatus('Failed to send message.');
        }
    };

    return (
        <section id="contact-form" className="contact container">
            <AnimatedSection animation="fade-right" className="contact-start">
                <span className="section-tag">• Contact</span>
                <h2 className="section-title">Let's Work <br /> Together</h2>
                <p className="contact-desc">Have a project in mind? Fill out the form or send me an email directly.</p>
            </AnimatedSection>

            <AnimatedSection animation="fade-up" delay="delay-200" className="contact-form-wrapper">
                <form onSubmit={handleSubmit} className="contact-form">
                    <div className="form-group">
                        <label htmlFor="name">Name</label>
                        <input type="text" id="name" name="name" placeholder="Your Name" value={formData.name} onChange={handleChange} required />
                    </div>
                    <div className="form-group">
                        <label htmlFor="email">Email</label>
                        <input type="email" id="email" name="email" placeholder="Your Email" value={formData.email} onChange={handleChange} required />
                    </div>
                    <div className="form-group">
                        <label htmlFor="message">Message</label>
                        <textarea id="message" name="message" rows="5" placeholder="Tell me about your project..." value={formData.message} onChange={handleChange} required></textarea>
                    </div>
                    <button type="submit" className="submit-btn">Send Message ↗</button>
                    {status && <p className="status-msg">{status}</p>}
                </form>
            </AnimatedSection>

            <AnimatedSection animation="fade-left" delay="delay-300" className="contact-image">
                <img src={contactImg} alt="Contact Design" />
            </AnimatedSection>
        </section>
    );
};

export default Contact;
