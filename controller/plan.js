const db = require("../db");

const createTrip = async (req, res) => {
  try {
    const { starting_location, destination, budget, number_of_days, number_of_travelers, style} = req.body;

    const user_id = req.user.id;

    if (!starting_location || !destination || !budget || !number_of_days || !number_of_travelers || !style
    ) {
      return res.status(400).json({ msg: "All fields are required" });
    }

    const result = await db.query(
      `INSERT INTO trips 
      (user_id, starting_location, destination, budget, number_of_days, number_of_travelers, style)
      VALUES (?, ?, ?, ?, ?, ?, ?)`,
      [ user_id, starting_location, destination, budget, number_of_days, number_of_travelers, style]);

    res.status(201).json({
      msg: "Trip created successfully",
      trip_id: result[0].insertId
    });
  } catch (err) {
    console.log(err);
    res.status(500).json({ msg: "Server error" });
  }
};

module.exports = createTrip;