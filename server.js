// api server
const express = require('express');

// connect app to MongoDB
const mongoose = require('mongoose');

// load environment variables from .ev
const dotenv = require('dotenv');

dotenv.config();

// creating the express application
const app = express();

app.use(express.json());

mongoose
    .connect(process.env.MONGO_URI)
    .then(() => {
        console.log('Connected to MongoDB');
    })
    .catch((error) => {
        console.error('MongoDB connection error:', error);
    });

const todoSchema = new mongoose.Schema(
    {
        title: {
            type: String,
            required: true,
        },
        completed: {
            type: Boolean,
            default: false,
        },
    },
    {
        timestamps: true,
    }
);

const Todo = mongoose.model('Todo', todoSchema);

app.get('/', (req, res) => {
    res.send('Todo API is running');
});

app.get('/todos', async (req, res) => {
  const todos = await Todo.find();

  res.json(todos);
});

app.post('/todos', async (req, res) => {
    const todo = await Todo.create({
        title: req.body.title,
        completed: req.body.completed,
    });

    res.status(201).json(todo);
});

app.get('/todos/:id', async (req, res) => {
    const todo = await Todo.findById(req.params.id);

    if (!todo) {
        return res.status(404).json({ message: 'Todo not found'});
    }

    res.json(todo);
});

app.put('/todos/:id', async (req, res) => {
    const todo = await Todo.findByIdAndUpdate(
        req.params.id,
        {
            title: req.body.title,
            completed: req.body.completed,
        },
        {
            new: true,
            runValidators: true,
        }
    );

    if (!todo) {
        return res.status(404).json({ message: 'Todo not found' });
    }

    res.json(todo);
});

app.delete('/todos/:id', async (req, res) => {
    const todo = await Todo.findByIdAndDelete(req.params.id);

    if (!todo) {
        return res.status(404).json({ message: 'Todo not found' });
    }

    res.json({ message: 'Todo deleted' });
});


const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});