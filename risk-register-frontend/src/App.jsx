import { useState } from 'react';
import { Routes, Route } from 'react-router';
import Header from './components/Header/Header.jsx';
import Footer from './components/Footer/Footer.jsx';
import About from './Main View Pages/About/About.jsx';
import Home from './Main View Pages/Home/Home.jsx';
import RiskRegister from './Main View Pages/RiskRegister/RiskRegister.jsx';
import './App.css'

// Parent Component - passes/returns data to child components 
function App() {

  // UNIT 2 CODE - Stores the asset so it can be shared.
  const [selectedAsset, setSelectedAsset] = useState("");

  return (

    <div className="App">

      <Header />

      <main>

        {/* Routes for React Router*/}
        <Routes>
          {/* UNIT 2 CODE - passes the selected asset and setter to Home */}
          <Route path="/" element={<Home selectedAsset={selectedAsset} setSelectedAsset={setSelectedAsset} />} />
          {/* UNIT 2 CODE - passes the selected asset to RiskRegister */}
          <Route path="/riskregister" element={<RiskRegister selectedAsset={selectedAsset} />} />
          
          <Route path="/about" element={<About />} />

        </Routes>


      </main>

      <Footer />

    </div>
    
  );
}

export default App;
