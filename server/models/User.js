const mongoose = require('mongoose');
const { generateNextId } = require('../utils/helpers');

const userSchema = new mongoose.Schema({
    _id: { type: String }, // Lưu ID dạng chuỗi
    username: { type: String, unique: true, required: true },
    password: { type: String, required: true },
    email: { type: String, unique: true, required: true },
    fullName: { type: String, default: "" },
    status: { type: Boolean, default: false }, // Cho hàm enable/disable
    isDeleted: { type: Boolean, default: false }, // Xoá mềm
    role: { type: mongoose.Schema.Types.ObjectId, ref: 'Role' },
    loginCount: { type: Number, default: 0 },
}, { timestamps: true });

// Trigger tự động tăng ID trước khi lưu bản ghi mới
userSchema.pre('save', async function (next) {
    if (this.isNew && !this._id) {
        this._id = await generateNextId(mongoose.model('User'));
    }
    next();
});

module.exports = mongoose.model('User', userSchema);