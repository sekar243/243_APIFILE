const db = require("../models");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const Penulis = db.Penulis;

async function registrasi(req, res) {
    try {
        const { nama, email, password } = req.body;
        if (!nama || !email || !password) {
            return res.status(400).json({
                 message: "Nama, email, dan password wajib diisi" 
                });
            }

            const existingPenulis = await Penulis.findOne({ 
                where: { email } 
            });
            if (existingPenulis) {
                return res.status(400).json({
                    message: "Email sudah terdaftar"
                });
            }
        }
}
