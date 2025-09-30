-- Specialties
INSERT INTO specialties (name) VALUES
 ('Dentist'),
 ('Dermatologist'),
 ('Pediatrician'),
 ('Cardiologist')
ON CONFLICT DO NOTHING;

-- Admin (bcrypt hash of "password")
INSERT INTO users (role,email,phone,password_hash,first_name,last_name)
VALUES
 ('admin','admin@demo.com','9999999999',
  '$2b$10$BoOptprUjXckXVMIzV8RpOjIkfW1rQ5IIzzPcTTwe1M6qz/jWoqCy',
  'Site','Admin');

-- Clinic
INSERT INTO clinics (name,description,phone,email,address_line1,city,state,pincode,latitude,longitude)
VALUES
 ('Sunrise Clinic','Multi-specialty clinic','8888888888','info@sunrise.example',
  'MG Road','Bengaluru','Karnataka','560001',12.9716,77.5946);
  
-- Doctors & Patients (password = "password")
WITH pwd AS (
  SELECT '$2b$10$BoOptprUjXckXVMIzV8RpOjIkfW1rQ5IIzzPcTTwe1M6qz/jWoqCy'::TEXT AS ph
)
INSERT INTO users (role, email, phone, password_hash, first_name, last_name, gender)
SELECT role::user_role, email, phone, ph, fn, ln, g
FROM pwd, (
  VALUES
    ('doctor','doc1@demo.com','9000000001','Asha','Nair','female'),
    ('doctor','doc2@demo.com','9000000002','Rohit','Mehta','male'),
    ('patient','pat1@demo.com','9111111111','Priya','Sharma','female'),
    ('patient','pat2@demo.com','9222222222','Arjun','Verma','male')
) AS v(role,email,phone,fn,ln,g);

-- Doctors table
INSERT INTO doctors (user_id, registration_number, experience_years, about, consultation_fee_cents, clinic_id)
SELECT u.id, 'KA-12345', 8, 'General dentist with 8 years experience', 50000,
       (SELECT id FROM clinics WHERE name='Sunrise Clinic')
FROM users u WHERE u.email='doc1@demo.com';

INSERT INTO doctors (user_id, registration_number, experience_years, about, consultation_fee_cents, clinic_id)
SELECT u.id, 'KA-67890', 12, 'Dermatologist specializing in acne and aesthetics', 80000,
       (SELECT id FROM clinics WHERE name='Sunrise Clinic')
FROM users u WHERE u.email='doc2@demo.com';

-- Specialties
INSERT INTO doctor_specialties (doctor_id, specialty_id)
SELECT d.user_id, s.id
FROM doctors d
JOIN specialties s ON s.name='Dentist'
JOIN users u ON u.id=d.user_id
WHERE u.email='doc1@demo.com';

INSERT INTO doctor_specialties (doctor_id, specialty_id)
SELECT d.user_id, s.id
FROM doctors d
JOIN specialties s ON s.name='Dermatologist'
JOIN users u ON u.id=d.user_id
WHERE u.email='doc2@demo.com';

-- Schedules
INSERT INTO doctor_schedules (doctor_id, weekday, start_time, end_time, slot_minutes)
SELECT d.user_id, 1, '10:00','13:00',15
FROM doctors d JOIN users u ON u.id=d.user_id WHERE u.email='doc1@demo.com';

INSERT INTO doctor_schedules (doctor_id, weekday, start_time, end_time, slot_minutes)
SELECT d.user_id, 3, '14:00','17:00',15
FROM doctors d JOIN users u ON u.id=d.user_id WHERE u.email='doc1@demo.com';

INSERT INTO doctor_schedules (doctor_id, weekday, start_time, end_time, slot_minutes)
SELECT d.user_id, 2, '10:00','16:00',20
FROM doctors d JOIN users u ON u.id=d.user_id WHERE u.email='doc2@demo.com';

-- Sample Appointments
INSERT INTO appointments (patient_id, doctor_id, clinic_id, appointment_date, status)
SELECT p.id, d.user_id, c.id, NOW() + INTERVAL '1 day', 'confirmed'
FROM users p
JOIN users du ON du.email='doc1@demo.com'
JOIN doctors d ON d.user_id=du.id
JOIN clinics c ON c.name='Sunrise Clinic'
WHERE p.email='pat1@demo.com';

INSERT INTO appointments (patient_id, doctor_id, clinic_id, appointment_date, status)
SELECT p.id, d.user_id, c.id, NOW() + INTERVAL '2 day', 'pending'
FROM users p
JOIN users du ON du.email='doc2@demo.com'
JOIN doctors d ON d.user_id=du.id
JOIN clinics c ON c.name='Sunrise Clinic'
WHERE p.email='pat2@demo.com';