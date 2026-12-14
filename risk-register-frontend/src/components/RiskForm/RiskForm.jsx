import { useState } from "react";
// import Risk from '../../classes/risk.js';
import Button from "../../components/Button/Button.jsx";

// RiskForm Function
function RiskForm({ addRisk, /*riskNumber, */assets }){

    // formData variable that stores the users input for a new risk object.
    const [formData, setFormData] = useState({
        asset: "",
        threat: "",
        vulnerability: "",
        description: "",
        likelihood: "",
        impact: "",
        mitigation: "",
        status: "Open",
        owner: ""

    })

    // formError variable assigned to store form validation errors.
    const [formError, setFormError] = useState("");

    // UNIT 2 CODE - Stores the name of an asset as defined by the user.
    const [customAsset, setCustomAsset] = useState("");

    // Input handler function that updaes the values of the formData object when a user enters new risk information.
    function handleChange(event) {

        // Gets the name and value from the form field with the information entered by the user.
        const { name, value } = event.target;

        //Sets the formData with the updated key/value pair entered by the user.
        setFormData({ ...formData, [name]: value});


    }

    // UNIT 2 CODE - Updates the asset name to the one the user typed in.
    function handleCustomAssetChange(event) {
        setCustomAsset(event.target.value);

    }

    // UNIT 2 CODE - Creates and submits a new risk to the backend
    async function handleSubmit(event) {

        // Prevents a refresh of the browswer when submit button is pushed.
        event.preventDefault();

        // Input validation checking that all form fields have been entered.
        if (
            formData.asset === "" ||
            formData.asset === "Other" && customAsset.trim() === "" ||
            formData.threat === "" ||
            formData.vulnerability === "" ||
            formData.description === "" ||
            formData.likelihood === "" ||
            formData.impact === "" ||
            formData.mitigation === "" ||
            formData.owner === "" 
        ) {
            setFormError("ERROR: All fields must be completed.");
            return;
        }

        // Clears Error message.
        setFormError("");

        // Unit 2 CODE - if statement to determine if a pre existing or custom asset name should be used. 
        let assetName = formData.asset;
        if (formData.asset === "Other") {
            assetName = customAsset.trim();
        }

        // // Turns riskNumber into a string.
        // let nextRiskNumber = String(riskNumber);
        
        // // Conditional statement determining how many leading 0's are needed.
        // if (nextRiskNumber.length === 1) {
        //     nextRiskNumber = "00" + nextRiskNumber;
        // } else if (nextRiskNumber.length === 2) {
        //     nextRiskNumber = "0" + nextRiskNumber;
        // } else {
        //     nextRiskNumber = nextRiskNumber;
        // }

        // // Creates new risk ID.
        // const riskId = `RISK-${nextRiskNumber}`;

        // // Creates a new risk object from user input.
        // const newRisk = new Risk(
        //     riskId,
        //     formData.asset,
        //     formData.threat,
        //     formData.vulnerability,
        //     formData.description,
        //     Number(formData.likelihood),
        //     Number(formData.impact),
        //     formData.mitigation,
        //     formData.status,
        //     formData.owner

        // );

        // UNIT 2 CODE - Creates a backend risk object.
        const newRisk = {
            asset: assetName,
            threat: formData.threat,
            vulnerability: formData.vulnerability,
            description: formData.description,
            likelihood: Number(formData.likelihood),
            impact: Number(formData.impact),
            mitigation: formData.mitigation,
            status: formData.status,
            owner: formData.owner,

        };

        // UNIT 2 CODE - Saves the risk to the backend and awaits it's response
        let successfulSave = await addRisk(newRisk);

        // UNIT 2 CODE - if unsuccessful, throws error message
        if(!successfulSave) {
            setFormError("ERROR: Unable to save risk.");
            return;
        }

        // Resets formData after Add Risk button is clicked.
        setFormData({
            asset: "",
            threat: "",
            vulnerability: "",
            description: "",
            likelihood: "",
            impact: "",
            mitigation: "",
            status: "Open",
            owner: ""
        })

        // UNIT 2 CODE - Clears the custom asset input.
        setCustomAsset("");


    }

    

    return(

        <section>

            <h2>Risk Input Form</h2>

            {/* Conditionally Renders Error Message. */}
            {formError && <p>{formError}</p>}

            {/* Main Form */}
            <form onSubmit={handleSubmit}>

                {/* Form Fields */}

                <label>
                    Asset:
                    <br />
                    <select
                    name="asset"
                    value={formData.asset}
                    onChange={handleChange}
                    > 

                    {/* UNIT 2 CODE - Default value. */}
                    <option value="">-- Select an Asset --</option>

                    {/* UNIT 2 CODE - Displays asset records. */}
                    {assets.map((asset) => (
                        <option 
                        key={asset.assetId}
                        value={asset.assetName}
                        >{asset.assetName}</option>
                    ))}

                    {/* UNIT 2 CODE - User option to add their own. */}
                    <option value="Other">Other</option>

                    </select>

                    {/* UNIT 2 CODE - Switches to text input when user selects Other. */}
                    {formData.asset === "Other" && (
                        <input 
                        type="text"
                        name="customAsset"
                        placeholder="Enter Asset Name"
                        value={customAsset}
                        onChange={handleCustomAssetChange}
                        />

                    )}

                </label>

                <br />
                <br />

                <label>
                    Threat:
                    <br />
                    <input
                    type="text"
                    name="threat"
                    value={formData.threat}
                    onChange={handleChange}
                    />

                </label>

                <br />
                <br />

                <label>
                    Vulnerability:
                    <br />
                    <input
                    type="text"
                    name="vulnerability"
                    value={formData.vulnerability}
                    onChange={handleChange}
                    />
                </label>

                <br />
                <br />

                <label>
                    Risk Description:
                    <br />
                    <textarea
                    type="text"
                    name="description"
                    value={formData.description}
                    onChange={handleChange}
                    />
                </label>

                <br />
                <br />

                <label>
                    Likelihood:
                    <br />
                    <select
                    name="likelihood"
                    value={formData.likelihood}
                    onChange={handleChange}
                    >
                        <option value="">Select Likelihood</option>
                        <option value="1">1 - Very Low</option>
                        <option value="2">2 - Low</option>
                        <option value="3">3 - Medium</option>
                        <option value="4">4 - High</option>
                        <option value="5">5 - Very High</option>

                    </select>

                </label>

                <br />
                <br />

                <label>
                    Impact:
                    <br />
                    <select
                    name="impact"
                    value={formData.impact}
                    onChange={handleChange}
                    >
                        <option value="">Select Impact</option>
                        <option value="1">Level 1 - Minimal</option>
                        <option value="2">Level 2 - Minor</option>
                        <option value="3">Level 3 - Moderate</option>
                        <option value="4">Level 4 - Major</option>
                        <option value="5">Level 5 - Critical</option>
                    </select>

                </label>

                <br />
                <br />

                <label>
                    Mitigation Strategy:
                    <br />
                    <textarea
                    name="mitigation"
                    type="text"
                    value={formData.mitigation}
                    onChange={handleChange}
                    />
                </label>

                <br />

                <br />

                <label>
                    Risk Owner:
                    <br />
                    <input
                    type="text"
                    name="owner"
                    value={formData.owner}
                    onChange={handleChange}
                    />
                </label>

                <br />
                <br />

                {/* Add Risk Button */}
                <Button type="submit" buttonText="Add Risk" />

            </form>

        </section>


    );
}
// Exporting RiskForm
export default RiskForm;