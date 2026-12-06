-- Step 2 of 3: unique keys, foreign keys and checks

ALTER TABLE students ADD CONSTRAINT uk_students_roll_number UNIQUE (roll_number);
ALTER TABLE students ADD CONSTRAINT uk_students_email       UNIQUE (email);

ALTER TABLE bills
    ADD CONSTRAINT fk_bills_student
    FOREIGN KEY (student_id) REFERENCES students (student_id) ON DELETE CASCADE;

ALTER TABLE bill_payments
    ADD CONSTRAINT fk_bill_payments_bill
    FOREIGN KEY (bill_id) REFERENCES bills (bill_id) ON DELETE CASCADE;

ALTER TABLE bills         ADD CONSTRAINT chk_bills_amount         CHECK (amount > 0);
ALTER TABLE bill_payments ADD CONSTRAINT chk_bill_payments_amount CHECK (amount > 0);
