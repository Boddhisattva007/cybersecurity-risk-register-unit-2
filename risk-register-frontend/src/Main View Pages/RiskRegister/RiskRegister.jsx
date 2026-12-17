import { useState, useEffect } from "react";
import RiskForm from "../../components/RiskForm/RiskForm.jsx";
import RiskList from "../../components/RiskList/RiskList.jsx";

// Risk Register Function
function RiskRegister({selectedAsset}) {

    // UNIT 2 CODE - Replaced the mockDataArray with an empty array.
    const [risks, setRisks] = useState([]);

    // UNIT 2 CODE - Stores assetes received from the backend.
    const [assets, setAssets] = useState([]);

    // Sets the currently selected severity filter to "All" as the default state.
    const [severityFilter, setSeverityFilter] = useState("All");

    // Sets the currently selected status filter to "All" as the default state.
    const [statusFilter, setStatusFilter] = useState("All");

    // UNIT 2 CODE - Sets the default asset filter to "All".
    const [assetFilter, setAssetFilter] = useState("All");

    // UNIT 2 CODE - Stores error if delete risk is unsuccessful.
    const [deleteError, setDeleteError] = useState("");

    // UNIT 2 CODE - Get Risks from backend.
    async function getRisks() {
        let response = await fetch ('http://localhost:8080/risks');
        let retrievedRisks = await response.json();
        
        // Formats backend risks to the front end risk data structure.
        let formattedRisks = retrievedRisks.map((risk) => {
            return {
                ...risk,
                assetId: risk.asset.assetId,
                asset: risk.asset.assetName,
                owner: risk.riskOwner
            };
        });

        // Updates react state with risks from backend.
        setRisks(formattedRisks);

    }

    // UNIT 2 CODE - Get Assets from backend.
    async function getAssets() {
        let response = await fetch ('http://localhost:8080/assets');
        let retreivedAssets = await response.json();

        // Updates react state with assets from backend.
        setAssets(retreivedAssets);

    }

    // UNIT 2 CODE - Identifies an existing asset or creaets a new one.
    async function getOrCreateAsset(assetName) {

        // UNIT 2 CODE - Compares the asset entered to available assetes, if different, new asset name is returned.
        for (let asset of assets) {
            if(asset.assetName.toLowerCase() === assetName.toLowerCase()) {
                return asset;
            }

        }

        // UNIT 2 CODE - Assigns new assetName to newAsset variable.
        const newAsset = {assetName: assetName};

        // UNIT 2 CODE - Sends it to the backend.
        let response = await fetch('http://localhost:8080/assets', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(newAsset)
        });

        // UNIT 2 CODE - Was it received by the backend?
        if (!response.ok) {
            return null;
        }

        // UNIT 2 CODE - If so, assign it to savedAsset.
        let savedAsset = await response.json();

        // UNIT 2 CODE - Updates the saved assets for future use.
        await getAssets();

        return savedAsset;    
    }
    
    // UNIT 2 CODE - Retreives risk and asset records.
    useEffect(() => {
        getRisks();
        getAssets();

    }, []);

    // UNIT 2 CODE - Saves a new risk to the backend.
    async function addRisk(newRisk) {

        // UNIT 2 CODE - Identifies or creates the asset associated with the risk.
        let selectedAsset = await getOrCreateAsset(newRisk.asset);

        // UNIT 2 CODE - Will not save the asset if the process fails.
        if (selectedAsset === null) {
            return false;
        }

        // UNIT 2 CODE - Formats the data for the backend.
        const backendRisk = {
            asset: { assetId: selectedAsset.assetId },
            threat: newRisk.threat,
            vulnerability: newRisk.vulnerability,
            description: newRisk.description,
            likelihood: newRisk.likelihood,
            impact: newRisk.impact,
            mitigation: newRisk.mitigation,
            status: newRisk.status,
            riskOwner: newRisk.owner
        };

        // UNIT 2 CODE - Sends the new risk to the backend.
        let response = await fetch ('http://localhost:8080/risks', {
            method: "POST",
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(backendRisk)
        });

        // UNIT 2 CODE - Validates a succesful save.
        if (response.ok) {
            await getRisks();
            return true;
        } else {
            return false;
        }
    }

    // UNIT 2 CODE - Deletes an already existing risk in the backend.
    async function deleteRisk(riskId) {

        // Clears any previous error messages.
        setDeleteError("");

        try {
            let response = await fetch(`http://localhost:8080/risks/${riskId}`, {
                method: "DELETE"
            });

            // Validates a successful deletion.
            if (response.ok) {
                await getRisks();
            } else {
                setDeleteError("ERROR: Unable to delete risk.");
            }

        } catch (error) {
            setDeleteError("ERROR: Unable to complete request.");
        }

    }

    // UNIT 2 CODE - Updates/edits a risk that already exists in the backend.
    async function editRisk(updatedRisk){

        // UNIT 2 CODE - Updates/edits the asset of an associated risk.
        let selectedAsset = await getOrCreateAsset(updatedRisk.asset.trim());

        // UNIT 2 CODE - Will not save the asset if the process fails.
        if (selectedAsset === null) {
        return false;
        }

        // UNIT 2 CODE - Formats the data for the backend.
        const backendRisk = {
            riskId: updatedRisk.riskId,
            asset: { assetId: selectedAsset.assetId },
            threat: updatedRisk.threat,
            vulnerability: updatedRisk.vulnerability,
            description: updatedRisk.description,
            likelihood: updatedRisk.likelihood,
            impact: updatedRisk.impact,
            mitigation: updatedRisk.mitigation,
            status: updatedRisk.status,
            riskOwner: updatedRisk.owner
        };

        // UNIT 2 CODE - Sends the updated risk to the backend.
        let response = await fetch(`http://localhost:8080/risks/${updatedRisk.riskId}`, {
            method: "PUT",
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(backendRisk)
        });

        // UNIT 2 CODE - Validates a succesful save.        
        if (response.ok) {
            await getRisks();
            return true;
        } else {
            return false;
        }
    }

    // Updates severityFilter to user selection.
    function handleSeverityFilterChange(event) {
        setSeverityFilter(event.target.value);
    }

    // Initializes filteredRisks variable to all risks in the risks array.
    let filteredRisks = risks;

    // UNIT 2 CODE - Filters risks using backend calculated severity score.
    if(severityFilter !== "All") {

        filteredRisks = filteredRisks.filter((risk) => {

            return risk.severity === severityFilter;
            
        });
    }

    // Updates statusFilter to user selection.
    function handleStatusFilterChange(event) {
        setStatusFilter(event.target.value);

    }

    // UNIT 2 CODE - Updates assetFilter to user selection.
    function handleAssetFilterChange(event) {
        setAssetFilter(event.target.value);

    }

    // Conditional if statement that filters the pre filtered risks by status when specific status is selected by user.
    if (statusFilter !== "All") {
        // Filters through the risks array...
        filteredRisks = filteredRisks.filter((risk) => {
            // For every risk, compare the status to the user selected status and return true or false.
            return risk.status === statusFilter;
        });

    }

    // UNIT 2 CODE - Filters the previously filtered risks by asset name.
    if (assetFilter !== "All") {
        // Filters through the risks array...
        filteredRisks = filteredRisks.filter((risk) => {
            // For every asset, compare the asset to the user selected asset and return true or false.
            return risk.asset === assetFilter;
        });

    }

    // Parent that passes/returns data to:
    // RiskForm, RiskList, & RiskSummary child components.
    // Also a Child to App.jsx, eturns the Risk Register element.
    return (

        <section>

            <h1 className="risk-reg-heading">Risk Register</h1>

            {/* UNIT 2 CODE - Two-column layout. */}
            <div className="risk-register-layout">

                {/* UNIT 2 CODE - Left column: risk input form. */}
                <div className="risk-form-column">

                    <RiskForm
                    addRisk={addRisk}
                    assets={assets}
                    selectedAsset={selectedAsset}
                    />

                </div>

                {/* UNIT 2 CODE - Right column: filters and saved risks. */}
                <div className="risk-list-column">

                    <h2 className="filter-risks-heading">Filter Risks</h2>

                    <label>
                        Filter by Severity:
                        <br />
                        <select
                        value={severityFilter}
                        onChange={handleSeverityFilterChange}
                        >

                            <option value="All">--</option>
                            <option value="Low">Low</option>
                            <option value="Moderate">Moderate</option>
                            <option value="High">High</option>
                            <option value="Critical">Critical</option>

                        </select>

                    </label>

                    <br />
                    <br />

                    <label>
                        Filter by Status:
                        <br />
                        <select
                        value={statusFilter}
                        onChange={handleStatusFilterChange}
                        >

                            <option value="All">--</option>
                            <option value="Open">Open</option>
                            <option value="Closed">Closed</option>

                        </select>

                    </label>

                    <br />
                    <br />

                    <label>
                        Filter by Asset:
                        <br />
                        <select
                        value={assetFilter}
                        onChange={handleAssetFilterChange}
                        >
                            <option value="All">--</option>

                            {assets.map((asset) => (

                                <option key={asset.assetId} value={asset.assetName}>{asset.assetName}</option>

                            ))}

                        </select>

                    </label>

                    {/* UNIT 2 CODE - Displays risk deletion errors. */}
                    {deleteError && <p>{deleteError}</p>}

                    {/* Passes retrieved and filtered risk data down to the RiskList Child Component.
                    Also passes the deleteRisk and editRisk functions down as props. */}
                    <RiskList risks={filteredRisks} totalRisks={risks.length} deleteRisk={deleteRisk} editRisk={editRisk}/>

                </div>

            </div>

        </section>

    );

}

// Exporting RiskRegister
export default RiskRegister;