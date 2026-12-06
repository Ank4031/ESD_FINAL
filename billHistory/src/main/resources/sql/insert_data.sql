-- Step 3 of 3: sample data
-- Replace student.one@example.com with the Google account you use for the STUDENT login.
-- (The ADMIN account is set in secrets.properties -> app.admin-emails)

INSERT INTO domains (program, batch, capacity, qualification) VALUES
    ('iMTech CSE', '2020', 120, '12th with Physics and Mathematics'),
    ('iMTech ECE', '2020',  60, '12th with Physics and Mathematics'),
    ('MTech CSE',  '2020', 100, 'B.Tech/B.E. with valid GATE score');

INSERT INTO students (roll_number, first_name, last_name, email, photograph_path, domain) VALUES
    ('IMT2020001', 'Student', 'One',   'student.one@example.com', '/uploads/photos/IMT2020001.jpg', 1),
    ('MT2020045',  'Ravi',    'Kumar', 'ravi.kumar@example.com',  '/uploads/photos/MT2020045.jpg',  3);

-- A bill is defined once and can be assigned to many students
INSERT INTO bills (description, amount, bill_date, deadline) VALUES
    ('Tuition Fee - Semester 1 (iMTech)', 150000.00, '2026-07-01', '2026-08-01'),  -- 1
    ('Hostel Fee - Semester 1',            60000.00, '2026-07-01', '2026-08-15'),  -- 2 shared
    ('Mess Fee - December',                 5500.00, '2026-12-01', '2026-12-31'),  -- 3 shared
    ('Library Fee - 2026',                  2000.00, '2026-07-01', '2026-07-31'),  -- 4
    ('Exam Fee - Semester 1',               3500.00, '2026-10-01', '2026-11-20'),  -- 5
    ('Tuition Fee - Semester 2 (iMTech)', 150000.00, '2026-12-01', '2027-01-15'),  -- 6
    ('Gymkhana Fee - 2026',                 1500.00, '2026-09-01', '2026-09-30'),  -- 7
    ('Tuition Fee - Semester 1 (MTech)',  120000.00, '2026-07-01', '2026-08-01');  -- 8

INSERT INTO student_bills (student_id, bill_id) VALUES
    (1, 1), (1, 2), (1, 3), (1, 4), (1, 5), (1, 6), (1, 7),
    (2, 2), (2, 3), (2, 8);

-- IMT2020001: bills 1, 4, 5 fully paid (5 in three instalments); 2 and 6 partly paid; 3 and 7 unpaid
-- MT2020045:  bills 2 and 8 fully paid; 3 unpaid
INSERT INTO student_payment (student_id, description, amount, payment_date, bill_id) VALUES
    (1, 'Instalment 1',  75000.00, '2026-07-10', 1),
    (1, 'Instalment 2',  75000.00, '2026-07-28', 1),
    (1, 'Instalment 1',  30000.00, '2026-07-12', 2),
    (1, 'Instalment 2',  15000.00, '2026-09-10', 2),
    (1, 'Full payment',   2000.00, '2026-07-15', 4),
    (1, 'Instalment 1',   1000.00, '2026-10-05', 5),
    (1, 'Instalment 2',   1000.00, '2026-10-25', 5),
    (1, 'Instalment 3',   1500.00, '2026-11-15', 5),
    (1, 'Instalment 1',  50000.00, '2026-12-02', 6),
    (2, 'Full payment',  60000.00, '2026-07-20', 2),
    (2, 'Full payment', 120000.00, '2026-07-20', 8);
