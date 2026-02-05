const jwt = require('jsonwebtoken');

module.exports = function (req, res, next) {
  const authHeader = req.header('Authorization');
  
  // DEBUG 1: Check if header is coming
  console.log("Header received:", authHeader);

  const token = authHeader?.split(' ')[1];

  if (!token) {
    console.log("No token found in header");
    return res.status(401).json({ msg: 'No token, authorization denied' });
  }

  try {
    // DEBUG 2: Check if secret is loaded
    console.log("Using Secret:", process.env.JWT_SECRET);
    
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.user = decoded;
    next();
  } catch (err) {
    // DEBUG 3: Why did it fail? (Expired? Wrong Secret?)
    console.error("JWT Verify Error:", err.message);
    res.status(401).json({ msg: 'Token is not valid' });
  }
};