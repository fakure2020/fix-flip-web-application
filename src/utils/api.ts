import axios from 'axios';

const API_URL = 'https://api.smartfixflip.com'; // Replace with your actual API URL

export const submitContactForm = async (formData) => {
    try {
        const response = await axios.post(`${API_URL}/contact`, formData);
        return response.data;
    } catch (error) {
        throw new Error('Error submitting contact form: ' + error.message);
    }
};

// Add more API functions as needed
