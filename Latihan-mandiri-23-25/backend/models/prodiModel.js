// Mini Project - Pertemuan 13-14: Model Prodi (sudah lengkap)

const mongoose = require("mongoose");

const prodiSchema = new mongoose.Schema({
  nama: {
    type: String,
    required: [true, "Nama program studi wajib diisi"],
    trim: true,
  },
  jenjang: {
    type: String,
    required: [true, "Jenjang wajib diisi"],
    enum: {
      values: ["D3", "S1", "S2"],
      message: "Jenjang hanya boleh D3, S1, atau S2",
    },
  },
});

module.exports = mongoose.model("Prodi", prodiSchema);