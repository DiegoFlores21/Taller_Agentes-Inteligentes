import React from 'react';
import { Link } from 'react-router-dom';
import AppointmentList from '../components/AppointmentList';

const Dashboard: React.FC = () => {
    return (
        <div>
            <h1>Appointment Management Dashboard</h1>
            <Link to="/calendar">Go to Calendar</Link>
            <h2>Upcoming Appointments</h2>
            <AppointmentList />
        </div>
    );
};

export default Dashboard;