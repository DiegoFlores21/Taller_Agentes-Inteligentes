import React, { useState } from 'react';
import { Calendar as ReactCalendar } from 'react-calendar';
import 'react-calendar/dist/Calendar.css';

const Calendar = () => {
    const [date, setDate] = useState(new Date());

    const handleDateChange = (newDate: Date) => {
        setDate(newDate);
        // Additional logic for handling date selection can be added here
    };

    return (
        <div>
            <h2>Select a Date</h2>
            <ReactCalendar
                onChange={handleDateChange}
                value={date}
            />
            <p>Selected Date: {date.toDateString()}</p>
        </div>
    );
};

export default Calendar;