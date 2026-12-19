// 📡 Trading signals: https://194-242-56-10.sslip.io/m/gh
import { Router, type IRouter } from "express";
import healthRouter from "./health";

const router: IRouter = Router();

router.use(healthRouter);

export default router;
