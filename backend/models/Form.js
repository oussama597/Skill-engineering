// models/Form.js
import { Schema, model } from 'mongoose';

const formSchema = new Schema({
    name: { type: String, required: true }, // Champ requis
    email: { type: String, required: true}, // Champ requis avec validation d'email
    subject: { type: String, required: true }, // Champ requis
    message: { type: String, required: true }, // Champ requis
});
const Form = model('Form', formSchema);
export default Form;