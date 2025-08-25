import User from "../models/User.js";

// Function to calculate age
const calculateAge = (birthdate) => {
  const today = new Date();
  const birth = new Date(birthdate);
  let age = today.getFullYear() - birth.getFullYear();
  const m = today.getMonth() - birth.getMonth();
  if (m < 0 || (m === 0 && today.getDate() < birth.getDate())) {
    age--;
  }
  return age;
};

// @desc Add new user
export const addUser = async (req, res) => {
  try {
    const { name, birthdate } = req.body;

    if (!name || !birthdate) {
      return res.status(400).json({ message: "Name and birthdate are required" });
    }

    const age = calculateAge(birthdate);

    const user = await User.create({ name, birthdate, age });

    res.status(201).json(user);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// @desc Get all users
export const getUsers = async (req, res) => {
  try {
    const users = await User.find();
    res.json(users);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
