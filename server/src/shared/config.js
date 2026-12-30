const mongoUrl = process.env.MONGODB_URL?.trim();

if (!mongoUrl) {
  throw new Error(
    "MONGODB_URL is missing. Please check your server/.env file."
  );
}

if (
  !mongoUrl.startsWith("mongodb://") &&
  !mongoUrl.startsWith("mongodb+srv://")
) {
  throw new Error(
    "MONGODB_URL must start with mongodb:// or mongodb+srv://"
  );
}

export const config = Object.freeze({
  mongoUrl,
  port: Number(process.env.PORT) || 5000,
  nodeEnv: process.env.NODE_ENV || "development",
});
