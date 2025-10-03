// services/formService.js
import Form from '../models/Form.js';

export async function createForm(formData) {
  const newForm = new Form(formData);
  await newForm.save();
  return newForm;
}

export async function getAllForms() {
  return await Form.find();
}



