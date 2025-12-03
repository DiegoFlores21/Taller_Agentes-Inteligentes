import React from 'react';
import { Appointment } from '../types';
import './AppointmentList.css';

interface AppointmentListProps {
  appointments: Appointment[];
  onDelete: (id: string) => void;
}

const AppointmentList: React.FC<AppointmentListProps> = ({ appointments, onDelete }) => {
  return (
    <div className="appointment-list">
      <h2>Appointments</h2>
      {appointments.length === 0 ? (
        <p>No appointments scheduled.</p>
      ) : (
        <ul>
          {appointments.map((appointment) => (
            <li key={appointment.id}>
              <div>
                <strong>{appointment.title}</strong>
                <p>{appointment.date}</p>
                <button onClick={() => onDelete(appointment.id)}>Delete</button>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default AppointmentList;