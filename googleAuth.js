
const { OAuth2Client } =
  require("google-auth-library");

const client = new OAuth2Client();

async function verifyGoogleToken(idToken) {

  const clientId = process.env.GOOGLE_CLIENT_ID;

  if (!clientId) {
    throw new Error("Missing client configuration");
  }

  if (typeof idToken !== "string" || !idToken) {
    throw new Error("Missing ID token");
  }

  const ticket = await client.verifyIdToken({
    idToken: idToken,
    audience: clientId
  });

  const payload = ticket.getPayload();

  if (
    !payload ||
    payload.email_verified !== true ||
    !payload.email ||
    !payload.sub
  ) {
    throw new Error("Invalid Google identity");
  }

  return {
    email: payload.email.trim().toLowerCase(),
    googleId: payload.sub
  };
}

module.exports = { verifyGoogleToken };
