const db = require("../db/connection");

/************************** USANDO QUERY PARAMS **************************/
//usado no select

function listTracks(req, res) {

    //limit passado entre {} -> Se chama Destructuring
    //é igual à: let limit = req.query.limit;
    //let { limit } = req.query;     
    //if (!limit) limit = 10;

    const rawLimit = req.query.limit;
    const limit = rawLimit === undefined ? 10 : parseInt(rawLimit, 10);

    //Sempre vem de req.query como string, precisamos converte para numero para o SQL usar
    //limit = Number(limit);

    if (!Number.isInteger(limit) || limit <= 0 || limit > 200) {
        return res.status(400).json({
            error: "Parâmetro 'limit' inválido. Use um inteiro entre 1 e 200",
            received: rawLimit,
        });
    }

    //-------- genreId ---------------
    const rawGenreId = req.query.genreId;

    let genreId;

    if(rawGenreId !== undefined) {
        genreId = parseInt(rawGenreId, 10);
    

        if (!Number.isInteger(genreId) || genreId <= 0) {
            return res.status(400).json({
                error: "Parâmetro 'genreId' inválido. Use um inteiro positivo.",
                received: rawGenreId
            });
        }
    }

    let sql = 
    `
        SELECT
            t.TrackId,
            t.Name   AS TrackName,
            al.Title AS AlbumTitle,
            ar.Name  AS ArtistName,
            g.Name   AS GenreName
        FROM Track t
        JOIN Album  al ON t.AlbumId = al.AlbumId
        JOIN Artist ar ON al.ArtistId = ar.ArtistId
        LEFT JOIN Genre g ON t.GenreId = g.GenreId
    `;

    const params = [];

    if (genreId !== undefined) {
        sql += ` WHERE t.genreId = ?`;
        params.push(genreId);
    }

    sql += ` LIMIT ?`
    params.push(limit)

    //bd.all -> executa a query de fato como passamos
    db.all(sql, params, (err, rows) => {
        if(err) {
            return res.status(500).json({
                error: "Erro ao buscar tracks",
                details: err.message,
            });
        };
        res.json({
            meta: {
                limit,
                genreId: genreId ?? null,
                count: rows.length,
            },
            data: rows
        });
    });
}

/************************** USANDO ROUTE PARAMS **************************/
//usado na url

function getTrackById(req, res) {

    const { id } = req.params;

    const trackId = parseInt(id, 10);

    if (!Number.isInteger(trackId) || trackId <= 0) {
        return res.status(400).json({
            error: "ID inválido. Use um inteiro e positivo.",
        });
    }

    let sql = 
    `
        SELECT
            t.TrackId,
            t.Name   AS TrackName,
            al.Title AS AlbumTitle,
            ar.Name  AS ArtistName,
            g.Name   AS GenreName
        FROM Track t
        JOIN Album  al ON t.AlbumId = al.AlbumId
        JOIN Artist ar ON al.ArtistId = ar.ArtistId
        LEFT JOIN Genre g ON t.GenreId = g.GenreId
        WHERE t.TrackId = ?;
    `

    db.get(sql, [trackId], (err, row) => {
        if (err) {
            return res.status(500).json({
                error: "Erro ao buscar track",
                details: err.message
            });
        }

        if (!row) {
            return res.status(404).json({
                error: "Track não encontrada",
            });
        }
        res.json(row);
    });
}

//exporta o modulo para poder ser acessado em outras instâncias
module.exports = { listTracks, getTrackById };



