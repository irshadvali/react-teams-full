import React,{useState} from 'react';
import { sendToTeams } from './utils/sendToTeams';
import MonthYearPicker from "./utils/MonthYearPicker";
function App({ webhookUrl }) {
  const [count, setCount] = React.useState(0);
const [value, setValue] = useState("");
  const [date, setDate] = useState({ month: "", year: "" });
const [selectedDate, setSelectedDate] = useState(null);
  const handleSend = async () => {
    await sendToTeams(webhookUrl, {
      title: 'Manual Notification from React',
      text: `Hello from React! Count is ${count}`,
    });
    alert('Message sent to Teams (check channel).');
  };

  const crashNow = () => {
    // This will trigger ErrorBoundary
    throw new Error('Test crash triggered by user (Crash Now button)');
  };

  const crashAsync = () => {
    // Unhandled rejection (caught by global handler)
    Promise.reject('Async error: simulated unhandled rejection at ' + new Date().toISOString());
  };
// const handleDateChange = (month, year) => {
//     console.log("----Selected Date:", month, year);
//     month && year &&
//     setSelectedDate({ month, year });
//   };


  const handleDateChange = (date) => {
    console.log("Selected Date:", date);
    setSelectedDate(date);
  };
  

  return (
    <div style={{ padding: 40, fontFamily: 'Arial, sans-serif', textAlign: 'center' }}>
      <h1>React → Microsoft Teams (Full Demo)</h1>
      <p>Count: {count}</p>
      <button onClick={() => setCount(c => c + 1)} style={{ marginRight: 10 }}>Increment</button>
      <button onClick={handleSend} style={{ marginRight: 10 }}>Send Message to Teams</button>
      <br /><br />
      <button onClick={crashNow} style={{ background: '#cc0000', color: 'white', padding: '8px 12px' }}>Crash Now (sync)</button>
      <button onClick={crashAsync} style={{ marginLeft: 10, background: '#ff8c00', color: '#000', padding: '8px 12px' }}>Crash Async (unhandled rejection)</button>
      <p style={{ marginTop: 20, color: '#666' }}>Webhook: {webhookUrl ? 'Provided' : 'Not provided (see .env.example)'}</p>

     <h3>Select Month and Year</h3>
     <div style={{ padding: "20px" }}>
      <h3>Month/Year Picker</h3>
      <MonthYearPicker onDateChange={handleDateChange} />
      <p>
        <b>Current Selected:</b> {selectedDate ?? "No date selected"}
      </p>
    </div>
    
    </div>
  );
}

export default App;
