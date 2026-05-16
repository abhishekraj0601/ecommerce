const jwt = require('jsonwebtoken');
const authenticate = (req,res,next) => {
   try {
        const token = req.cookies.token;
        if(!token){
            return res.status(401).json({error:'Unauthorized'});
        }
        const user = jwt.verify(token, process.env.JWT_SECRET);
        req.user = user;
        next();
    } catch (error) {
        console.error('Auth Middleware Error:', error.message);
        if (error.name === 'JsonWebTokenError' || error.name === 'TokenExpiredError') {
            return res.status(401).json({ error: 'Unauthorized: Invalid or expired token' });
        }
        res.status(500).json({ error: 'Internal server error' });
    }
}
module.exports = authenticate;