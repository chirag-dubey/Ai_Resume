
import express from "express";
import authUser from "../midddleware/auth.middleware.js";
import upload from "../midddleware/file.middleware.js";

import {
    generateInterviewReportController,
    generateInterviewReportIdController,
    generateAllInterviewReportIdController
} from "../controller/interview.controller.js";

const interviewRouter = express.Router();

interviewRouter.post(
    "/",
    authUser,
    upload.single("resume"),
    generateInterviewReportController
);

interviewRouter.get(
    "/report/:interviewId",
    authUser,
    generateInterviewReportIdController
);

interviewRouter.get(
    "/",
    authUser,
    generateAllInterviewReportIdController
);

export default interviewRouter;
