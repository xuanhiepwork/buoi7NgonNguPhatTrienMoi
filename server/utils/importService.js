const nodemailer = require('nodemailer');
const crypto = require('crypto');
const User = require('../models/User');

const transport = nodemailer.createTransport({
    host: "sandbox.smtp.mailtrap.io",
    port: 2525,
    auth: { user: "YOUR_MAILTRAP_USER", pass: "YOUR_MAILTRAP_PASS" }
});

const importUsersFromCSV = async (usersData, userRoleId) => {
    for (const data of usersData) {
        // Tạo password ngẫu nhiên 16 ký tự
        const randomPassword = crypto.randomBytes(8).toString('hex');

        const newUser = new User({
            username: data.username,
            email: data.email,
            password: randomPassword, // Nhớ hash trước khi lưu thực tế
            role: userRoleId,
            status: false
        });

        await newUser.save();

        // Gửi mail thông báo
        await transport.sendMail({
            from: '"Hệ thống Hiệp" <admin@hiep.com>',
            to: data.email,
            subject: "Chào mừng thành viên mới!",
            html: `<b>Tài khoản:</b> ${data.username} <br> <b>Mật khẩu:</b> ${randomPassword}`
        });
    }
};