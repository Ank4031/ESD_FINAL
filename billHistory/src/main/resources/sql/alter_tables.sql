-- Step 2 of 3: unique keys, foreign keys and checks

-- Unique keys
ALTER TABLE students      ADD CONSTRAINT uk_students_roll_number   UNIQUE (roll_number);
ALTER TABLE students      ADD CONSTRAINT uk_students_email         UNIQUE (email);
ALTER TABLE student_bills ADD CONSTRAINT uk_student_bills_pair     UNIQUE (student_id, bill_id);

-- Foreign keys
ALTER TABLE students
    ADD CONSTRAINT fk_students_domain
    FOREIGN KEY (domain) REFERENCES domains (domain_id);

ALTER TABLE student_bills
    ADD CONSTRAINT fk_student_bills_student
    FOREIGN KEY (student_id) REFERENCES students (student_id) ON DELETE CASCADE;

ALTER TABLE student_bills
    ADD CONSTRAINT fk_student_bills_bill
    FOREIGN KEY (bill_id) REFERENCES bills (id) ON DELETE CASCADE;

ALTER TABLE student_payment
    ADD CONSTRAINT fk_student_payment_student
    FOREIGN KEY (student_id) REFERENCES students (student_id) ON DELETE CASCADE;

ALTER TABLE student_payment
    ADD CONSTRAINT fk_student_payment_bill
    FOREIGN KEY (bill_id) REFERENCES bills (id) ON DELETE CASCADE;

-- Checks
ALTER TABLE domains         ADD CONSTRAINT chk_domains_capacity        CHECK (capacity > 0);
ALTER TABLE bills           ADD CONSTRAINT chk_bills_amount            CHECK (amount > 0);
ALTER TABLE bills           ADD CONSTRAINT chk_bills_dates             CHECK (deadline >= bill_date);
ALTER TABLE student_payment ADD CONSTRAINT chk_student_payment_amount  CHECK (amount > 0);

-- Indexes for the lookups used by the API
CREATE INDEX idx_student_bills_student_id   ON student_bills (student_id);
CREATE INDEX idx_student_payment_student_id ON student_payment (student_id);
