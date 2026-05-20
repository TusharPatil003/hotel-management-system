const authMiddleware = (req, res, next) => {
    console.log("Auth Middleware Running");

    next();
};

module.exports = authMiddleware;