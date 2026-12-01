module.exports=(sequelize, DataTypes) => {
    const Komik = sequelize.define("Komik", {
        id: {
        type: DataTypes.INTEGER,
        autoIncrement: true,
        primaryKey: true
    },
    judul: {
        type: DataTypes.STRING,
        allowNull: false
    },
    sinopsis: {
        type: DataTypes.STRING,
        allowNull: false
    },
    tahun_terbit: {
        type: DataTypes.STRING,
        allowNull: false
    },
    penulis_id: {
        type: DataTypes.INTEGER,
        allowNull: false
    },
    gambar: {
        type: DataTypes.STRING,
        allowNull: true
    }
    },
    {
        tableName: "komiks",
        timestamps: true
    });
}
