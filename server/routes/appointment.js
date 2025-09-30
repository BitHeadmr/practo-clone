import express from "express";
import { body, validationResult } from "express-validator";
import bcrypt from "bcryptjs";
import { query, tx } from "../db.js";

const router = express.Router();

router.post("/", async (req, res) => {
  try {
    const { patient_id, doctor_id, clinic_id, appointment_date } = req.body;
    const result = await query(
      `INSERT INTO appointments (patient_id, doctor_id, clinic_id, appointment_date) VALUES ($1,$2,$3,$4) RETURNING *`,
      [patient_id, doctor_id, clinic_id, appointment_date]
    );
    return res.json(result.rows[0]);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: error, message: "Something went wrong" });
  }
});

export default router;
