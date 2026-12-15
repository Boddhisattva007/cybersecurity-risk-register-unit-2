// import {riskScoreCalculation, riskScoreSeverity} from "../../utilities/riskCalculations.js";

//Risk Summary Function
function RiskSummary({ riskSummary }) {

    // UNIT 2 CODE - retrieves risk totals from backend
    const totalRisks = riskSummary.totalRisks;
    const openRisks = riskSummary.openRisks;
    const closedRisks = riskSummary.closedRisks;

    // UNIT 2 CODE - retrieves risk severity totals from backend
    const lowRisks = riskSummary.lowRisks;
    const moderateRisks = riskSummary.moderateRisks;
    const highRisks = riskSummary.highRisks;
    const criticalRisks = riskSummary.criticalRisks;

    return(

        <section>

            <h2 className="risk-sum">Risk Summary</h2>

            {/* UNIT 2 CODE - Risk severity summary cards. */}
            <div className="risk-severity-summary">

                <div className="summary-card">
                    <p>Low Risks</p>
                    <h2>{lowRisks}</h2>
                </div>

                <div className="summary-card">
                    <p>Moderate Risks</p>
                    <h2>{moderateRisks}</h2>
                </div>

                <div className="summary-card">
                    <p>High Risks</p>
                    <h2>{highRisks}</h2>
                </div>

                <div className="summary-card">
                    <p>Critical Risks</p>
                    <h2>{criticalRisks}</h2>
                </div>

            </div>

            {/* UNIT 2 CODE - Risk status summary cards. */}
            <div className="risk-status-summary">

                <div className="summary-card">
                    <p>Total Risks</p>
                    <h2>{totalRisks}</h2>
                </div>

                <div className="summary-card">
                    <p>Open Risks</p>
                    <h2>{openRisks}</h2>
                </div>

                <div className="summary-card">
                    <p>Closed Risks</p>
                    <h2>{closedRisks}</h2>
                </div>

        </div>

        </section>

    );
}

//Exporting Risk Summary
export default RiskSummary;