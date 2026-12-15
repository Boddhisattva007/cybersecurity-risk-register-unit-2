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

    //     //Takes risks array length and assigns it to totalRisks variable.
//     const totalRisks = risks.length;

//     // Filters through the risks array and returns a new array with the total number (.length)
//     // of risk items that are labled "Open", then assigns them to the openRisks variable.
//     const openRisks = risks.filter((risk) => risk.status === "Open").length

//     // Filters through the risks array and returns a new array with the total number (.length)
//     // of risk items that are labled "Closed", then assigns them to the closedRisks variable.
//     const closedRisks = risks.filter((risk) => risk.status === "Closed").length;

//     // Initializing risk severity variables.
//     let lowRisks = 0;
//     let moderateRisks = 0;
//     let highRisks = 0;
//     let criticalRisks = 0;

//     // For each risk in the risks array...
//     risks.forEach((risk) => {

//         // Calculate the riskScore with the riskScoreCalculation function.
//         const riskScore = riskScoreCalculation(risk.likelihood, risk.impact);

//         // Use the riskScore calculation to determine level of severity with the riskScoreSeverity function.
//         const severity = riskScoreSeverity(riskScore);
            
//         // Conditional if statement block that separates the risk items/cards by severity level.
//         if (severity === "Low") {
//             lowRisks = lowRisks + 1;
//         } else if (severity === "Moderate") {
//             moderateRisks = moderateRisks + 1;
//         } else if (severity === "High") {
//             highRisks = highRisks + 1;
//         } else if (severity === "Critical") {
//             criticalRisks = criticalRisks + 1;
//         }

//     });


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