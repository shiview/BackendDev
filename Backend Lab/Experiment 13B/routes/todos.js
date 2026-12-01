
const express = require('express');
const Todo = require('../models/Todo');
const authMiddleware = require('../middleware/auth');

const router = express.Router();

router.use(authMiddleware);

router.post('/', async (req, res) => {
    try {
        const { title, description, priority, dueDate } = req.body;

        if (!title) {
            return res.status(400).json({ message: 'Title is required' });
        }

        const todo = await Todo.create({
            user: req.userId,
            title,
            description,
            priority,
            dueDate
        });

        res.status(201).json(todo);
    } catch (error) {
        res.status(500).json({ message: 'Failed to create Todo' });
    }
});

router.get('/', async (req, res) => {
    try {
        const todos = await Todo.find({ user: req.userId });
        res.json(todos);
    } catch (error) {
        res.status(500).json({ message: 'Failed to fetch Todos' });
    }
});

router.get('/:id', async (req, res) => {
    try {
        const todo = await Todo.findOne({
            _id: req.params.id,
            user: req.userId
        });

        if (!todo) {
            return res.status(404).json({ message: 'Todo not found' });
        }

        res.json(todo);
    } catch (error) {
        res.status(500).json({ message: 'Failed to fetch Todo' });
    }
});

router.put('/:id', async (req, res) => {
    try {
        const todo = await Todo.findOneAndUpdate(
            { _id: req.params.id, user: req.userId },
            req.body,
            { new: true, runValidators: true }
        );

        if (!todo) {
            return res.status(404).json({ message: 'Todo not found' });
        }

        res.json(todo);
    } catch (error) {
        res.status(500).json({ message: 'Failed to update Todo' });
    }
});

router.delete('/:id', async (req, res) => {
    try {
        const todo = await Todo.findOneAndDelete({
            _id: req.params.id,
            user: req.userId
        });

        if (!todo) {
            return res.status(404).json({ message: 'Todo not found' });
        }

        res.json({ message: 'Todo deleted successfully' });
    } catch (error) {
        res.status(500).json({ message: 'Failed to delete Todo' });
    }
});

module.exports = router;
