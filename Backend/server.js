const express = require('express');
const bodyParser = require('body-parser');
const app = express();
app.use(bodyParser.json());

let tasks = [
    { id: 1, title: 'Learn Node.js', completed: false },
    { id: 2, title: 'Build REST API', completed: false }
];
let nextId=3;
app.get('/api/tasks', (req, res) => {
    res.json(tasks);
});
app.post('/api/tasks', (req, res) => {
    if (!req.body.title) {
        return res.status(400).json({ error: 'Title is required' });
    }

    const newTask = {
        id: nextId++,
        title: req.body.title,
        completed: req.body.completed || false
    };

    tasks.push(newTask);
    res.status(201).json(newTask);
});
app.put('/api/tasks/:id', (req, res) => {
    const taskId = parseInt(req.params.id);
    const taskIndex = tasks.findIndex(task => task.id === taskId);

    if (taskIndex === -1) {
        return res.status(404).json({ error: 'Task not found' });
    }

    if (req.body.title !== undefined) {
        tasks[taskIndex].title = req.body.title;
    }

    if (req.body.completed !== undefined) {
        tasks[taskIndex].completed = req.body.completed;
    }

    res.json(tasks[taskIndex]);
});
app.delete('/api/tasks/:id', (req, res) => {
    const taskId = parseInt(req.params.id);
    const taskIndex = tasks.findIndex(task => task.id === taskId);

    if (taskIndex === -1) {
        return res.status(404).json({ error: 'Task not found' });
    }

    const deletedTask = tasks.splice(taskIndex, 1)[0];
    res.json(deletedTask);
});
const PORT = 3000;
app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});