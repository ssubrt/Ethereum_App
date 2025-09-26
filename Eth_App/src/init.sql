CREATE TABLE IF NOT EXISTS users (
    id  SERIAL PRIMARY KEY,
    userName VARCHAR(255),
    passwordHash VARCHAR(255) NOT NULL,
    depositAddress VARCHAR(255)  NOT NULL ,
    privateKey VARCHAR(255) NOT NULL ,
    balance INT NOT NULL DEFAULT 0
);