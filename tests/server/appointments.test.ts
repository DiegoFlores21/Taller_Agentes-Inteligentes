import request from 'supertest';
import app from '../../server/src/app'; // Adjust the path as necessary

describe('Appointments API', () => {
  it('should create a new appointment', async () => {
    const appointmentData = {
      title: 'Test Appointment',
      date: '2023-10-10T10:00:00Z',
      description: 'This is a test appointment',
    };

    const response = await request(app)
      .post('/api/appointments')
      .send(appointmentData)
      .expect(201);

    expect(response.body).toHaveProperty('id');
    expect(response.body.title).toBe(appointmentData.title);
  });

  it('should retrieve all appointments', async () => {
    const response = await request(app)
      .get('/api/appointments')
      .expect(200);

    expect(Array.isArray(response.body)).toBe(true);
  });

  it('should update an existing appointment', async () => {
    const appointmentData = {
      title: 'Updated Appointment',
      date: '2023-10-11T10:00:00Z',
      description: 'This is an updated test appointment',
    };

    const response = await request(app)
      .put('/api/appointments/1') // Assuming appointment with ID 1 exists
      .send(appointmentData)
      .expect(200);

    expect(response.body.title).toBe(appointmentData.title);
  });

  it('should delete an appointment', async () => {
    await request(app)
      .delete('/api/appointments/1') // Assuming appointment with ID 1 exists
      .expect(204);
  });
});