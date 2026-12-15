// UNIT 2 CODE - A reusable summary card component.
function SummaryCard({ title, count, severity = "" }) {

    return (

        <div className={`summary-card ${severity}`}>
            <p>{title}</p>
            <h2>{count}</h2>
        </div>


    );
    
}

// Exporting SummaryCard
export default SummaryCard;