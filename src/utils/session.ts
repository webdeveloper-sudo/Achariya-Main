import { SignJWT, jwtVerify } from "jose";

// Secret key for JWT signing. Fallback is safe for development.
const JWT_SECRET = new TextEncoder().encode(
  process.env.JWT_SECRET || "achariya-super-secret-key-change-me"
);

/**
 * Creates a signed JWT session token for the admin email.
 */
export async function createSessionToken(payload: { email: string }): Promise<string> {
  return await new SignJWT(payload)
    .setProtectedHeader({ alg: "HS256" })
    .setIssuedAt()
    .setExpirationTime("24h")
    .sign(JWT_SECRET);
}

/**
 * Verifies a JWT session token and returns the payload if valid.
 */
export async function verifySessionToken(token: string): Promise<{ email: string } | null> {
  try {
    const { payload } = await jwtVerify(token, JWT_SECRET);
    return payload as { email: string };
  } catch (err) {
    return null;
  }
}
