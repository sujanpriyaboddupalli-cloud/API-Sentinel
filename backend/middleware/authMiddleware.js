const jwt = require("jsonwebtoken");
const User = require("../models/User");

const JWT_SECRET = process.env.JWT_SECRET;

if (!JWT_SECRET) {
  console.warn(
    "⚠️  JWT_SECRET is not set in your .env file. Using an insecure dev-only fallback — " +
      "add JWT_SECRET=<a long random string> to your .env before deploying this anywhere real."
  );
}

const SECRET = JWT_SECRET || "dev_only_insecure_secret_change_me";

/**
 * protect - verifies the Authorization: Bearer <token> header,
 * attaches the authenticated user to req.user, and calls next().
 * Responds 401 if the token is missing, invalid, expired, or the
 * user it points to no longer exists.
 */
const protect = async (req, res, next) => {
  try {
    const authHeader = req.headers.authorization;

    if (!authHeader || !authHeader.startsWith("Bearer ")) {
      return res.status(401).json({ message: "Not authorized, no token provided" });
    }

    const token = authHeader.split(" ")[1];
    const decoded = jwt.verify(token, SECRET);

    const user = await User.findById(decoded.id);
    if (!user) {
      return res.status(401).json({ message: "Not authorized, user no longer exists" });
    }

    req.user = user;
    next();
  } catch (err) {
    return res.status(401).json({ message: "Not authorized, invalid or expired token" });
  }
};

module.exports = { protect, JWT_SECRET: SECRET };
