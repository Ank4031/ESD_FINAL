-- Academic ERP - 6.3 Student View Bill History (PostgreSQL)
-- Step 1 of 3: tables (keys and constraints are added in alter_tables.sql)
-- Table and column names follow the Academic-ERP reference schema.

DROP TABLE IF EXISTS student_payment CASCADE;
DROP TABLE IF EXISTS student_bills CASCADE;
DROP TABLE IF EXISTS bills CASCADE;
DROP TABLE IF EXISTS students CASCADE;
DROP TABLE IF EXISTS domains CASCADE;

CREATE TABLE domains (
    domain_id     BIGSERIAL    PRIMARY KEY,
    program       VARCHAR(50)  NOT NULL,
    batch         VARCHAR(10)  NOT NULL,
    capacity      INTEGER      NOT NULL,
    qualification VARCHAR(100)
);

CREATE TABLE students (
    student_id      BIGSERIAL    PRIMARY KEY,
    roll_number     VARCHAR(20)  NOT NULL,
    first_name      VARCHAR(50)  NOT NULL,
    last_name       VARCHAR(50),
    email           VARCHAR(100) NOT NULL,
    photograph_path VARCHAR(255),
    domain          BIGINT       NOT NULL
);

CREATE TABLE bills (
    id          BIGSERIAL     PRIMARY KEY,
    description VARCHAR(100)  NOT NULL,
    amount      NUMERIC(10,2) NOT NULL,
    bill_date   DATE          NOT NULL,
    deadline    DATE          NOT NULL
);

CREATE TABLE student_bills (
    id         BIGSERIAL PRIMARY KEY,
    student_id BIGINT    NOT NULL,
    bill_id    BIGINT    NOT NULL
);

CREATE TABLE student_payment (
    id           BIGSERIAL     PRIMARY KEY,
    student_id   BIGINT        NOT NULL,
    description  VARCHAR(255),
    amount       NUMERIC(10,2) NOT NULL,
    payment_date DATE          NOT NULL,
    bill_id      BIGINT        NOT NULL
);
