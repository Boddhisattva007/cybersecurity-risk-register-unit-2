import { useState, useEffect } from "react";
import { Link } from "react-router";

// Home Page Function
function Home() {

    // UNIT 2 CODE - Variables that store the users selected asset and asset object from the backend.
    const [assets, setAssets] = useState([]);
    const [selectedAsset, setSelectedAsset] = useState("");

    // UNIT 2 CODE - Retreives assets from backend.
    async function getAssets() {

        let response = await fetch ('http://localhost:8080/assets');
        let retrievedAssets = await response.json();

        setAssets(retrievedAssets);
    }

    // UNIT 2 CODE - Automatically retreives assets when Home page loads.
    useEffect(() => {
        getAssets();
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

            {/* UNIT 2 CODE - Get Started section. */}
            <div className="get-started">

                <h3 style={{ fontWeight: "bold" }}>Get Started</h3>

                {/* UNIT 2 CODE - Asset Name Dropdown Menu */}
                <label>
                    {/*Asset Name:*/}
                    <br />
                    <select value={selectedAsset} onChange={handleAssetChange}>
                        <option value="">-- Select an Asset --</option>

                        {assets.map((asset) => (
                            <option key={asset.assetId} value={asset.assetName}>{asset.assetName}</option>
                        ))}

                        <option value="Other">Other</option>

                    </select>
                </label>

                <br />
                <br />
                
                
                <Link className="home-button" to="/riskregister">Submit</Link>

            </div>


        </section>
    );
}

//Exporting Home
export default Home;