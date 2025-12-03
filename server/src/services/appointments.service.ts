import { Appointment } from '../models/appointment.model';

export class AppointmentService {
    private appointments: Appointment[] = [];

    public createAppointment(appointment: Appointment): Appointment {
        this.appointments.push(appointment);
        return appointment;
    }

    public getAppointments(): Appointment[] {
        return this.appointments;
    }

    public getAppointmentById(id: string): Appointment | undefined {
        return this.appointments.find(appointment => appointment.id === id);
    }

    public updateAppointment(id: string, updatedAppointment: Appointment): Appointment | undefined {
        const index = this.appointments.findIndex(appointment => appointment.id === id);
        if (index !== -1) {
            this.appointments[index] = { ...this.appointments[index], ...updatedAppointment };
            return this.appointments[index];
        }
        return undefined;
    }

    public deleteAppointment(id: string): boolean {
        const index = this.appointments.findIndex(appointment => appointment.id === id);
        if (index !== -1) {
            this.appointments.splice(index, 1);
            return true;
        }
        return false;
    }
}