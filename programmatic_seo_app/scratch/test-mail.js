const nodemailer = require('nodemailer');

async function testMail() {
  const transporter = nodemailer.createTransport({
    host: 'smtp.gmail.com',
    port: 587,
    secure: false,
    requireTLS: true,
    auth: {
      user: 'prashantstoic@gmail.com',
      pass: 'rcykwifahmbihuhl'
    }
  });

  try {
    await transporter.verify();
    console.log("SMTP Connection Successful!");
    
    // Attempt to send a test email
    const info = await transporter.sendMail({
      from: '"Test" <prashantstoic@gmail.com>',
      to: 'prashantstoic@gmail.com',
      subject: "Test Email from Antigravity",
      text: "This is a test email to verify SMTP credentials.",
    });
    console.log("Test email sent:", info.messageId);
  } catch (err) {
    console.error("SMTP Error:", err.message);
  }
}

testMail();
