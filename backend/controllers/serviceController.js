import Service from '../models/Service.js';

export const createService = async (req, res) => {
  const { title, description } = req.body;

  try {
    const newService = new Service({ title, description });
    await newService.save();
    res.status(201).json(newService);
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
};

export const getServices = async (req, res) => {
  try {
    const services = await Service.find();
    res.status(200).json(services);
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
};

export const deleteService = async (req, res) => {
    const { id } = req.params;
    try {
        await Service.findByIdAndDelete(id);
        res.status(200).json({ message: 'Service deleted successfully' });
    }
    catch (error) {
        res.status(500).json({ message: 'Server error' });
    }
};

export const updateService = async (req, res) => {  
    const { id } = req.params;
    const { title, description } = req.body;
    try {
        const updatedService = await Service.findByIdAndUpdate
        (id, { title, description }, { new: true });
        res.status(200).json(updatedService);
        }
    catch (error) {
        res.status(500).json({ message: 'Server error' });
    }
};