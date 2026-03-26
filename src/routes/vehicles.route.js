const router = require("express").Router();
const vehiclesController = require("../controllers/vehicles.controllers");

router.get("/", vehiclesController.listVehicles);

router.post("/", vehiclesController.createVehicle)

module.exports = router;
