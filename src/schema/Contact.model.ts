import mongoose, { Schema } from "mongoose";

const contactSchema = new Schema({
    name: { type: String, required: true, maxlength: 100 },
    email: { type: String, required: true, maxlength: 254 },
    message: { type: String, required: true, maxlength: 5000 },
}, { timestamps: true });

export default mongoose.model("Contact", contactSchema);
