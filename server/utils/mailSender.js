const nodemailer = require("nodemailer");

// Send an email using configured SMTP transporter
const mailSender = async (email, title, body) => {
  try {
    // Create SMTP transporter from environment credentials
    let transporter = nodemailer.createTransport({
      host: process.env.MAIL_HOST,
      auth: {
        user: process.env.MAIL_USER,
        pass: process.env.MAIL_PASS,
      },
    });

    // Send email with HTML body
    let info = await transporter.sendMail({
      from: "StudyNotion || CodeHelp - by Babbar",
      to: `${email}`,
      subject: `${title}`,
      html: `${body}`,
    });
    console.log(info);
    return info;
  } catch (error) {
    console.log(error.message);
  }
};

module.exports = mailSender;
