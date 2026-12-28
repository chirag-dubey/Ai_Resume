
import { PDFParse } from "pdf-parse";
import interviewReportModel from "../modal/interviewReport.modal.js";
import generateInterviewReport from "../services/ai.service.js";

async function generateInterviewReportController(req, res) {
    let parser;

    try {
        console.log("1. Controller started");

        if (!req.file) {
            return res.status(400).json({
                message: "Please upload a resume PDF"
            });
        }

        console.log("2. Resume received:", req.file.originalname);

        parser = new PDFParse({
            data: req.file.buffer
        });

        const result = await parser.getText();

        const resumeContent = result.text;

        console.log("3. PDF parsing completed");

        const { selfDescription, jobDescription } = req.body;

        console.log("4. Request body received");

        if (!selfDescription || !jobDescription || !resumeContent.trim()) {
            return res.status(400).json({
                message: "Resume, job description and self description are required"
            });
        }

        console.log("5. Calling Gemini");

        const interviewReportByAi = await generateInterviewReport({
            resume: resumeContent,
            jobDescription,
            selfDescription
        });

        console.log("6. Gemini response received");

        const interviewReport = await interviewReportModel.create({
            ...interviewReportByAi,
            user: req.user.id,
            resume: resumeContent,
            selfDescription,
            jobDescription
        });

        console.log("7. Report saved in MongoDB");

        return res.status(201).json({
            message: "Interview report generated successfully",
            interviewReport
        });

    } catch (error) {
        console.error("Interview report error:", error);

        return res.status(500).json({
            message: "Failed to generate interview report"
        });

    } finally {
        if (parser) {
            await parser.destroy();
        }
    }
}

async function generateInterviewReportIdController(req, res) {
    try {
        const { interviewId } = req.params;

        const interviewReport = await interviewReportModel.findOne({
            _id: interviewId,
            user: req.user.id
        });

        if (!interviewReport) {
            return res.status(404).json({
                message: "Interview report not found"
            });
        }

        return res.status(200).json({
            message: "Interview report fetched successfully",
            interviewReport
        });

    } catch (error) {
        console.error("Get report by ID error:", error);

        return res.status(500).json({
            message: "Failed to fetch interview report"
        });
    }
}

async function generateAllInterviewReportIdController(req, res) {
    try {
        const allReport = await interviewReportModel
            .find({ user: req.user.id })
            .select("candidateName jobTitle matchScore createdAt")
            .sort({ createdAt: -1 })
            .lean();

        return res.status(200).json({
            message: "Interview reports fetched successfully",
            allReport
        });

    } catch (error) {
        console.error("Get all reports error:", error);

        return res.status(500).json({
            message: "Failed to fetch interview reports"
        });
    }
}


export { generateInterviewReportController,generateInterviewReportIdController,generateAllInterviewReportIdController};
