-- Step 3 of 3: sample data
-- Replace student.one@example.com with the Google account you use for the STUDENT login.
-- (The ADMIN account is set in application.properties -> app.admin-emails)

INSERT INTO students (roll_number, name, email, domain) VALUES
    ('IMT2020001', 'Student One', 'student.one@example.com', 'iMTech CSE'),
    ('MT2020045',  'Ravi Kumar',  'ravi.kumar@example.com',  'MTech CSE');

-- IMT2020001: bill 1 fully paid in 2 instalments, bill 2 partly paid, bill 3 unpaid
INSERT INTO bills (student_id, description, amount, due_date) VALUES
    (1, 'Tuition Fee - Semester 1', 150000.00, '2026-08-01'),
    (1, 'Hostel Fee - Semester 1',   60000.00, '2026-08-15'),
    (1, 'Mess Fee - December',        5500.00, '2026-12-31'),
    (2, 'Tuition Fee - Semester 1', 120000.00, '2026-08-01');

INSERT INTO bill_payments (bill_id, amount, payment_date) VALUES
    (1,  75000.00, '2026-07-10'),
    (1,  75000.00, '2026-07-28'),
    (2,  30000.00, '2026-07-12'),
    (4, 120000.00, '2026-07-20');
