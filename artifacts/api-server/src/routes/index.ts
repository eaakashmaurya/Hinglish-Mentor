import { Router, type IRouter } from "express";
import healthRouter from "./health";
import hinglishRouter from "./hinglish";

const router: IRouter = Router();

router.use(healthRouter);
router.use(hinglishRouter);

export default router;
