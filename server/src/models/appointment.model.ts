export interface Appointment {
    id: string;
    title: string;
    description?: string;
    date: Date;
    startTime: string;
    endTime: string;
    createdAt: Date;
    updatedAt: Date;
}