export interface Appointment {
    id: string;
    title: string;
    description?: string;
    date: string; // ISO format date
    time: string; // HH:mm format
    duration: number; // in minutes
}

export interface AppointmentFormValues {
    title: string;
    description?: string;
    date: string; // ISO format date
    time: string; // HH:mm format
    duration: number; // in minutes
}

export interface CalendarEvent {
    id: string;
    title: string;
    start: Date;
    end: Date;
}