// UNIT 2 CODE - A reusable summary card component.
function SummaryCard({ title, count }) {

    return (

        <div className="summary-card">
            <p>{title}</p>
            <h2>{count}</h2>
        </div>


    );
    
}

// Exporting SummaryCard
export default SummaryCard;