require('dotenv').config();
const crypto = require("crypto");

const express = require('express');
const app = express();

app.use(express.json()); // Parse JSON bodies
const PORT = process.env.PORT ||4000;


let student = [
  { id : crypto.randomBytes(8).toString('hex'), title: "Complete Express.js REST API Assignment",                    category: "assignment",          priority: "high",        status: "in_progress",      description: "Implement CRUD endpoints for the Task Manager API with input validation and HTTP status codes." },
  { id : crypto.randomBytes(8).toString('hex'), title: "Submit Cybersecurity Incident Response Report",              category: "lab_report",          priority: "high",        status: "pending",          description: "Analyze the phishing attack scenario, document mitigation steps, and upload PDF to the student portal." },
  { id : crypto.randomBytes(8).toString('hex'), title: "Study JavaScript Event Loop and Asynchronous Patterns",      category: "exam_prep",           priority: "high",        status: "completed",        description: "Revise Promises, async/await mechanics, callback queues, and microtasks for the upcoming mid-semester test." },
  { id : crypto.randomBytes(8).toString('hex'), title: "Review Data Structures & Sorting Algorithms",                category: "exam_prep",           priority: "medium",      status: "pending",          description: "Implement Merge Sort, Quick Sort, and Binary Search Trees in code to practice time complexity analysis." },
  { id : crypto.randomBytes(8).toString('hex'), title: "Draft System Architecture Diagram for Group Project",        category: "project",             priority: "high",        status: "completed",        description: "Create a UML component diagram showing client-server interaction, database connection, and API gateway routing." },
  { id : crypto.randomBytes(8).toString('hex'), title: "Prepare Presentation Slides for Operating Systems Seminar",  category: "project",             priority: "medium",      status: "pending",          description: "Design a 10-slide deck explaining CPU scheduling algorithms (FCFS, SJF, Round Robin) with worked examples." },
  { id : crypto.randomBytes(8).toString('hex'), title: "Summarize Lecture Notes on Database Normalization",          category: "lecture_review",      priority: "low",         status: "completed",        description: "Convert handwritten class notes on 1NF, 2NF, 3NF, and BCNF into concise digital summary sheets." },
];

//GET ALL NOTES 
app.get('/student', (req,res) => {
  res.status(200).json(student);
});

// POST New - Create with Validation
app.post('/student', (req, res) => {
try {
  const { title, category, priority, status, description  } = req.body;

  //Validate Input
  if (!title  || !category || !priority  || !status|| !description ) {
    return res.status(400).json({ error: 'title, category, priority, status, and description fields are required' });
  }
   //create new Task
    const newStudentTask = {
       id: crypto.randomBytes(8).toString('hex'), title, category, priority, status, description };
    student.push(newStudentTask);

    res.status(201).json(newStudentTask);
   } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Post error!" });
  }     
});

// DELETE a team task by id
app.delete('/student/:id', (req, res) => {
  try {
    const { id } = req.params;
    const index = student.findIndex(s => s.id === id);

    if (index === -1) {
      return res.status(404).json({ error: `No Student task found with id: ${id}` });
    }

    const [removed] = student.splice(index, 1);   
    res.status(200).json({ message: " Student Task deleted successfully" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: " Delete Server error!" });
  }
});


//Error Handler
app.use((err, req, res, next) => {
  res.status(500).json({ error: 'Inputs error!' });
});

//const PORT = 4000;
app.listen(PORT, () => console.log(`Server on port: ${PORT}`));



