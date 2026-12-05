
const express = require("express");
const cors = require("cors");

const { verifyGoogleToken } =
  require("./googleAuth");

const { findAuthorizedUser } =
  require("./userService");

const app = express();

app.disable("x-powered-by");

app.use(cors({
  origin: "https://alamri2621-create.github.io",
  methods: ["GET", "POST"],
  allowedHeaders: [
    "Content-Type",
    "Authorization"
  ]
}));

app.use(express.json({ limit: "16kb" }));

app.get("/", (req, res) => {
  res.json({
    success: true,
    service: "Simulation Auth Server",
    status: "Running",
    version: "1.0.0"
  });
});

app.post("/api/login", async (req, res) => {

  res.set("Cache-Control", "no-store");

  let identity;

  try {

    const idToken = req.body?.idToken;

    identity = await verifyGoogleToken(idToken);

  } catch (error) {

    return res.status(401).json({
      success: false,
      message: "تعذر التحقق من الهوية"
    });

  }

  try {

    const user =
      await findAuthorizedUser(identity.email);

    if (!user) {
      return res.status(403).json({
        success: false,
        message: "غير مصرح لك بالدخول"
      });
    }

    return res.json({
      success: true,
      message: "تم التحقق من المستخدم",
      user: user
    });

  } catch (error) {

    console.error("User service failed");

    return res.status(500).json({
      success: false,
      message: "حدث خطأ في خدمة المستخدمين"
    });

  }

});

const PORT = process.env.PORT || 8080;

app.listen(PORT, "0.0.0.0", () => {
  console.log("Authentication server running");
});
