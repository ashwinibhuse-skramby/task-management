const express = require('express')
const router = express.Router()
const auth = require('../middleware/auth')
const upload = require('../middleware/upload')

const {
    createTask,
    getTasks,
    getTaskById,
    updateTask,
    deleteTask,
    getTaskLogs
} = require('../controller/taskController')




router.use(auth)

router.post('/', upload.single('attachment'), createTask)
router.get('/', getTasks)
router.get('/:id', getTaskById)
router.put('/:id', upload.single('attachment'), updateTask)
router.delete('/:id', deleteTask)
router.get('/:id/logs', getTaskLogs)

module.exports = router
