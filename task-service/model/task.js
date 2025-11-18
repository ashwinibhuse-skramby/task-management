const mongoose = require('mongoose')

const taskSchema = new mongoose.Schema({
    title: { type: String, required: true },
    description: { type: String },
    
    status: {
        type: String,
       
        enum: ['pending', 'in-progress', 'completed'],
        default: 'pending'
    },
   
   
   
   
    assignedTo: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
   
    attachment: { type: String },
    logs: [
        {
            action: String, // created , updated ,deleted
            timestamp: { type: Date, default: Date.now }
        }
    ]
}, { timestamps: true })

module.exports = mongoose.model('Task', taskSchema)
