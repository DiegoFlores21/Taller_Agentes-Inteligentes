import express from 'express';
import mongoose from 'mongoose';
import dotenv from 'dotenv';
import appRoutes from './routes/appointments.routes';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

app.use(express.json());
app.use('/api/appointments', appRoutes);

mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/appointments', {
    useNewUrlParser: true,
    useUnifiedTopology: true,
})
.then(() => {
    console.log('Connected to MongoDB');
    app.listen(PORT, () => {
        console.log(`Server is running on http://localhost:${PORT}`);
    });
})
.catch(err => {
    console.error('Database connection error:', err);
});