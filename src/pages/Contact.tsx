import React from 'react';
import ContactForm from '../components/ContactForm';

const Contact: React.FC = () => {
    return (
        <div>
            <h1>Contact Us</h1>
            <p>If you have any questions or need assistance, please fill out the form below:</p>
            <ContactForm />
        </div>
    );
};

export default Contact;