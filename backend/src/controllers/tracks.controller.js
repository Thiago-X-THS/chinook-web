// function listTracks(req, res) {
//     res.json({
//         message: "Controller de tracks funcionando",
//     });
// };

// module.exports = { listTracks };

/******************************************************************************/

const db = require("../db/connection");

function listTracks(req, res) {
    const sql = 
    `
        SELECT
            T.TrackId,
            T.Name AS TrackName
        FROM Track T
        LIMIT 10;
    `;

    //bd.all -> executa a query de fato como passamos
    db.all(sql, [], (err, rows) => {
        if(err) {
            return res.status(500).json({
                error: "Erro ao buscar tracks",
                details: err.message,
            });
        };
        
        res.json(rows);
    });
}

module.exports = { listTracks };

