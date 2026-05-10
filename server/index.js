const express = require('express');
const cors = require('cors');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

app.get('/', (req, res) => {
  res.send('Portfolio Backend is running');
});

// Mock Contact Endpoint
app.post('/contact', (req, res) => {
  const { email, message } = req.body;
  console.log('Received message:', email, message);
  // Here you would typically use nodemailer to send an email
  res.json({ success: true, message: 'Message received!' });
});

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
