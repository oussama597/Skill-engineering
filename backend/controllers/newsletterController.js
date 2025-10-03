import Newsletter from '../models/Newsletter.js'; // Assurez-vous que ce modèle existe

export const subscribe = async (req, res) => {
  const { email } = req.body;

  // Vérifiez si l'email est valide
  if (!email || !/\S+@\S+\.\S+/.test(email)) {
    return res.status(400).json({ message: 'Invalid email address' });
  }

  try {
    // Créez un nouvel abonnement
    const newSubscription = new Newsletter({ email });
    await newSubscription.save();
    res.status(201).json({ message: 'Subscription successful' });
  } catch (error) {
    if (error.code === 11000) {
      // Si l'email existe déjà
      return res.status(409).json({ message: 'Email already subscribed' });
    }
    res.status(500).json({ message: 'Server error' });
  }
};

export const getSubscribers = async (req, res) => {
  try {
    const subscribers = await Newsletter.find();
    res.json(subscribers);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Erreur serveur' });
  }
};
export const deleteNewsletter = async (req, res) => {
    const { id } = req.params;
  
    try {
      await Newsletter.findByIdAndDelete(id);
      res.status(200).json({ message: 'Newsletter deleted successfully' });
    } catch (error) {
      console.error('Error deleting newsletter:', error);
      res.status(500).json({ error: 'Error deleting newsletter' });
    }
  };