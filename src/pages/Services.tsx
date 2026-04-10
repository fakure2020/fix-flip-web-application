import React from 'react';
import { services } from '../data/services';
import ServiceCard from '../components/ServiceCard';

const Services: React.FC = () => {
    return (
        <div className="services-container">
            <h1>Our Handyman Services</h1>
            <div className="services-list">
                {services.map((service) => (
                    <ServiceCard key={service.id} service={service} />
                ))}
            </div>
        </div>
    );
};

export default Services;