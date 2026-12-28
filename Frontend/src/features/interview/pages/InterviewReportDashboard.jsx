
import { useState } from "react";
import "../style/interview-report.scss";

const InterviewReportDashboard = ({
    report,
    studentName,
    jobTitle,
    onNewReport,
    onShowReports,
    embedded = false
}) => {
    const [activeFilter, setActiveFilter] = useState("All");
    const [openQuestion, setOpenQuestion] = useState(null);
    const [completedTasks, setCompletedTasks] = useState({});

    if (!report) return null;

    const displayStudentName =
        studentName || report.candidateName || "Candidate";

    const displayJobTitle =
        jobTitle || report.jobTitle || "Interview Report";

    const technicalQuestions = report.technicalQuestions || [];
    const behavioralQuestions = report.behavioralQuestion || [];

    const questions = [
        ...technicalQuestions.map((item, index) => ({
            ...item,
            type: "Technical",
            id: `technical-${index}`
        })),

        ...behavioralQuestions.map((item, index) => ({
            ...item,
            type: "Behavioral",
            id: `behavioral-${index}`
        }))
    ];

    const filteredQuestions =
        activeFilter === "All"
            ? questions
            : questions.filter(
                (item) => item.type === activeFilter
            );

    const skillGaps = report.skillGaps || [];
    const roadmap = report.preparationPlan || [];

    const totalTasks = roadmap.reduce(
        (total, day) => total + (day.task?.length || 0),
        0
    );

    const completedCount =
        Object.values(completedTasks).filter(Boolean).length;

    const toggleTask = (taskId) => {
        setCompletedTasks((previous) => ({
            ...previous,
            [taskId]: !previous[taskId]
        }));
    };

    const handleDownloadPDF = () => {
        window.print();
    };

    const matchScore = Number(report.matchScore) || 0;

    return (
        <div
            className={`report-dashboard ${
                embedded ? "embedded-dashboard" : ""
            }`}
        >

            {/* SIDEBAR - Hidden when parent layout provides it */}
            {!embedded && (
                <aside className="report-sidebar">

                    <div className="sidebar-brand">
                        <span className="brand-icon">✦</span>
                        <span>AI Interview Prep</span>
                    </div>

                    <nav className="sidebar-nav">
                        <button
                            type="button"
                            className="sidebar-link"
                            onClick={onNewReport}
                        >
                            <span>＋</span>
                            New Report
                        </button>

                        <button
                            type="button"
                            className="sidebar-link active"
                            onClick={onShowReports}
                        >
                            <span>▱</span>
                            Reports
                        </button>
                    </nav>

                    <div className="sidebar-user">
                        <div className="user-avatar">
                            {displayStudentName.charAt(0).toUpperCase()}
                        </div>

                        <div>
                            <strong>{displayStudentName}</strong>
                            <span>Student</span>
                        </div>
                    </div>

                </aside>
            )}

            {/* MAIN CONTENT */}
            <main className="report-main">

                {/* HEADER */}
                <header className="report-header">

                    <div>
                        <div className="breadcrumb">
                            <span>Reports</span>
                            <span>/</span>
                            <span>Interview Report</span>
                        </div>

                        <h1>{displayJobTitle}</h1>

                        <p>
                            AI-powered analysis of your profile and job fit
                            with a personalized preparation plan.
                        </p>
                    </div>

                    <button
                        type="button"
                        className="download-button"
                        onClick={handleDownloadPDF}
                    >
                        ↓ Download PDF
                    </button>

                </header>

                {/* OVERVIEW CARDS */}
                <section className="overview-grid">

                    {/* MATCH SCORE */}
                    <article className="match-card">
                        <span className="card-eyebrow">
                            MATCH INDEX
                        </span>

                        <div className="match-score">
                            {matchScore}%
                        </div>

                        <span className="match-label">
                            {matchScore >= 75
                                ? "High Match"
                                : matchScore >= 50
                                    ? "Moderate Match"
                                    : "Needs Improvement"}
                        </span>

                        <p>
                            Your alignment with the target role based on
                            your resume and profile.
                        </p>
                    </article>

                    {/* CANDIDATE PROFILE */}
                    <article className="overview-card profile-card">
                        <span className="card-eyebrow purple">
                            ◉ CANDIDATE PROFILE
                        </span>

                        <h2>
                            {report.candidateProfile?.headline ||
                                displayStudentName}
                        </h2>

                        <p>
                            {report.candidateProfile?.summary ||
                                report.profileSummary ||
                                "Your personalized interview report and preparation analysis."}
                        </p>

                        <div className="skill-tags">
                            {(report.candidateProfile?.skills ||
                                report.skills ||
                                []).map((skill, index) => (
                                    <span key={index}>{skill}</span>
                                ))}
                        </div>
                    </article>

                    {/* SKILL GAPS */}
                    <article className="overview-card gaps-card">
                        <div className="card-heading">
                            <span className="card-eyebrow orange">
                                ▥ SKILL GAPS TO CLOSE
                            </span>

                            <strong>
                                {String(skillGaps.length).padStart(2, "0")}
                            </strong>
                        </div>

                        <div className="gap-list">
                            {skillGaps.map((gap, index) => (
                                <div className="gap-item" key={index}>
                                    <span>{gap.skill}</span>

                                    <span
                                        className={`severity ${
                                            (gap.severity || "low").toLowerCase()
                                        }`}
                                    >
                                        {gap.severity}
                                    </span>
                                </div>
                            ))}

                            {skillGaps.length === 0 && (
                                <p>No skill gaps available.</p>
                            )}
                        </div>
                    </article>

                </section>

                {/* QUESTIONS + ROADMAP */}
                <section className="report-content-grid">

                    {/* INTERVIEW QUESTIONS */}
                    <article className="content-card questions-card">

                        <div className="content-card-header">
                            <h2>
                                Interview Questions ({questions.length})
                            </h2>

                            <div className="question-filters">
                                {["All", "Technical", "Behavioral"].map(
                                    (filter) => (
                                        <button
                                            type="button"
                                            key={filter}
                                            className={
                                                activeFilter === filter
                                                    ? "selected"
                                                    : ""
                                            }
                                            onClick={() =>
                                                setActiveFilter(filter)
                                            }
                                        >
                                            {filter}

                                            {filter === "Technical" &&
                                                ` (${technicalQuestions.length})`}

                                            {filter === "Behavioral" &&
                                                ` (${behavioralQuestions.length})`}
                                        </button>
                                    )
                                )}
                            </div>
                        </div>

                        <div className="question-list">

                            {filteredQuestions.map((item) => (
                                <div
                                    className={`question-item ${
                                        openQuestion === item.id
                                            ? "expanded"
                                            : ""
                                    }`}
                                    key={item.id}
                                >
                                    <button
                                        type="button"
                                        className="question-toggle"
                                        onClick={() =>
                                            setOpenQuestion(
                                                openQuestion === item.id
                                                    ? null
                                                    : item.id
                                            )
                                        }
                                    >
                                        <div>
                                            <span
                                                className={`question-type ${
                                                    item.type.toLowerCase()
                                                }`}
                                            >
                                                {item.type}
                                            </span>

                                            <h3>{item.question}</h3>
                                        </div>

                                        <span className="chevron">
                                            {openQuestion === item.id
                                                ? "⌃"
                                                : "⌄"}
                                        </span>
                                    </button>

                                    {openQuestion === item.id && (
                                        <div className="question-answer">

                                            <p>
                                                <strong>Intent:</strong>{" "}
                                                {item.intension ||
                                                    item.intention ||
                                                    "Understand your knowledge and reasoning."}
                                            </p>

                                            <p>
                                                <strong>Suggested Answer:</strong>
                                            </p>

                                            <p>{item.answer}</p>

                                        </div>
                                    )}
                                </div>
                            ))}

                            {filteredQuestions.length === 0 && (
                                <p className="empty-message">
                                    No questions available.
                                </p>
                            )}

                        </div>

                    </article>

                    {/* PREPARATION ROADMAP */}
                    <article className="content-card roadmap-card">

                        <div className="content-card-header roadmap-header">
                            <h2>7-Day Prep Roadmap</h2>

                            <span className="progress-count">
                                {completedCount} / {totalTasks} Tasks
                            </span>
                        </div>

                        <div className="progress-track">
                            <div
                                className="progress-fill"
                                style={{
                                    width: totalTasks
                                        ? `${(completedCount / totalTasks) * 100}%`
                                        : "0%"
                                }}
                            />
                        </div>

                        <div className="roadmap-list">

                            {roadmap.map((day, dayIndex) => {
                                const tasks = day.task || [];

                                return (
                                    <div
                                        className="roadmap-day"
                                        key={dayIndex}
                                    >
                                        <div className="day-label">
                                            DAY{" "}
                                            {String(
                                                day.day || dayIndex + 1
                                            ).padStart(2, "0")}
                                        </div>

                                        <div className="day-content">
                                            <h3>{day.focus}</h3>

                                            {tasks.map((task, taskIndex) => {
                                                const taskId =
                                                    `${dayIndex}-${taskIndex}`;

                                                return (
                                                    <label
                                                        className="roadmap-task"
                                                        key={taskId}
                                                    >
                                                        <input
                                                            type="checkbox"
                                                            checked={
                                                                !!completedTasks[taskId]
                                                            }
                                                            onChange={() =>
                                                                toggleTask(taskId)
                                                            }
                                                        />

                                                        <span>{task}</span>
                                                    </label>
                                                );
                                            })}
                                        </div>
                                    </div>
                                );
                            })}

                            {roadmap.length === 0 && (
                                <p className="empty-message">
                                    No preparation roadmap available.
                                </p>
                            )}

                        </div>

                    </article>

                </section>

            </main>
        </div>
    );
};

export default InterviewReportDashboard;
