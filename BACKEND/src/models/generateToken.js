import jwt from "jsonwebtoken";

export function generateToken() {
  const user = this; // "this" is the user document

  const token = jwt.sign(
    { _id: user._id.toString() },
    process.env.JWT_SECRET,
    { expiresIn: "7d" } 
  );

  user.tokens.push({ token });
  return user.save().then(() => token);
}
