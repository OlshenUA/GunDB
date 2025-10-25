const asyncHandler = require("express-async-handler");
const Gun = require("../models/gunsModel");

const getAllGuns = asyncHandler(async (req, res) => {
    const guns = await Gun.find();
    res.render("index", {guns: guns});
});

const createGun = asyncHandler(async (req, res) => {
    const {name, damage, magazine, firerate } = req.body;
    const gun = Gun.create({
        name,
        damage,
        magazine,
        firerate
    });
    res.redirect("/");
});

const getGun = asyncHandler(async (req, res) => {
    const gun = await Gun.findById(req.params.id);
    res.render("update", {gun: gun});
  });

const updateGun = asyncHandler(async (req, res) => {
    const id = req.params.id;
    const {name, damage, magazine, firerate} = req.body;
    const gun = await Gun.findById(id);
    gun.name = name;
    gun.damage = damage;
    gun.magazine = magazine;
    gun.firerate = firerate;

    gun.save();
    res.redirect("/");
  });

const deleteGun = asyncHandler(async (req, res) => {
    const id = req.params.id;
    await Gun.findByIdAndDelete(id);
    res.redirect("/");
  });

  const addGunForm = (req,res) => {
    res.render("add");
  }
module.exports = {
    getAllGuns,
    createGun,
    getGun,
    updateGun,
    deleteGun,
    addGunForm
};