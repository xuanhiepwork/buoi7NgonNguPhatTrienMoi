const nodemailer = require('nodemailer');

const transport = nodemailer.createTransport({
    host: "sandbox.smtp.mailtrap.io",
    port: 2525,
    auth: {
        user: "YOUR_USER_ID", // Lấy từ Mailtrap của bạn
        pass: "YOUR_PASSWORD"
    }
});

const sendPasswordEmail = async (email, username, password) => {
    await transport.sendMail({
        from: '"Hệ thống Quản lý" <admin@hiep.com>',
        to: email,
        subject: "Thông tin tài khoản mới",
        html: `
      <h3>Chào mừng ${username},</h3>
      <p>Tài khoản của bạn đã được tạo thành công trên hệ thống.</p>
      <p><b>Username:</b> ${username}</p>
      <p><b>Password:</b> <code style="color: red;">${password}</code></p>
      <p>Vui lòng đổi mật khẩu sau khi đăng nhập lần đầu.</p>
    `
    });
};

module.exports = { sendPasswordEmail };