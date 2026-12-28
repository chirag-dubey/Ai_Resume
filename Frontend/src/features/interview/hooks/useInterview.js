
import { useContext } from "react";
import { interviewContext } from "../interview.context";
import {
    generateInterviewReport,
    getAllInterviewReport,
    getInterviewReportById
} from "../services/interview.api";

export const useInterview = () => {
    const context = useContext(interviewContext);

    if (!context) {
        throw new Error("useInterview must be used within an InterviewProvider");
    }

    const {
        loading,
        setLoading,
        report,
        setReport,
        reports,
        setReports,
        activeView,
        setActiveView
    } = context;

    const generateReport = async ({ jobDescription, selfDescription, resumeFile }) => {
        setLoading(true);

        try {
            const response = await generateInterviewReport({
                jobDescription,
                selfDescription,
                resumeFile
            });

            setReport(response.interviewReport);
            setActiveView("detail");

            return response.interviewReport;
        } finally {
            setLoading(false);
        }
    };

    const generateReportById = async (interviewId) => {
        setLoading(true);

        try {
            const response = await getInterviewReportById({ interviewId });

            setReport(response.interviewReport);
            setActiveView("detail");

            return response.interviewReport;
        } finally {
            setLoading(false);
        }
    };

    const generateAllReport = async () => {
        setLoading(true);

        try {
            const response = await getAllInterviewReport();

            setReports(response.allReport || []);
            setActiveView("reports");
        } finally {
            setLoading(false);
        }
    };

    const startNewReport = () => {
        // Preserve the previous report.
        setActiveView("new");
    };

    const showCurrentDashboard = () => {
        if (report) {
            setActiveView("detail");
        }
    };

    return {
        loading,
        report,
        reports,
        activeView,
        generateReport,
        generateReportById,
        generateAllReport,
        startNewReport,
        showCurrentDashboard
    };
};
