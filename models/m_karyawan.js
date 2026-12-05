const mysql = require('mysql2')
const database = mysql.createConnection({
    host: 'localhost',
    user: 'root',
    password: '',
    database: 'jfd_batch60'
})
database.connect()




module.exports = 
{
    ambilData_karyawan: function () {
        return new Promise( function(resolve, reject) {
            database.query("SELECT * FROM karyawan", function(errorSQL, hasil) {
                if (errorSQL) {
                    throw reject(errorSQL)
                }
                resolve(hasil)
            })
        })
    },



    ambilData_1karyawan: function (id_kry) {
        let syntaxSQL = mysql.format(
            `SELECT
                karyawan.*,
                jabatan.nama as jabatan_nama,
                departemen.nama as section_nama,
                agama.nama as agama_nama
            FROM karyawan
            LEFT JOIN jabatan ON jabatan.id = karyawan.jabatan_id
            LEFT JOIN departemen ON departemen.id = karyawan.section_id
            LEFT JOIN agama ON agama.id = karyawan.agama_id
            WHERE karyawan.id = ?;`,
            [id_kry]
        )
    
        return new Promise( function(resolve, reject) {
            database.query(syntaxSQL, function(errorSQL, hasil) {
                if (errorSQL) {
                    throw reject(errorSQL)
                }
                resolve(hasil)
            })
        })
    },



    insert_karyawan: function (req) {
        let syntaxSQL = mysql.format(
            `INSERT INTO karyawan SET ?`,
            [{
                // nama kolom sql: nama form di html
                nama            : req.body.add_nama,
                nik             : req.body.add_nik,
                gender          : req.body.add_gender,
                tanggal_lahir   : req.body.add_tanggal_lahir,
                alamat          : req.body.add_alamat,
                jabatan_id      : req.body.add_jabatan,
                section_id      : req.body.add_departemen,
                agama_id        : req.body.add_agama,
            }]
        )

        return new Promise( function(resolve, reject) {
            database.query(syntaxSQL, function(errorSQL, hasil) {
                if (errorSQL) {
                    throw reject(errorSQL)
                }
                resolve(hasil)
            })
        })
    },



    hapus_1karyawan: function (id_kry) {
        let syntaxSQL = mysql.format(
            `DELETE FROM karyawan 
            WHERE id = ?`,
            [id_kry]
        )

        return new Promise( function(resolve, reject) {
            database.query(syntaxSQL, function(errorSQL, hasil) {
                if (errorSQL) {
                    throw reject(errorSQL)
                }
                resolve(hasil)
            })
        })
    }




}