import SummaryCard from "../SummaryCard/SummaryCard.jsx";

//Risk Summary Function
function RiskSummary({ riskSummary }) {

    // UNIT 2 CODE - Retrieves risk totals from backend.
    const totalRisks = riskSummary.totalRisks;
    const openRisks = riskSummary.openRisks;
    const closedRisks = riskSummary.closedRisks;

    // UNIT 2 CODE - Retrieves risk severity totals from backend.
    const lowRisks = riskSummary.lowRisks;
    const moderateRisks = riskSummary.moderateRisks;
    const highRisks = riskSummary.highRisks;
    const criticalRisks = riskSummary.criticalRisks;

    return(

        <section>

            <h2 className="risk-sum">Risk Summary</h2>

            {/* UNIT 2 CODE - Risk severity summary cards. */}
            <div className="risk-severity-summary">

                <SummaryCard title="Low Risks" count={lowRisks} severity="low" />
                <SummaryCard title="Moderate Risks" count={moderateRisks} severity="moderate" />
                <SummaryCard title="High Risks" count={highRisks} severity="high" />
                <SummaryCard title="Critical Risks" count={criticalRisks} severity="critical" />

            </div>

            {/* UNIT 2 CODE - Risk status summary cards. */}
            <div className="risk-status-summary">

                <SummaryCard title="Total Risks" count={totalRisks} />
                <SummaryCard title="Open Risks" count={openRisks} />
                <SummaryCard title="Closed Risks" count={closedRisks} />

        </div>

        </section>

    );
}

//Exporting Risk Summary
export default RiskSummary;