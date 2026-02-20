const { Router } = require("express");
const carController = require("../controllers/car.controller");
const carPhotoGuard = require("../guard/car-photo.guard");

const carRouter = Router();

carRouter.route("/:id")
.get(carController.GET_CAR)
.put(carController.UPDATE_CAR)
.delete(carController.DELETE_CAR);
carRouter.post("/create", carPhotoGuard, carController.CREATE_CAR);
carRouter.get("/all", carController.GET_CARS);

module.exports = carRouter;