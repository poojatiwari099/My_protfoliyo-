import { validationResult } from "express-validator";
import Contact from "../models/Contact.js";
import { sendContactEmail } from "../config/mailer.js";

export const createContact = async (req, res, next) => {
  try {
    const errors = validationResult(req);

    if (!errors.isEmpty()) {
      return res.status(400).json({
        success: false,
        errors: errors.array().map((err) => ({
          field: err.path,
          message: err.msg,
        })),
      });
    }

    const { name, email, message } = req.body;

    await Contact.create({ name, email, message });

    try {
      await sendContactEmail({ name, email, message });
    } catch (mailError) {
      console.error("Contact email failed:", mailError.message);
    }

    return res.status(201).json({
      success: true,
      message: "Message received",
    });
  } catch (error) {
    next(error);
  }
};
