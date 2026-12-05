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
    ambilDepartemen: function () {
        let syntaxSQL = mysql.format(
            `SELECT * FROM departemen`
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