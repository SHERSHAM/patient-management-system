-- Departments
CREATE TABLE IF NOT EXISTS public.departments (
  id TEXT PRIMARY KEY,
  department_name TEXT NOT NULL,
  location TEXT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Doctors
CREATE TABLE IF NOT EXISTS public.doctors (
  id TEXT PRIMARY KEY,
  name TEXT NOT NULL,
  specialization TEXT,
  phone_number TEXT,
  department_id TEXT REFERENCES public.departments(id) ON DELETE SET NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Patients
CREATE TABLE IF NOT EXISTS public.patients (
  id TEXT PRIMARY KEY,
  name TEXT NOT NULL,
  age INTEGER,
  gender TEXT,
  phone_number TEXT,
  address TEXT,
  blood_group TEXT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Appointments
CREATE TABLE IF NOT EXISTS public.appointments (
  id TEXT PRIMARY KEY,
  appointment_date DATE NOT NULL,
  appointment_time TIME NOT NULL,
  patient_id TEXT REFERENCES public.patients(id) ON DELETE CASCADE NOT NULL,
  doctor_id TEXT REFERENCES public.doctors(id) ON DELETE CASCADE NOT NULL,
  status TEXT NOT NULL DEFAULT 'scheduled',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Medical Records
CREATE TABLE IF NOT EXISTS public.medical_records (
  id TEXT PRIMARY KEY,
  diagnosis TEXT NOT NULL,
  treatment TEXT,
  record_date DATE NOT NULL DEFAULT CURRENT_DATE,
  patient_id TEXT REFERENCES public.patients(id) ON DELETE CASCADE NOT NULL,
  doctor_id TEXT REFERENCES public.doctors(id) ON DELETE CASCADE NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Medicines
CREATE TABLE IF NOT EXISTS public.medicines (
  id TEXT PRIMARY KEY,
  medicine_name TEXT NOT NULL,
  cost NUMERIC(10,2) NOT NULL DEFAULT 0,
  expiry_date DATE,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Billing
CREATE TABLE IF NOT EXISTS public.billing (
  id TEXT PRIMARY KEY,
  amount NUMERIC(10,2) NOT NULL,
  payment_status TEXT NOT NULL DEFAULT 'pending',
  payment_date DATE,
  patient_id TEXT REFERENCES public.patients(id) ON DELETE CASCADE NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
