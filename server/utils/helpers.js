const crypto = require('crypto');

// Hàm tạo ID tự tăng dạng chuỗi
const generateNextId = async (Model) => {
    const lastDoc = await Model.findOne({}, {}, { sort: { '_id': -1 } });
    const maxId = lastDoc && !isNaN(lastDoc._id) ? parseInt(lastDoc._id) : 0;
    return (maxId + 1).toString();
};

// Hàm tạo mật khẩu ngẫu nhiên 16 ký tự
const generateRandomPassword = () => {
    return crypto.randomBytes(8).toString('hex'); // 8 bytes = 16 ký tự hex
};

module.exports = { generateNextId, generateRandomPassword };