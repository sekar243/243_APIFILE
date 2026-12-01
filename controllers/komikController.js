const db = require("../models");
const Penulis = db.Penulis;
const Komik = db.Komik;
const Genre = db.Genre;

async function getAll(req, res) {
    try {
        const komiks = await Komik.findAll({
            include: [
                {
                    model: Penulis,
                    as: "penulis",
                    attributes: ["id", "nama", "email"]
                },
                {
                    model: Genre,
                    as: "genre",
                    through: { attributes: [] }
                }
            ]
        });
        return res.status(200).json(komiks);
    } catch (error) {
        return res.status(500).json({ message: error.message });
    }
}

async function create(req, res) {
    try{
        const { judul, sinopsis, tahun_terbit, penulis_id, genre_id } = req.body;
        const penulis = await Penulis.findByPk(penulis_id);
        if (!penulis) {
            return res.status(404).json({ message: "Penulis tidak ditemukan" });
        }
        
        const gambar = req.file ? req.file.filename : null;
        const komik = await Komik.create({
            judul,
            sinopsis,
            tahun_terbit,
            penulis_id,
            gambar
        });

        if (genre_id) {
            const parsedGenres = Array.isArray(genre_id) ? genre_id : JSON.parse(genre_id);
            const genres = await Genre.findAll({
                where: { id: parsedGenres }
            });
            await komik.setGenres(genres);
        }

        const result = await Komik.findByPk(komik.id, {
            include: [
                {
                    model: Penulis,
                    as: "penulis",
                    attributes: ["id", "nama", "email"]
                },
                {
                    model: Genre,
                    as: "genre",
                    through: { attributes: [] }
                }
            ]
        });
        res.status(200).json(komik);
    } catch (err) {
        return res.status(500).json({ message: error.message });
    }
}

async function create(req, res) {
    try {
        const {
            judul,
            sinopsis,
            tahun_terbit,
            penulis_id,
            genre_ids
        } = req.body;

        const penulis = await Penulis.findByPk(penulis_id);
        if (!penulis) {
            return res.status(404).json({ error: 'Penulis tidak ditemukan' });
        }

        const gambar = req.file ? req.file.filename : null;
        const komik = await Komik.create({
            judul,
            sinopsis,
            tahun_terbit,
            penulis_id,
            gambar
        });

        if (genre_ids) {
            const parsedGenre = Array.isArray(genre_ids) ? genre_ids : JSON.parse(genre_ids);
            const genres = await Genre.findAll({
                where: { id: parsedGenre }
            });
            await komik.setGenre(genres);
        }

        const result = await Komik.findByPk(komik.id, {
            include: [
                { model: Penulis, as: 'penulis' },
                {
                    model: Genre,
                    as: 'genre',
                    through: { attributes: [] }
                }
            ]
        });

        res.status(201).json(result);
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: 'Gagal menambahkan komik' });
    }
}


async function update(req, res) {
    try {
        const { id } = req.params;

        const {
            judul,
            sinopsis,
            tahun_terbit,
            penulis_id,
            genre_ids
        } = req.body;

        const komik = await Komik.findByPk(id);

        if (!komik) {
            return res.status(404).json({ error: 'Komik tidak ditemukan' });
        }

        await komik.update({
            judul,
            sinopsis,
            tahun_terbit,
            penulis_id
        });

        if (genre_ids) {
            const parsedGenre = Array.isArray(genre_ids) ? genre_ids : JSON.parse(genre_ids);
            const genres = await Genre.findAll({
                where: { id: parsedGenre }
            });
            await komik.setGenre(genres);
        }

        const result = await Komik.findByPk(id, {
            include: [
                { model: Penulis, as: 'penulis', attributes: ["id", "nama", "email"] },
                {
                    model: Genre,
                    as: 'genre',
                    through: { attributes: [] }
                }
            ]
        });

        res.status(200).json({ message: 'Komik berhasil diubah', data: result });
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: 'Gagal mengubah komik' });
    }
}


async function remove(req, res) {
    try {
        const {id} = req.params;
        const komik = await Komik.findByPk(id);

        if (!komik) {
            return res.status(404).json({ error: 'Komik tidak ditemukan' });
        }

        await komik.destroy();

        res.status(200).json({
            message: 'Komik berhasil dihapus'
        });
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: err.message });
    }
}

module.exports = {
    getAll,
    create,
    update,
    remove
};