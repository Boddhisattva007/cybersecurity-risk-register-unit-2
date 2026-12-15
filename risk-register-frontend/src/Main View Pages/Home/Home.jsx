import { useState, useEffect } from "react";
import { Link } from "react-router";
import RiskSummary from "../../components/RiskSummary/RiskSummary.jsx";

// Home Page Function
function Home({selectedAsset, setSelectedAsset}) {

    // UNIT 2 CODE - Variable that stores the users selected asset from the backend.
    const [assets, setAssets] = useState([]);

    // UNIT 2 CODE - Variable that stores risk records from the backend.
    const [risks, setRisks] = useState([]);

    // UNIT 2 CODE - Retreives assets from backend.
    async function getAssets() {

        let response = await fetch ('http://localhost:8080/assets');
        let retrievedAssets = await response.json();

        setAssets(retrievedAssets);
    }

    // UNIT 2 CODE - Retrieves risks from the backend.
    async function getRisks() {

        let response = await fetch ('http://localhost:8080/risks');
        let retrievedRisks = await response.json();

        setRisks(retrievedRisks);
    }

    // UNIT 2 CODE - Automatically retreives assets when Home page loads.
    useEffect(() => {
        getAssets();
        getRisks();
    }, []);

    // UNIT 2 CODE - Event handler that sets the asset to the users selection.
    function handleAssetChange(event) {
        setSelectedAsset(event.target.value);
    }

    return (
        <section className="home-page">

            <div className="home-intro">

                <h1>Welcome to your Cybersecurity Risk Register</h1>

                <p>A simple and intuitive way to identify assets, assess threats and vulnerabilities, and manage cybersecurity risks.</p>
            
            </div>

            {/* UNIT 2 CODE - Risk Summary section. */}
            <div className="home-risk-summary">
                <RiskSummary risks={risks}/>
            </div>

            {/* UNIT 2 CODE - Get Started section. */}
            <div className="get-started">

                <h3>Get Started</h3>

                {/* UNIT 2 CODE - Asset Name Dropdown Menu */}
                <label>

                    <select value={selectedAsset} onChange={handleAssetChange}>

                        <option value="">Select an Asset</option>

                        {assets.map((asset) => (
                            <option key={asset.assetId} value={asset.assetName}>{asset.assetName}</option>
                        ))}

                        <option value="Other">-- Other --</option>

                    </select>
                </label>

                <br />
                
                <Link className="home-button" to="/riskregister">Submit</Link>

            </div>


        </section>
    );
}

//Exporting Home
export default Home;