const jwt = require('jsonwebtoken');

module.exports = (req, res, next) => {
  try {
    // Get token from Authorization header: "Bearer <token>"
    const authHeader = req.headers.authorization || '';

    if (!authHeader.startsWith('Bearer ')) {
      return res.status(401).json({ message: 'Authorization header missing or invalid' });
    }

    const token = authHeader.split(' ')[1]; // extract token

    if (!token) {
      return res.status(401).json({ message: 'No token provided' });
    }

    // Verify token with secret
    const payload = jwt.verify(token, process.env.JWT_SECRET);

    // Attach decoded user info
    req.user = {
      userId: payload.userId,
      orgId: payload.orgId
    };

    next();
  } catch (error) {
    console.log('Auth Error:', error.message);
    return res.status(401).json({ message: 'Invalid or expired token' });
  }
};
