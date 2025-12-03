import React from 'react';
import Calendar from '../components/Calendar/Calendar';
import AppointmentList from '../components/AppointmentList';
import AppointmentForm from '../components/AppointmentForm';
import { useAppointments } from '../hooks/useAppointments';

const CalendarPage: React.FC = () => {
    const { appointments, addAppointment, updateAppointment, deleteAppointment } = useAppointments();

    return (
        <div>
            <h1>Appointment Calendar</h1>
            <Calendar 
                appointments={appointments} 
                onAddAppointment={addAppointment} 
                onUpdateAppointment={updateAppointment} 
                onDeleteAppointment={deleteAppointment} 
            />
            <AppointmentList appointments={appointments} />
            <AppointmentForm onSubmit={addAppointment} />
        </div>
    );
};

export default CalendarPage;