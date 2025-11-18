const Task = require('../model/task')


const logAction = async (task, action) => {
    task.logs.push({ action })
    await task.save()
}


const createTask = async (req, res) => {
    try {
        const { title, description, status, assignedTo } = req.body
        const attachment = req.file ? req.file.filename : undefined
        const task = await Task.create({ title, description, status, assignedTo, attachment })
        await logAction(task, 'created')
        res.status(201).json(task)
    } catch (err) {
        res.status(500).json({ message: err.message })
    }
}


const getTasks = async (req, res) => {
    try {
        const { status, assignedTo, page = 1, limit = 10 } = req.query
        const query = {}
        if (status) query.status = status
        if (assignedTo) query.assignedTo = assignedTo

        const tasks = await Task.find(query)
            .skip((page - 1) * limit)
            .limit(parseInt(limit))
            .populate('assignedTo', 'name email')

        res.json(tasks)
    } catch (err) {
        res.status(500).json({ message: err.message })
    }
}


const getTaskById = async (req, res) => {
    try {
        const { id } = req.params
        const task = await Task.findById(id).populate('assignedTo', 'name email')
        if (!task) return res.status(404).json({ message: 'Task not found' })
        res.json(task)
    } catch (err) {
        res.status(500).json({ message: err.message })
    }
}


const updateTask = async (req, res) => {
    try {
        const { id } = req.params
        const task = await Task.findById(id)
        if (!task) return res.status(404).json({ message: 'Task not found' })

        if (req.user.role !== 'admin' && String(task.assignedTo) !== String(req.user._id))
            return res.status(403).json({ message: 'Unauthorized' })

        const { title, description, status, assignedTo } = req.body
        if (title) task.title = title
        if (description) task.description = description
        if (status) task.status = status
        if (assignedTo) task.assignedTo = assignedTo
        if (req.file) task.attachment = req.file.filename

        await logAction(task, 'updated')
        res.json(task)
    } catch (err) {
        res.status(500).json({ message: err.message })
    }
}



const deleteTask = async (req, res) => {
    try {
        const { id } = req.params
        if (req.user.role !== 'admin') return res.status(403).json({ message: 'Unauthorized' })

        const task = await Task.findById(id)
        if (!task) return res.status(404).json({ message: 'Task not found' })

        await logAction(task, 'deleted')
        await Task.findByIdAndDelete(id)
        res.json({ message: 'Task deleted successfully' })
    } catch (err) {
        res.status(500).json({ message: err.message })
    }
}


const getTaskLogs = async (req, res) => {
    try {
        const { id } = req.params
        const task = await Task.findById(id)
        if (!task) return res.status(404).json({ message: 'Task not found' })
        res.json(task.logs)
    } catch (err) {
        res.status(500).json({ message: err.message })
    }
}

module.exports = {
    createTask,
    getTasks,
    getTaskById,
    updateTask,
    deleteTask,
    getTaskLogs
}
