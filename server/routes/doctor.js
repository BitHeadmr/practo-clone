import express from "express";
import { body, validationResult } from "express-validator";
import bcrypt from "bcryptjs";
import { query, tx } from "../db.js";

const router = express.Router();

router.get("/getall", async (req, res) => {
  try {
    const doctorsResult = await query(`
      SELECT d.user_id AS id,
             u.first_name,
             u.last_name,
             u.email,
             u.phone,
             u.gender,
             d.registration_number,
             d.experience_years,
             d.about,
             d.consultation_fee_cents,
             c.name AS clinic_name,
             c.city,
             c.state,
             COALESCE(ARRAY_AGG(s.name) FILTER (WHERE s.name IS NOT NULL), '{}') AS specialties
      FROM doctors d
      JOIN users u ON u.id = d.user_id
      LEFT JOIN clinics c ON c.id = d.clinic_id
      LEFT JOIN doctor_specialties ds ON ds.doctor_id = d.user_id
      LEFT JOIN specialties s ON s.id = ds.specialty_id
      GROUP BY d.user_id, u.first_name, u.last_name, u.email, u.phone, u.gender,
               d.registration_number, d.experience_years, d.about, d.consultation_fee_cents,
               c.name, c.city, c.state
      ORDER BY u.first_name
    `);
    res.json(doctorsResult.rows.map(doc=>({
        id:doc.id,
        name:`${doc.first_name} ${doc.last_name}`,
        specialities:doc.specialties,
        location:doc.city || "",
        about:doc.about,
        fee:doc.consultation_fee_cents,
        rating:doc.rating,
        reviewCount:doc.review_count
    })))
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: error, message: "Something went wrong" });
  }
});
export default router;
