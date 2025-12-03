import axios from 'axios';

const API_URL = 'http://localhost:5000/api/appointments';

export const fetchAppointments = async () => {
    const response = await axios.get(API_URL);
    return response.data;
};

export const createAppointment = async (appointmentData) => {
    const response = await axios.post(API_URL, appointmentData);
    return response.data;
};

export const updateAppointment = async (id, appointmentData) => {
    const response = await axios.put(`${API_URL}/${id}`, appointmentData);
    return response.data;
};

export const deleteAppointment = async (id) => {
    await axios.delete(`${API_URL}/${id}`);
};