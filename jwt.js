const jwt = require('jsonwebtoken');


const verifyToken = (req, res, next) => {
    const authHeader = req.headers['authorization']
    const token = authHeader && authHeader.split(' ')[1]
    if (!token) {
        return res.status(403).send({ success: false, message: "A Tocken is Required for Authentucation" });
    }
    try {
        const decoded = jwt.verify(token, 'mysecretkey');
        req.role = decoded.role;
        req.userId = decoded.userId;
        req.name = decoded.name
        req.email = decoded.email
      
    }
    catch (error) {
        return res.status(401).json({
            success: false,
            message: "Invalid Token"
        })
    }
    return next();
}
module.exports = verifyToken;
