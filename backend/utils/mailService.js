const nodemailer = require('nodemailer');

const transporter = nodemailer.createTransport({
    host: 'smtp.gmail.com',
    port: 587,
    secure: false,
    auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS
    }
});

const sendNotification = async (verifierEmail, studentName, certTitle, organization) => {
    const mailOptions = {
        from: `"CredCheck Service" <${process.env.EMAIL_USER}>`,
        to: verifierEmail,
        subject: 'New Certificate Verification Request',
        html: `
            <div style="font-family: sans-serif; line-height: 1.5; color: #333;">
                <h2 style="color: #2563eb;">New Verification Request</h2>
                <p>Hello,</p>
                <p>A student has submitted a certificate for verification.</p>
                <div style="background: #f3f4f6; padding: 15px; border-radius: 8px; margin: 20px 0;">
                    <p style="margin: 5px 0;"><b>Student:</b> ${studentName}</p>
                    <p style="margin: 5px 0;"><b>Title:</b> ${certTitle}</p>
                    <p style="margin: 5px 0;"><b>Organization:</b> ${organization}</p>
                </div>
                <p>Please log in to your dashboard to review and approve/reject the request.</p>
                <hr style="border: 0; border-top: 1px solid #e5e7eb; margin: 20px 0;" />
                <p style="font-size: 12px; color: #6b7280;">This is an automated message from CertCheck.</p>
            </div>
        `
    };

    try {
        await transporter.sendMail(mailOptions);
        console.log('Notification email sent to:', verifierEmail);
    } catch (error) {
        console.error('Error sending email:', error);
    }
};

module.exports = { sendNotification };
