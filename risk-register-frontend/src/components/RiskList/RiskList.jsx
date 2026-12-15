import RiskCard from "../RiskCard/RiskCard.jsx";

// RiskList Function
function RiskList({ risks, totalRisks, deleteRisk, editRisk }){

    return(
        

        <section>

            <h2 className="saved-risks">Saved Risks</h2>

            {/* UNIT 2 CODE - Displays message if no risks are saved. */}
            {totalRisks === 0 && (
                <p>No risks have been added yet.</p>

            )}

            {/* UNIT 2 CODE - Displays a message when no risks match the user selected filters. */}
            {totalRisks > 0 && risks.length === 0 && (
                <p>No risks of that type were found.</p>
            )}

            {/* Accepts the risks prop and uses .map to create a new risk card [array] for each, 
            assigning riskId as a unique key for each risk card while also passing along each risk item
            from the risks prop as values. */}
            {risks.map((risk) => (
                <RiskCard 
                key={risk.riskId} 
                risk={risk}
                deleteRisk={deleteRisk}
                editRisk={editRisk}
                />
            ))}

            
            

        </section>

    );
}

//Export Risk List Function
export default RiskList;