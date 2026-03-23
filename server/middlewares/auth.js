const checkRole = (allowedRoles) => {
    return (req, res, next) => {
        // Giả sử req.user đã được populate role từ token
        const userRole = req.user.role.name;

        if (userRole === 'admin') return next(); // Admin full quyền

        if (allowedRoles.includes(userRole)) return next();

        return res.status(403).json({ message: "Bạn không có quyền thực hiện thao tác này!" });
    };
};

module.exports = { checkRole };