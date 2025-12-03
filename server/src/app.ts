import express from 'express';
import bodyParser from 'body-parser';
import cors from 'cors';
import appointmentRoutes from './routes/appointments.routes';

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

app.use('/api/appointments', appointmentRoutes);

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});

export default app;