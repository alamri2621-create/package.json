
const { google } = require("googleapis");

const { getPermissions } =
  require("./permissions");

const auth = new google.auth.GoogleAuth({
  scopes: [
    "https://www.googleapis.com/auth/spreadsheets.readonly"
  ]
});

async function findAuthorizedUser(email) {

  const spreadsheetId =
    process.env.SPREADSHEET_ID;

  if (!spreadsheetId) {
    throw new Error("Missing spreadsheet configuration");
  }

  const sheets = google.sheets({
    version: "v4",
    auth: auth
  });

  const response =
    await sheets.spreadsheets.values.get({
      spreadsheetId: spreadsheetId,
      range: "Users!A:G"
    });

  const rows = response.data.values || [];

  const headers = [
    "UserID",
    "FullName",
    "Email",
    "Role",
    "Status",
    "CreatedAt",
    "LastLogin"
  ];

  if (
    !rows.length ||
    headers.some((h, i) => rows[0][i] !== h)
  ) {
    throw new Error("Invalid Users headers");
  }

  const matches = rows.slice(1).filter(row =>
    String(row[2] || "")
      .trim()
      .toLowerCase() === email
  );

  if (matches.length !== 1) {
    return null;
  }

  const row = matches[0];

  const role = String(row[3] || "").trim();
  const status = String(row[4] || "").trim();

  const permissions = getPermissions(role);

  if (
    status !== "Active" ||
    permissions.length === 0
  ) {
    return null;
  }

  return {
    userId: row[0],
    fullName: row[1],
    role: role,
    permissions: permissions
  };
}

module.exports = { findAuthorizedUser };
