require('dotenv').config();
const crypto = require("crypto");

const express = require('express');
const app = express();

app.use(express.json()); // Parse JSON bodies
const PORT = process.env.PORT ||4000;


let studentTask = [
  { id : crypto.randomBytes(8).toString('hex'), title: "Complete Express.js REST API Assignment",                    category: "assignment",          priority: "high",        status: "in_progress",      description: "Implement CRUD endpoints for the Task Manager API with input validation and HTTP status codes." },
  { id : crypto.randomBytes(8).toString('hex'), title: "Submit Cybersecurity Incident Response Report",              category: "lab_report",          priority: "high",        status: "pending",          description: "Analyze the phishing attack scenario, document mitigation steps, and upload PDF to the student portal." },
  { id : crypto.randomBytes(8).toString('hex'), title: "Study JavaScript Event Loop and Asynchronous Patterns",      category: "exam_prep",           priority: "high",        status: "completed",        description: "Revise Promises, async/await mechanics, callback queues, and microtasks for the upcoming mid-semester test." },
  { id : crypto.randomBytes(8).toString('hex'), title: "Review Data Structures & Sorting Algorithms",                category: "exam_prep",           priority: "medium",      status: "pending",          description: "Implement Merge Sort, Quick Sort, and Binary Search Trees in code to practice time complexity analysis." },
  { id : crypto.randomBytes(8).toString('hex'), title: "Draft System Architecture Diagram for Group Project",        category: "project",             priority: "high",        status: "completed",        description: "Create a UML component diagram showing client-server interaction, database connection, and API gateway routing." },
  { id : crypto.randomBytes(8).toString('hex'), title: "Prepare Presentation Slides for Operating Systems Seminar",  category: "project",             priority: "medium",      status: "pending",          description: "Design a 10-slide deck explaining CPU scheduling algorithms (FCFS, SJF, Round Robin) with worked examples." },
  { id : crypto.randomBytes(8).toString('hex'), title: "Summarize Lecture Notes on Database Normalization",          category: "lecture_review",      priority: "low",         status: "completed",        description: "Convert handwritten class notes on 1NF, 2NF, 3NF, and BCNF into concise digital summary sheets." },
];

//GET ALL STUDENT TASK
app.get('/studentTask', (req,res) => {
  res.status(200).json(studentTask);
});


//GET STUDENT TASK BY IT'S ID
app.get('/studentTask/:id', (req, res) => {
  try {
    const idParam = req.params.id;    
  
  const newstudentTask = studentTask.find(( s => s.id.toString() === idParam));

  if (!newstudentTask) {
     return res.status(404).json({error:"Student Task not found"});
     }
  return res.status(200).json(newstudentTask);
  } catch (error) {
    next(error);
     res.status(500).json({ error: "Server error" });
  }
});


// POST New - Create with Validation
app.post('/studentTask', (req, res) => {
try {
  const { title, category, priority, status, description  } = req.body;

  //Validate Input
  if (!title  || !category || !priority  || !status|| !description ) {
    return res.status(400).json({ error: 'title, category, priority, status, and description fields are required' });
  }
   //create new Task
    const newStudentTask = {
       id: crypto.randomBytes(8).toString('hex'), title, category, priority, status, description };
    studentTask.push(newStudentTask);

    res.status(201).json(newStudentTask);
   } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Post Input error!, Check Input" });
  }     
});

//CREATE STUDENT TASK WITH PUT
app.put('/studentTask/:id', (req, res) => {
  try {
    const idParam = req.params.id;
    const { title, description, category, priority, status } = req.body;

    // 1. Check if the task exists
    const newstudentTask = studentTask.find(s => s.id.toString() === idParam);
    if (! newstudentTask) {
      return res.status(404).json({ error: 'Student Task not done Corrctly' });
    }

    // 2. Input Validation (Ensure required fields exist in req.body)
    if (!title || !category || !priority || !status  || !description ) {
      return res.status(400).json({ 
        error: 'Inputs error!', 
        message: 'All fields (title, description, category, priority, status) are required for PUT.' 
      });
    }
    // 3. Update all or Part  of student Task
     newstudentTask.title = title;
     newstudentTask.category = category;
     newstudentTask.priority = priority; 
     newstudentTask.status = status;
     newstudentTask.description = description;
 //Return Updated Task
    return res.status(200).json( newstudentTask);
  } catch (err) {
    return res.status(500).json({ error: 'Inputs error!', details: 'Check Inputs' });
  }
});


// PATCH Update – Partial     // Find the student task by ID
app.patch('/studentTask/:id', (req, res) => {
   const id = req.params.id;
  const newstudentTask = studentTask.find(s => s.id.toString() === id); 
  if (!newstudentTask) return res.status(404).json({ error: 'Student Task not Complete for PATCH' });

  const { category, priority, status } = req.body;
  if (category)  {  newstudentTask.category = category;}
  if (priority)  {  newstudentTask.priority = priority;}
  if (status)    {  newstudentTask.status = status;}

 return res.status(200).json(newstudentTask);
});


// DELETE a team task by id
app.delete('/studentTask/:id', (req, res) => {
  try {
    const { id } = req.params;
    const index = studentTask.findIndex(s => s.id === id);

    if (index === -1) {
      return res.status(404).json({ error: `No Student task found with id: ${id}` });
    }

    const [removed] = studentTask.splice(index, 1);   
    res.status(200).json({ message: " Student Task deleted successfully" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: " Delete Server error!" });
  }
});


//Error Handler
app.use((err, req, res, next) => {
  res.status(500).json({ error: 'internal server error occurred'});

//const PORT = 4000;
app.listen(PORT, () => console.log(`Server on port: ${PORT}`));
});
