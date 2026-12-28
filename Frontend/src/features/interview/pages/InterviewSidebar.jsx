
const InterviewSidebar = ({
    activeView,
    hasReport,
    onNewReport,
    onShowReports,
    onShowDashboard,
    studentName = "Student"
}) => {
    return (
        <aside className="app-sidebar">
            <div className="app-sidebar-brand">
                <span>✦</span>
                <strong>AI Interview Prep</strong>
            </div>

            <nav className="app-sidebar-nav">
                <button
                    type="button"
                    className={activeView === "new" ? "active" : ""}
                    onClick={onNewReport}
                >
                    <span>＋</span>
                    New Interview
                </button>

                <button
                    type="button"
                    className={activeView === "reports" ? "active" : ""}
                    onClick={onShowReports}
                >
                    <span>▤</span>
                    All Reports
                </button>

                <button
                    type="button"
                    className={activeView === "detail" ? "active" : ""}
                    onClick={onShowDashboard}
                    disabled={!hasReport}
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
    );
};

export default InterviewSidebar;
