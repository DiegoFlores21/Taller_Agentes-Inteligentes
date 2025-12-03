import { useState, useEffect } from 'react';
import { Appointment } from '../types';

const useAppointments = () => {
    const [appointments, setAppointments] = useState<Appointment[]>([]);
    const [loading, setLoading] = useState<boolean>(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        const fetchAppointments = async () => {
            try {
                const response = await fetch('/api/appointments');
                if (!response.ok) {
                    throw new Error('Failed to fetch appointments');
                }
                const data = await response.json();
                setAppointments(data);
            } catch (err) {
                setError(err.message);
            } finally {
                setLoading(false);
            }
        };

        fetchAppointments();
    }, []);

    const addAppointment = async (appointment: Appointment) => {
        try {
            const response = await fetch('/api/appointments', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(appointment),
            });
            if (!response.ok) {
                throw new Error('Failed to add appointment');
            }
            const newAppointment = await response.json();
            setAppointments((prev) => [...prev, newAppointment]);
        } catch (err) {
            setError(err.message);
        }
    };

    const deleteAppointment = async (id: string) => {
        try {
            const response = await fetch(`/api/appointments/${id}`, {
                method: 'DELETE',
            });
            if (!response.ok) {
                throw new Error('Failed to delete appointment');
            }
            setAppointments((prev) => prev.filter((appt) => appt.id !== id));
        } catch (err) {
            setError(err.message);
        }
    };

    return { appointments, loading, error, addAppointment, deleteAppointment };
};

export default useAppointments;