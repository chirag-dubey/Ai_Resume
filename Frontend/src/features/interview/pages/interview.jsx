
import { useState, useRef } from "react";
import { useInterview } from "../hooks/useInterview";
import InterviewReportDashboard from "./InterviewReportDashboard";
import "../style/interview.scss";

const InterviewFormUI = () => {
    const {
        loading,
        report,
        reports,
        activeView,
        generateReport,
        generateReportById,
        generateAllReport,
        startNewReport,
        showCurrentDashboard
    } = useInterview();

    const [jobDescription, setJobDescription] = useState("");
    const [selfDescription, setSelfDescription] = useState("");
    const [resumeFile, setResumeFile] = useState(null);

    const resumeInput = useRef(null);

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!jobDescription.trim()) {
            alert("Please enter the job description.");
            return;
        }

        if (!resumeFile && !selfDescription.trim()) {
            alert("Please upload your resume or enter your self-description.");
            return;
        }

        try {
            await generateReport({
                jobDescription,
                selfDescription,
                resumeFile
            });
        } catch (error) {
            console.error(error);
            alert("Failed to generate interview report. Please try again.");
        }
    };

    const studentName = report?.candidateName || "Student";

    return (
        <div className="interview-layout">

            {/* PERMANENT SIDEBAR */}
            <aside className="app-sidebar">
                <div className="app-sidebar-brand">
                    <span>✦</span>
                    <strong>AI Interview Prep</strong>
                </div>

                <nav className="app-sidebar-nav">
                    <button
                        type="button"
                        className={activeView === "new" ? "active" : ""}
                        onClick={startNewReport}
                    >
                        <span>＋</span>
                        New Interview
                    </button>

                    <button
                        type="button"
                        className={activeView === "reports" ? "active" : ""}
                        onClick={generateAllReport}
                        disabled={loading}
                    >
                        <span>▤</span>
                        All Reports
                    </button>

                    <button
                        type="button"
                        className={activeView === "detail" ? "active" : ""}
                        onClick={showCurrentDashboard}
                        disabled={!report}
                    >
                        <span>▣</span>
                        Current Dashboard
                    </button>
                </nav>

                <div className="app-sidebar-user">
                    <div className="app-user-avatar">
                        {studentName.charAt(0).toUpperCase()}
                    </div>
                    <div>
                        <strong>{studentName}</strong>
                        <span>Student</span>
                    </div>
                </div>
            </aside>

            {/* CHANGING CONTENT AREA */}
            <main className="interview-content">

                {/* NEW INTERVIEW FORM */}
                {activeView === "new" && (
                    <div className="interview-page">
                        <header className="interview-header">
                            <h1>
                                Create Your Custom{" "}
                                <span>Interview Plan</span>
                            </h1>
                            <p>
                                Let our AI analyze the job requirements and
                                your unique profile to build a winning strategy.
                            </p>
                        </header>

                        <form className="interview-form" onSubmit={handleSubmit}>
                            <div className="form-grid">

                                <section className="form-section">
                                    <div className="section-heading">
                                        <h2>
                                            <span className="heading-icon">▣</span>
                                            Target Job Description
                                        </h2>
                                        <span className="required-badge">Required</span>
                                    </div>

                                    <textarea
                                        className="job-textarea"
                                        placeholder="Paste the full job description here..."
                                        value={jobDescription}
                                        onChange={(e) => setJobDescription(e.target.value)}
                                        maxLength={5000}
                                        required
                                    />

                                    <div className="character-count">
                                        {jobDescription.length} / 5000 characters
                                    </div>
                                </section>

                                <section className="form-section profile-section">
                                    <div className="section-heading">
                                        <h2>
                                            <span className="heading-icon">♟</span>
                                            Your Profile
                                        </h2>
                                    </div>

                                    <div className="field-group">
                                        <label className="field-label">
                                            Upload Resume
                                            <span className="optional-text">(PDF Required)</span>
                                        </label>

                                        <label htmlFor="resume-upload" className="upload-box">
                                            <div className="upload-icon">↑</div>

                                            {resumeFile ? (
                                                <>
                                                    <strong>{resumeFile.name}</strong>
                                                    <small>Click to change your resume</small>
                                                </>
                                            ) : (
                                                <>
                                                    <strong>Click to upload or drag & drop</strong>
                                                    <small>PDF files only (Max 5MB)</small>
                                                </>
                                            )}
                                        </label>

                                        <input
                                            ref={resumeInput}
                                            id="resume-upload"
                                            type="file"
                                            accept=".pdf,application/pdf"
                                            hidden
                                            onChange={(e) =>
                                                setResumeFile(e.target.files?.[0] ?? null)
                                            }
                                        />
                                    </div>

                                    <div className="form-divider">
                                        <span>OR</span>
                                    </div>

                                    <div className="field-group">
                                        <label
                                            htmlFor="self-description"
                                            className="field-label"
                                        >
                                            Quick Self-Description
                                        </label>

                                        <textarea
                                            id="self-description"
                                            className="self-textarea"
                                            placeholder="Briefly describe your experience, key skills, and goals..."
                                            value={selfDescription}
                                            onChange={(e) =>
                                                setSelfDescription(e.target.value)
                                            }
                                        />
                                    </div>

                                    <div className="info-box">
                                        <span>ⓘ</span>
                                        <p>
                                            Either a Resume or a Self Description
                                            is required to generate a personalized interview plan.
                                        </p>
                                    </div>
                                </section>
                            </div>

                            <footer className="form-footer">
                                <div className="footer-note">
                                    <span>✦</span>
                                    AI-Powered Strategy Generation
                                    <span className="separator">•</span>
                                    Takes approximately 30 seconds
                                </div>

                                <button
                                    type="submit"
                                    className="generate-button"
                                    disabled={loading}
                                >
                                    {loading
                                        ? "Generating Strategy..."
                                        : "✦ Generate My Interview Strategy"}
                                </button>
                            </footer>
                        </form>

                        <div className="page-footer">
                            <span>Privacy Policy</span>
                            <span>Terms of Service</span>
                            <span>Help Center</span>
                        </div>
                    </div>
                )}

                {/* ALL REPORTS */}
                
{activeView === "reports" && (
    <div className="saved-reports-page">

        <header className="saved-reports-header">
            <div>
                <h1>All <span>Reports</span></h1>
                <p>Your saved interview reports</p>
            </div>

            <button
                className="new-interview-button"
                onClick={startNewReport}
            >
                + New Interview
            </button>
        </header>

        {loading ? (
            <p>Loading reports...</p>
        ) : reports.length === 0 ? (
            <div className="no-reports">
                <h2>No interview reports yet</h2>
                <p>Generate your first interview report.</p>
            </div>
        ) : (
            <div className="saved-reports-list">

                {reports.map((item) => (
                    <article
                        className="saved-report-pill"
                        key={item._id}
                    >
                        <div className="report-icon">
                            <span>▤</span>
                        </div>

                        <div className="report-information">
                            <h2>
                                {item.candidateName || "Candidate"}
                            </h2>
                            <p>
                                {item.jobTitle || "Interview Report"}
                            </p>
                        </div>

                        <div className="report-meta">
                            <span className="match-badge">
                                {item.matchScore ?? "--"}% Match
                            </span>

                            <span className="report-date">
                                ◷ {item.createdAt
                                    ? new Date(item.createdAt).toLocaleDateString(
                                        "en-GB",
                                        {
                                            day: "2-digit",
                                            month: "short",
                                            year: "numeric"
                                        }
                                    )
                                    : ""}
                            </span>
                        </div>

                        <button
                            type="button"
                            className="view-report-button"
                            onClick={() => generateReportById(item._id)}
                            disabled={loading}
                        >
                            View Report <span>→</span>
                        </button>
                    </article>
                ))}

            </div>
        )}
    </div>
)}


                {/* CURRENT REPORT DASHBOARD */}
                {activeView === "detail" && report && (
                    <InterviewReportDashboard
                        report={report}
                        embedded
                    />
                )}

            </main>
        </div>
    );
};

export default InterviewFormUI;
