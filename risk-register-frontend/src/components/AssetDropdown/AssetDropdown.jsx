// UNIT 2 CODE - A reusable dropdown menu
function AssetDropdown({ assets, value, onChange }) {

    return (

        <select
            name="asset"
            aria-label="Asset Name"
            value={value}
            onChange={onChange}
            
        >

            {/*Default option*/}
            <option value="">Select an Asset</option>

            {/*displays backend assets*/}
            {assets.map((asset) => (
                <option key={asset.assetId} value={asset.assetName}>

                    {asset.assetName}

                </option>

            ))}

            {/*allows user to select custom asset*/}
            <option value="Other">-- Other --</option>

        </select>

    );
}

// Exporting AssetDropdown
export default AssetDropdown;