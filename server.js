const express = require("express");
const nodemailer = require("nodemailer");

const app = express();

// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
// Security Headers Middleware
app.use((req, res, next) => {
  res.setHeader("X-Frame-Options", "SAMEORIGIN");
  res.setHeader("Strict-Transport-Security", "max-age=31536000; includeSubDomains; preload");
  res.setHeader("Content-Security-Policy", "default-src 'self'; script-src 'self' 'unsafe-inline' https://cdn.jsdelivr.net https://cdnjs.cloudflare.com https://unpkg.com; style-src 'self' 'unsafe-inline' https://maxcdn.bootstrapcdn.com https://fonts.googleapis.com https://cdn.jsdelivr.net; img-src 'self' data: https:; font-src 'self' data: https://maxcdn.bootstrapcdn.com https://fonts.gstatic.com; connect-src 'self' https://cdn.jsdelivr.net https://unpkg.com; frame-src 'self' https://www.google.com https://maps.google.com; frame-ancestors 'self';");
  res.setHeader("X-Content-Type-Options", "nosniff");
  res.setHeader("Referrer-Policy", "strict-origin-when-cross-origin");
  next();
});

app.use(express.static("public_html"));

// ✅ SMTP (best for DirectAdmin)
const transporter = nodemailer.createTransport({
  host: "mail.runethics.com",
  port: 465,
  secure: true,
  auth: {
    user: "info@runethics.com",
    pass: "9350R0hit"
  },
  tls: {
    rejectUnauthorized: false
  }
});

// Debug SMTP
transporter.verify((err, success) => {
  if (err) console.log("SMTP ERROR:", err);
  else console.log("SMTP READY ✅");
});

// 🔥 TEST ROUTE
app.get("/send", (req, res) => {
  res.send("WORKING");
});

// 🔥 EMAIL ROUTE
app.post("/send", async (req, res) => {
  console.log("FORM HIT ✅");

  const { full_name, company_name, email, phone, standard, message } = req.body;

  try {
    // 📩 ADMIN EMAIL
    await transporter.sendMail({
      from: '"RunEthics Website" <info@runethics.com>',
      to: "info@runethics.com",
      replyTo: email,
      subject: `New Contact Request from ${full_name}`,
      html: `
        <h3>New Contact Request</h3>
        <p><strong>Name:</strong> ${full_name}</p>
        <p><strong>Company:</strong> ${company_name || "N/A"}</p>
        <p><strong>Email:</strong> ${email}</p>
        <p><strong>Phone:</strong> ${phone || "N/A"}</p>
        <p><strong>Interested In:</strong> ${standard || "N/A"}</p>
        <p><strong>Message:</strong><br/>${message}</p>
      `,
    });

    // 📩 AUTO REPLY
    await transporter.sendMail({
  from: '"RunEthics" <info@runethics.com>',
  to: email,
  subject: "Thank you for contacting RunEthics",
  html: `
    <div style="background:#f4f6f8;padding:20px;font-family:Arial;">
      
      <table width="100%" cellpadding="0" cellspacing="0" style="max-width:600px;margin:auto;background:#ffffff;border-radius:8px;overflow:hidden;">
        
        <!-- HEADER -->
        <tr>
          <td style="background:#14532d;color:#ffffff;padding:20px;">
            <h2 style="margin:0;">RunEthics</h2>
            <small>ISO Certification Partners</small>
          </td>
        </tr>

        <!-- BODY -->
        <tr>
          <td style="padding:20px;color:#333;">
            <p>Dear ${full_name},</p>

            <p>
              Thank you for contacting RunEthics. We have received your inquiry, and our team of experts will get back to you as soon as possible to discuss your certification needs.
            </p>

            <!-- SUMMARY BOX -->
            <div style="background:#f1f5f9;padding:15px;border-left:4px solid #14532d;margin-top:20px;">
              <h4 style="margin-top:0;color:#14532d;">SUMMARY OF YOUR REQUEST</h4>

              <p><strong>Interested In:</strong> ${standard || "N/A"}</p>
              <p><strong>Phone Number:</strong> ${phone || "N/A"}</p>

              <hr/>

              <p><strong>Your Message:</strong></p>
              <p style="font-style:italic;">"${message}"</p>
            </div>

            <br/>

            <p>Best Regards,<br/><strong>The RunEthics Team</strong></p>
          </td>
        </tr>

        <!-- FOOTER -->
        <tr>
          <td style="background:#f1f5f9;padding:15px;font-size:12px;color:#555;">
            <strong>Contact Information</strong><br/>
            📧 info@runethics.com<br/>
            📞 +91 9530445659<br/><br/>
            © 2026 RunEthics. All Rights Reserved.
          </td>
        </tr>

      </table>

    </div>
  `
});

    console.log("MAIL SENT ✅");

    res.json({ success: true });

  } catch (error) {
    console.log("MAIL ERROR ❌", error);
    res.json({ success: false });
  }
});

// 🔥 ESTIMATOR ROUTE
app.post("/estimate", async (req, res) => {
  console.log("ESTIMATOR FORM HIT ✅");

  const { size, iso, industry, email } = req.body;

  try {
    // 📩 ADMIN EMAIL
    await transporter.sendMail({
      from: '"RunEthics Website" <info@runethics.com>',
      to: "info@runethics.com",
      replyTo: email,
      subject: `New Cost Estimate Request from ${industry} industry`,
      html: `
        <h3>New Cost Estimate Request</h3>
        <p><strong>Business Size:</strong> ${size}</p>
        <p><strong>Required Standard:</strong> ${iso}</p>
        <p><strong>Industry:</strong> ${industry}</p>
        <p><strong>Email:</strong> ${email}</p>
      `,
    });

    // 📩 AUTO REPLY
    await transporter.sendMail({
      from: '"RunEthics" <info@runethics.com>',
      to: email,
      subject: "Your ISO Certification Estimate Request - RunEthics",
      html: `
        <div style="background:#f4f6f8;padding:20px;font-family:Arial;">
          <table width="100%" cellpadding="0" cellspacing="0" style="max-width:600px;margin:auto;background:#ffffff;border-radius:8px;overflow:hidden;">
            <!-- HEADER -->
            <tr>
              <td style="background:#14532d;color:#ffffff;padding:20px;">
                <h2 style="margin:0;">RunEthics</h2>
                <small>ISO Certification Partners</small>
              </td>
            </tr>
            <!-- BODY -->
            <tr>
              <td style="padding:20px;color:#333;">
                <p>Hello,</p>
                <p>Thank you for requesting a cost estimate for your ISO Certification.</p>
                <p>Our team has received your details (<strong>${iso}</strong> for the <strong>${industry}</strong> industry). We are manually reviewing your requirements to provide the most accurate and competitive pricing.</p>
                <p style="font-size: 16px; font-weight: bold; color: #14532d;">Our representative will be in contact with you within 24 hours.</p>
                
                <p>Best Regards,<br/><strong>The RunEthics Team</strong></p>
              </td>
            </tr>
            <!-- FOOTER -->
            <tr>
              <td style="background:#f1f5f9;padding:15px;font-size:12px;color:#555;">
                <strong>Contact Information</strong><br/>
                📧 info@runethics.com<br/>
                📞 +91 9530445659<br/><br/>
                © 2026 RunEthics. All Rights Reserved.
              </td>
            </tr>
          </table>
        </div>
      `
    });

    console.log("ESTIMATE MAIL SENT ✅");
    res.json({ success: true });

  } catch (error) {
    console.log("ESTIMATE MAIL ERROR ❌", error);
    res.json({ success: false });
  }
});

// Server
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log("Server running on port", PORT);
});