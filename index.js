import express from "express";
import cors from "cors";
import productRoute from "./src/routes/productRoutes.js";
import productImageRoute from "./src/routes/productImageRoutes.js";

const app = express();
const PORT = process.env.PORT || 3000;

// CORS Configuration
app.use(
  cors({
    origin: "*", 
    methods: ["GET", "POST", "PUT", "PATCH", "DELETE"], 
    allowedHeaders: "Content-Type,Authorization", 
  })
);

// Parse JSON body 
app.use(express.json());

app.get("/", (req, res) => {
  res.send("Hello dunia");
});

// Routes List
app.use("/api", productRoute);
app.use("/api", productImageRoute);

// Run server
app.listen(PORT, () => {
  console.log(`server lagi jalan di http://localhost:${PORT}`);
});
