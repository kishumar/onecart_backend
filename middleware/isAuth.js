import jwt from "jsonwebtoken";

const isAuth = async (req, res, next) => {
  try {
    console.log("🔎 Cookies received:", req.cookies);
    console.log("🔎 Auth headers:", req.headers.authorization);

    const token = req.cookies?.token; // optional chaining
    if (!token) {
      return res.status(400).json({ message: "token not found in cookies" });
    }

    const verifyToken = jwt.verify(token, process.env.JWT_SECRET);
    req.userId = verifyToken.userId;

    next();
  } catch (error) {
    console.error("❌ isAuth error:", error.message);
    return res.status(401).json({ message: "Invalid or expired token" });
  }
};

export default isAuth;
