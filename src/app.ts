import express, { Request, Response } from "express";
import sequelize from "./config/database";
import billingRoutes from "./routes/billingRoutes";
import dotenv from "dotenv";
import "./models";
dotenv.config();

const app = express();
app.use(express.json());
app.use(billingRoutes);

app.get("/", (req: Request, res: Response) => {
  res.send("Server is running");
});

const startServer = async () => {
  try {
    await sequelize.authenticate();
    await sequelize.sync({ alter: true });
    app.listen(3000, () => {
      console.log(`Server running on port ${3000}`);
    });
  } catch (err) {
    console.error("Unable to connect to the database:", err);
  }
};

startServer();

export default app;
