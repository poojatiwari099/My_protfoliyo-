import nodemailer from "nodemailer";

const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS,
  },
});

transporter.verify((error) => {
  if (error) {
    console.error("Email transporter verify failed:", error.message);
  } else {
    console.log("Email transporter ready");
  }
});

export async function sendContactEmail({ name, email, message }) {
  const user = process.env.EMAIL_USER;
  const receiver = process.env.CONTACT_RECEIVER;

  if (!user || !process.env.EMAIL_PASS || !receiver) {
    throw new Error(
      "EMAIL_USER, EMAIL_PASS, or CONTACT_RECEIVER is missing in .env"
    );
  }

  await transporter.sendMail({
    from: `"Portfolio Contact" <${user}>`,
    to: receiver,
    replyTo: email,
    subject: `New portfolio message from ${name}`,
    text: [
      `Name: ${name}`,
      `Email: ${email}`,
      "",
      "Message:",
      message,
    ].join("\n"),
  });
}
