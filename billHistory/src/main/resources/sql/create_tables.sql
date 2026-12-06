-- Academic ERP - 6.3 Student View Bill History (PostgreSQL)
-- Step 1 of 3: tables (keys and constraints are added in alter_tables.sql)

DROP TABLE IF EXISTS bill_payments CASCADE;
DROP TABLE IF EXISTS bills CASCADE;
DROP TABLE IF EXISTS students CASCADE;

CREATE TABLE students (
    student_id  BIGSERIAL    PRIMARY KEY,
    roll_number VARCHAR(20)  NOT NULL,
    name        VARCHAR(100) NOT NULL,
    email       VARCHAR(100) NOT NULL,
    domain      VARCHAR(50)  NOT NULL
);

CREATE TABLE bills (
    bill_id     BIGSERIAL     PRIMARY KEY,
    student_id  BIGINT        NOT NULL,
    description VARCHAR(100)  NOT NULL,
    amount      NUMERIC(10,2) NOT NULL,
    due_date    DATE          NOT NULL
);

CREATE TABLE bill_payments (
    payment_id   BIGSERIAL     PRIMARY KEY,
    bill_id      BIGINT        NOT NULL,
    amount       NUMERIC(10,2) NOT NULL,
    payment_date DATE          NOT NULL
);
