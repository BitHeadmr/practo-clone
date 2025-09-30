import express from "express";
import { body, validationResult } from "express-validator";
import bcrypt from "bcryptjs";
import { query, tx } from "../db.js";

const router = express.Router();

router.post(
  "/register",
  body("role").isIn(["patient", "doctor"]),
  body("email").isEmail(),
  body("password").notEmpty(),
  body("first_name").notEmpty(),
  body("last_name").notEmpty(),
  async (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }
    const {
      role,
      email,
      password,
      firstName,
      lastName,
      phone,
      gender,
      registrationNumber,
      experienceYears,
      about,
      consultationFee,
      specialties,
    } = req.body;
    const hash = await bcrypt.hash(password, 10);
    try {
      const result = await tx(async (client) => {
        const { rows } = await client.query(
          `INSERT INTO users ( role,email,phone,password_hash,first_name,last_name,gender)
          VALUES ($1,$2,$3,$4,$5)
          RETURNING id role first_name,last_name`,
          [
            role,
            email,
            phone ?? null,
            hash,
            firstName,
            lastName,
            gender ?? null,
          ]
        );
        const user = rows[0];
        if (role === "doctor") {
          const { rows: doctorRows } = await client.query(
            `INSERT INTO doctos ( user_id,registration_number,about,consultation_fee_cents)
          VALUES ($1,$2,$3,$4,$5)
          RETURNING id`,
            [
              user.id,
              registrationNumber ?? null,
              experienceYears ?? 0,
              about ?? null,
              consultationFee ? Math.round(consultationFee) * 100 : 0,
            ]
          );
          const doctor = doctorRows[0];
          if (Array.isArray(specialties) && specialties.length > 0) {
            for (const spec of specialties) {
              await client.query(
                `INSERT INTO doctor_specialties (doctor_id, specialty_id) VALUES ($1,$2)`,
                [doctor.id, spec]
              );
            }
          }
          return user;
        }
      });
      res.status(201).json({ user: result });
    } catch (error) {
      console.error(error);
      res.status(500).json({ error: error, message: "Registration failed" });
    }
  }
);

router.post(
  "/login",
  body("email").isEmail(),
  body("password").isString(),
  async (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }
    const { email, password } = req.body;
    const { rows } = await query(`SELECT * FROM users WHERE email=$1`, [email]);
    const user = rows[0];
    if (!user) return res.status(401).json({ error: "User not Found" });
    const ok = await bcrypt.compare(password, user.password_hash);
    if (!ok) return res.status(401).json({ error: "Invalid credentials" });
    res.json({ user: user });
  }
);
router.get("/:id", async (req, res) => {
  const { id } = req.params;
  try {
    const userresult = await query(
      `SELECT id, role,email,first_name, last_name,gender,created_at,phone FROM users WHERE id =$1`,
      [id]
    );
    if (userresult.rows.length === 0) {
      return res.status(401).json({ error: "User not Found" });
    }
    const user = userresult.rows[0];
    if (user.role === "doctor") {
      const doctorResult = await query(
        `SELECT d.*,
                c.*
         FROM doctors d
         LEFT JOIN clinics c ON d.clinic_id = c.id
         WHERE d.user_id = $1`,
        [id]
      );

      const specialtiesResult = await query(
        `SELECT s.id, s.name
         FROM doctor_specialties ds
         JOIN specialties s ON s.id = ds.specialty_id
         WHERE ds.doctor_id = $1`,
        [id]
      );

      const schedulesResult = await query(
        `SELECT id, weekday, start_time, end_time, slot_minutes
         FROM doctor_schedules
         WHERE doctor_id = $1
         ORDER BY weekday, start_time`,
        [id]
      );

      const appointmentsResult = await query(
        `SELECT a.id, a.appointment_date, a.status,
                p.id AS patient_id, p.first_name AS patient_first_name, p.last_name AS patient_last_name
         FROM appointments a
         JOIN users p ON p.id = a.patient_id
         WHERE a.doctor_id = $1
         ORDER BY a.appointment_date DESC`,
        [id]
      );
      return res.json({
        ...user,
        doctor: doctorResult.rows[0] || null,
        specialties: specialtiesResult.rows,
        schedules: schedulesResult.rows,
        appointments: appointmentsResult.rows,
      });
    } else if (user.role === "patient") {
      const appointmentsResult = await query(
        `
          SELECT a.id,
          a.appointment_date,
          a.status,
          d.*,  
          (du.first_name || ' ' || du.last_name) AS doctor_name, 
          c.*, 
         COALESCE(ARRAY_AGG(s.name) FILTER (WHERE s.name IS NOT NULL), '{}') AS specialties
          FROM appointments a
          JOIN doctors d ON d.user_id = a.doctor_id
          JOIN users du ON du.id = d.user_id
          LEFT JOIN clinics c ON d.clinic_id = c.id
          LEFT JOIN doctor_specialties ds ON ds.doctor_id = d.user_id
          LEFT JOIN specialties s ON s.id = ds.specialty_id
          WHERE a.patient_id = $1
          GROUP BY a.id, a.appointment_date, a.status, d.user_id,
                  du.first_name, du.last_name,
                  c.id, c.name, c.city, c.state
          ORDER BY a.appointment_date DESC
          `,
        [id]
      );

      return res.json({
        ...user,
        appointments: appointmentsResult.rows,
      });
    }
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: error, message: "Something went wrong" });
  }
});
export default router;
