import jwt from "jsonwebtoken";
import {ENV} from './env.js'

export const generateToken = (userId, res) => {
  const token = jwt.sign(
    { userId },
    ENV.JWT_SECRET,
    {
      expiresIn: "7d",
    }
  );

res.cookie("jwt", token, {
    httpOnly: true,
    secure: false,        // IMPORTANT FOR LOCALHOST
    sameSite: "lax",      // IMPORTANT FOR LOCALHOST
    maxAge: 7 * 24 * 60 * 60 * 1000,
    path: "/", 
  });

  return token;
};
