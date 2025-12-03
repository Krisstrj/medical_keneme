-- Insert Sample Users
INSERT INTO users (id, email, password_hash, first_name, last_name, user_type, phone, date_of_birth, gender, city, state, country) VALUES
('user-123', 'john@example.com', '$2b$10$demo_hash_1', 'John', 'Doe', 'patient', '+1-555-0001', '1985-05-15', 'M', 'New York', 'NY', 'USA'),
('user-456', 'jane@example.com', '$2b$10$demo_hash_2', 'Jane', 'Smith', 'patient', '+1-555-0002', '1990-08-22', 'F', 'Los Angeles', 'CA', 'USA'),
('doc-1', 'sarah@hospital.com', '$2b$10$demo_hash_3', 'Sarah', 'Johnson', 'doctor', '+1-555-0101', '1975-03-10', 'F', 'New York', 'NY', 'USA'),
('doc-2', 'michael@hospital.com', '$2b$10$demo_hash_4', 'Michael', 'Chen', 'doctor', '+1-555-0102', '1978-07-18', 'M', 'Boston', 'MA', 'USA'),
('doc-3', 'emily@hospital.com', '$2b$10$demo_hash_5', 'Emily', 'Rodriguez', 'doctor', '+1-555-0103', '1982-11-25', 'F', 'Los Angeles', 'CA', 'USA');

-- Insert Sample Doctors
INSERT INTO doctors (id, user_id, specialty, license_number, hospital_name, department, experience_years, status) VALUES
('doc-profile-1', 'doc-1', 'Cardiology', 'LIC-001234', 'Central Hospital', 'Cardiology', 15, 'active'),
('doc-profile-2', 'doc-2', 'Neurology', 'LIC-005678', 'Central Hospital', 'Neurology', 12, 'active'),
('doc-profile-3', 'doc-3', 'General Practice', 'LIC-009012', 'Central Hospital', 'General Medicine', 10, 'active');

-- Insert Sample Appointments
INSERT INTO appointments (id, patient_id, doctor_id, appointment_date, status, notes) VALUES
('apt-1', 'user-123', 'doc-profile-1', DATE_ADD(NOW(), INTERVAL 5 DAY), 'confirmed', 'Annual checkup'),
('apt-2', 'user-123', 'doc-profile-2', DATE_ADD(NOW(), INTERVAL 12 DAY), 'confirmed', 'Follow-up consultation'),
('apt-3', 'user-456', 'doc-profile-3', DATE_ADD(NOW(), INTERVAL 8 DAY), 'confirmed', 'General checkup');

-- Insert Sample Medical Records
INSERT INTO medical_records (id, patient_id, doctor_id, record_type, title, description, record_date) VALUES
('rec-1', 'user-123', 'doc-profile-1', 'diagnosis', 'Regular Checkup', 'All vitals normal', DATE_SUB(NOW(), INTERVAL 30 DAY)),
('rec-2', 'user-123', 'doc-profile-1', 'prescription', 'Vitamin D Prescription', 'Vitamin D 1000IU daily', DATE_SUB(NOW(), INTERVAL 15 DAY)),
('rec-3', 'user-456', 'doc-profile-3', 'visit_summary', 'Recent Visit', 'Routine examination completed', DATE_SUB(NOW(), INTERVAL 7 DAY));
