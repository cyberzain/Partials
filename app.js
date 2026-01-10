const express = require('express');
const mongoose = require('mongoose');
const app = express();
const port = 3000;

app.set('view engine', 'ejs');
app.use(express.static('public'));

const Student = require('./model/studentModel');
const connectDB = require('./config/db');

const stdeuntData = [
  { name: 'John Doe', age: 20, phone: 1234567890, grade: 'A', className: 'Physics' },
  { name: 'Jane Smith', age: 22, phone: 9876543210, grade: 'B', className: 'Chemistry' },
  { name: 'Sam Brown', age: 21, phone: 5555555555, grade: 'A', className: 'Mathematics' },
  { name: 'Lisa White', age: 23, phone: 4444444444, grade: 'C', className: 'Biology' },
  { name: 'Tom Green', age: 20, phone: 3333333333, grade: 'B', className: 'History' },
  { name: 'Emma Black', age: 22, phone: 2222222222, grade: 'A', className: 'English' },
  { name: 'Alex Johnson', age: 21, phone: 1111111111, grade: 'B', className: 'Geography' },
  { name: 'Chris Blue', age: 24, phone: 6666666666, grade: 'C', className: 'Art' },
  { name: 'Olivia Yellow', age: 23, phone: 7777777777, grade: 'A', className: 'Music' },
  { name: 'Liam Purple', age: 20, phone: 8888888888, grade: 'B', className: 'Physical Education' },
  { name: 'Sophia Orange', age: 22, phone: 9999999999, grade: 'C', className: 'Computer Science' },
  { name: 'Mason Gray', age: 21, phone: 1010101010, grade: 'A', className: 'Economics' }
]
app.get('/', (req, res) => {
  res.send('Hello World!');
});

app.get('/home', (req, res) => {
  res.render('home');
});



app.post('/add-student', async(req, res) => {
  const newStudent = await Student.insertMany(stdeuntData);
  

  res.send('Student added!', newStudent);
});





app.get('/student', async (req, res) => {
  const page = parseInt(req.query.page) || 1;
  const limit = parseInt(req.query.limit) || 5;

const getStudents = await Student.find()
.skip((page - 1) * limit)
.limit(limit);

const allStudents = await Student.countDocuments();
res.render('student', { students: getStudents, pagination:{
  currentPage: page,
  totalPages: Math.ceil(allStudents / limit),
  totalStudents: allStudents,
  limit: limit
} });
});

// 404 Page
app.use((req, res) => {
  res.render('404');
});
app.listen(port, () => {
  connectDB();
  console.log(`Example app listening at http://localhost:${port}`);
});