exports.toggleStatus = async (req, res, targetStatus) => {
    const { email, username } = req.body;
    const user = await User.findOneAndUpdate(
        { email, username, isDeleted: false },
        { status: targetStatus },
        { new: true }
    );

    if (!user) return res.status(404).json({ message: "Thông tin không khớp hoặc User đã bị xoá" });
    res.json({ message: `Đã chuyển status về ${targetStatus}`, user });
};