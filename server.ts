import express from "express";
import apiRouter from "./app/routes/index";
import config from "./config";
import connectDB from "./app/db";
import globalErrorHandler from "./app/errors/globalErrorhandler";

const app = express();

app.use(express.json());

connectDB();

app.use("/api", apiRouter);

// global error handler
app.use(globalErrorHandler);

app.use("/api/*splat", (req, res) => {
  res.status(404).json({
    error: "API Route not found",
    message: "Check your API endpoint",
  });
});

// Serve static assets for React front end
app.use(express.static("dist/client"));

// Serve React front end for all routes not handled by the API
// app.get("*splat", (req, res) => {
//   res.sendFile(path.resolve(__dirname, "../client/dist", "index.html"));
// });

app.listen(config.PORT, () => {
  console.log(`MERN-X-TS Server Running ${config.PORT}`);
});
