import mongoose from 'mongoose';

const itemSchema = new mongoose.Schema({
    title: {
        type: String,
        required: true
    },
    description: String,
    price: Number,
    imageUrl: {
        type: String,
        required: true
    }
}, { timestamps: true });

export default mongoose.model('Item', itemSchema);
