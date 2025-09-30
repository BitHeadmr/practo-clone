import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import { query } from "./db.js";
import authroutes from "./routes/auth.js";
import doctorroutes from "./routes/doctor.js";
import appointments from "./routes/appointment.js";
const app = express();

app.use(express.json());
app.use(cors());
dotenv.config();

app.use("/auth", authroutes);
app.use("/doctor", doctorroutes);
app.use("/appointment", appointments);
app.get("/db-test", async (req, res) => {
  try {
    const { rows } = await query("SELECT NOW()");
    console.log("✅ PostgreSQL connected. Current time:", rows[0].now);
    res.json({ message: "DB connected!", time: rows[0].now });
  } catch (err) {
    console.error("❌ Database connection failed:", err);
    res.status(500).json({ error: "Database not connected" });
  }
});

app.get("/data", async (req, res) => {
  try {
    const users = await query(
      "SELECT id, role, email, first_name, last_name,gender ,phone FROM users ORDER BY created_at"
    );
    const clinics = await query(
      "SELECT id, name, city, state FROM clinics ORDER BY created_at"
    );
    const doctors = await query(`
      SELECT d.user_id AS id,
             u.first_name, u.last_name, u.email,
             d.registration_number, d.experience_years,d.about,
             d.consultation_fee_cents,
             c.name AS clinic
      FROM doctors d
      JOIN users u ON u.id = d.user_id
      LEFT JOIN clinics c ON c.id = d.clinic_id
      ORDER BY u.first_name
    `);
    const specialties = await query("SELECT * FROM specialties ORDER BY id");
    const docSpecials = await query(`
      SELECT u.email AS doctor_email, s.name AS specialty
      FROM doctor_specialties ds
      JOIN doctors d   ON ds.doctor_id = d.user_id
      JOIN users u     ON u.id = d.user_id
      JOIN specialties s ON s.id = ds.specialty_id
      ORDER BY u.email
    `);
    const schedules = await query(`
      SELECT u.email AS doctor_email, weekday, start_time, end_time, slot_minutes
      FROM doctor_schedules sch
      JOIN doctors d ON sch.doctor_id = d.user_id
      JOIN users u   ON u.id = d.user_id
      ORDER BY u.email, weekday
    `);
    const appointments = await query(`
      SELECT a.id, a.appointment_date, a.status,
             p.first_name AS patient_first_name, p.last_name AS patient_last_name, p.email AS patient_email,
             duser.first_name AS doctor_first_name, duser.last_name AS doctor_last_name, duser.email AS doctor_email,
             c.name AS clinic_name, c.city, c.state
      FROM appointments a
      JOIN users p       ON p.id = a.patient_id
      JOIN doctors d     ON d.user_id = a.doctor_id
      JOIN users duser   ON duser.id = d.user_id
      LEFT JOIN clinics c ON c.id = a.clinic_id
      ORDER BY a.appointment_date DESC
    `);
    res.json({
      users: users.rows,
      clinics: clinics.rows,
      doctors: doctors.rows,
      specialties: specialties.rows,
      docSpecials: docSpecials.rows,
      schedules: schedules.rows,
      appointments: appointments.rows,
    });
  } catch (error) {
    console.error("❌ Seomthing went wrong", err);
    res.status(500).json({ error: error });
  }
});

const PORT = process.env.PORT || 4000;

app.use((req, res) => res.status(404).json({ error: "Not Found" }));

app.use((err, req, res, next) => {
  console.error(err);
  res.status(500).json({ error: "Server error" });
});

app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
});
export default app;
