export interface Appointment {
    id: string;
    title: string;
    description?: string;
    date: Date;
    time: string;
    duration: number; // in minutes
    createdAt: Date;
    updatedAt: Date;
}

export interface AppointmentCreate {
    title: string;
    description?: string;
    date: Date;
    time: string;
    duration: number; // in minutes
}

export interface AppointmentUpdate {
    id: string;
    title?: string;
    description?: string;
    date?: Date;
    time?: string;
    duration?: number; // in minutes
}