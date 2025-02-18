import jwt from "jsonwebtoken";

export function parseJwt(token) {
  try {
    const decoded = jwt.decode(token);
    return decoded;
  } catch (error) {
    return null;
  }
}
