const User = require('../models/User');
const Role = require('../models/Role');
const { generateRandomPassword } = require('../utils/helpers');
const { sendPasswordEmail } = require('../utils/mailer');
const bcrypt = require('bcrypt');

const importUsers = async (userDataArray) => {
    try {
        // 1. Tìm Role "user" mặc định
        const userRole = await Role.findOne({ name: 'user' });

        for (const data of userDataArray) {
            const plainPassword = generateRandomPassword();
            const hashedPassword = await bcrypt.hash(plainPassword, 10);

            // 2. Lưu vào Database
            const newUser = new User({
                username: data.username,
                email: data.email,
                password: hashedPassword,
                role: userRole._id
            });
            await newUser.save();

            // 3. Gửi email thông báo mật khẩu qua Mailtrap
            await sendPasswordEmail(data.email, data.username, plainPassword);
            console.log(`Đã import và gửi mail cho: ${data.email}`);
        }
    } catch (error) {
        console.error("Lỗi khi import:", error);
    }
};