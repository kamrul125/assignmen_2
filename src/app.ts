import express from "express";
import userRoutes from "./routes/user.routes";
import { notFound } from "./middlewares/notFound";
import { errorHandler } from "./middlewares/errorHandler";

const app = express();
app.use(express.json());

app.use("/users", userRoutes);

app.use(notFound);
app.use(errorHandler);

export default app;
