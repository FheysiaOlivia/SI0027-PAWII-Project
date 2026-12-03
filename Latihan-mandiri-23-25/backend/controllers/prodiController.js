// Mini Project - Pertemuan 13-14: Controller Prodi (sudah lengkap)

const mongoose = require("mongoose");
const Prodi = require("../models/prodiModel");

exports.getAll = async (req, res) => {
  const data = await Prodi.find();
  res.json(data);
};

exports.getById = async (req, res) => {
  if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
    return res.status(404).json({ message: "Program studi tidak ditemukan" });
  }
  const prodi = await Prodi.findById(req.params.id);
  if (!prodi) {
    return res.status(404).json({ message: "Program studi tidak ditemukan" });
  }
  res.json(prodi);
};

exports.create = async (req, res) => {
  const prodi = await Prodi.create(req.body);
  res.status(201).json(prodi);
};

exports.update = async (req, res) => {
  if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
    return res.status(404).json({ message: "Program studi tidak ditemukan" });
  }
  const prodi = await Prodi.findByIdAndUpdate(req.params.id, req.body, {
    new: true,
    runValidators: true,
  });
  if (!prodi) {
    return res.status(404).json({ message: "Program studi tidak ditemukan" });
  }
  res.json(prodi);
};

exports.remove = async (req, res) => {
  if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
    return res.status(404).json({ message: "Program studi tidak ditemukan" });
  }
  const prodi = await Prodi.findByIdAndDelete(req.params.id);
  if (!prodi) {
    return res.status(404).json({ message: "Program studi tidak ditemukan" });
  }
  res.status(204).send();
};