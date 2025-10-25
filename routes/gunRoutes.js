const express = require("express");
const router = express.Router();
const Gun = require("../models/gunsModel");
const {
    getAllGuns,
    createGun,
    getGun,
    updateGun,
    deleteGun,
    addGunForm
} = require ("../controllers/gunsController");

router.route("/").get(getAllGuns).post(createGun);
router.route("/add").get(addGunForm).post(createGun);
router.route("/:id").get(getGun).put(updateGun).delete(deleteGun);

module.exports = router;