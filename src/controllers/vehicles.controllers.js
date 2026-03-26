const vehicles = require("../models/vehicles.models");

const listVehicles = async (req, res, next) => {
  try {
    const users = await vehicles.findByAllVehicles();
    res.status(200).json(users);
  } catch (err) {
    next(err);
  }
};


const createVehicle = async (req, res, next) => {

    try {
        const {name, brand, category,type, rarity, max_speed, price} = req.body;
        if (!name || !brand || !category || !type || !rarity || !max_speed || !price) {
            return res.status(400).json({
                error : "BadRequest",
                message: "name, brand, type, rarity, max_speed and price are required"
            })
        }
        const id = await vehicles.createVehicle({
            name,
            brand, 
            category,
            type, 
            rarity, 
            price, 
            max_speed
        });
        return res.status(201).json({
            message: "Vehicle created successfully",
            id,
        })
    } catch (error){
        next(error);
    }
};



module.exports = {listVehicles, createVehicle};
