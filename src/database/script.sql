CREATE DATABASE gymTECH;
USE gymTECH;

CREATE TABLE user (
id INT PRIMARY KEY AUTO_INCREMENT,
name VARCHAR(45) NOT NULL,
email VARCHAR(100) NOT NULL UNIQUE,
password VARCHAR(45) NOT NULL
);

CREATE TABLE workout_note (
id INT PRIMARY KEY AUTO_INCREMENT,
name VARCHAR(45) NOT NULL,
muscle_group VARCHAR(45) NOT NULL,
CONSTRAINT ch_muscle_group CHECK(muscle_group IN ('Peito', 'Costas', 'Ombros', 'Pernas', 'Biceps', 'Triceps')),
sets INT NOT NULL,
workout_date DATE NOT NULL,
fk_user INT,
CONSTRAINT fk_user_note FOREIGN KEY (fk_user) REFERENCES user(id)
);

-- View para calcular quantidade de dias que cada usuário treinou
CREATE VIEW vw_monthly_frequency AS
SELECT
    fk_user AS userId,
    YEAR(workout_date) AS referenceYear,
    MONTH(workout_date) AS referenceMonth,
    COUNT(DISTINCT workout_date) AS trainedDays
FROM workout_note
WHERE workout_date <= CURRENT_DATE()
GROUP BY
    fk_user,
    YEAR(workout_date),
    MONTH(workout_date);