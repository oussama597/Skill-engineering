import mongoose from 'mongoose';

const adminSchema = new mongoose.Schema({
    email: { type: String, required: true, unique: true },
    password: { type: String, required: true }
});

const Admin = mongoose.model('Admin', adminSchema);

export const findOne = async (query) => {
    return await Admin.findOne(query);
};

export const findById = async (id) => {
    return await Admin.findById(id);
};

export default Admin;