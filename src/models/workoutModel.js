var database = require("../database/config");
var mysql = require("mysql2");

// Registrar treino
function register(userId, name, muscleGroup, sets, date) {
    var sql = `
        INSERT INTO workout_note
            (name, muscle_group, sets, workout_date, fk_user)
        VALUES (?, ?, ?, ?, ?);
    `;

    return database.executar(
        mysql.format(sql, [name, muscleGroup, sets, date, userId])
    );
}

// Listar historico de treinos
function list(userId) {
    var sql = `
        SELECT
            id,
            name,
            muscle_group AS muscleGroup,
            sets,
            DATE_FORMAT(workout_date, '%Y-%m-%d') AS date
        FROM workout_note
        WHERE fk_user = ?
        ORDER BY workout_date DESC, id DESC;
    `;

    return database.executar(mysql.format(sql, [userId]));
}

// Consulta a VIEW para obter a quantidade de dias treinados pelo usuário no mês selecionado.
function getMonthlyFrequency(userId, referenceYear, referenceMonth) {
    var sql = `
        SELECT trainedDays
        FROM vw_monthly_frequency
        WHERE userId = ?
          AND referenceYear = ?
          AND referenceMonth = ?;
    `;

    return database.executar(
        mysql.format(sql, [userId, referenceYear, referenceMonth])
    );
}

// Editar treino
function update(userId, workoutId, name, muscleGroup, sets, date) {
    var sql = `
        UPDATE workout_note
        SET name = ?, muscle_group = ?, sets = ?, workout_date = ?
        WHERE id = ? AND fk_user = ?;
    `;

    return database.executar(
        mysql.format(sql, [name, muscleGroup, sets, date, workoutId, userId])
    );
}

// Remover treino
function remove(userId, workoutId) {
    var sql = `
        DELETE FROM workout_note
        WHERE id = ? AND fk_user = ?;
    `;

    return database.executar(mysql.format(sql, [workoutId, userId]));
}

module.exports = {
    register,
    list,
    getMonthlyFrequency,
    update,
    remove
};
