import React, { useEffect, useState } from 'react';
import axios from 'axios';

function App() {
  const [status, setStatus] = useState("INITIALIZING_UPM_SYNC...");

  useEffect(() => {
    // TRIGGERING THE OMEGA-PATCH CALLBACK
    const triggerHotReload = async () => {
      try {
        // FROM THE OLD WORLD:
// const res = await axios.post('http://localhost:5000/api/sync', {

// TO THE NEW WORLD (THE RENDER ENDPOINT):
const res = await axios.post('https://project-white-rabbit.onrender.com/api/sync', {
  quantumId: "XAVIER_EXTC_MUMBAI_001",
  signature: "UPM_NITROGEN_REORG"
});
        setStatus(res.data.message);
      } catch (err) {
        setStatus("SYSTEM_ALERT: ARCHITECT_INTERFERENCE_DETECTED");
      }
    };
    triggerHotReload();
  }, []);

  return (
    <div style={{ backgroundColor: '#000', color: '#0f0', height: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: 'monospace' }}>
      <h1>{status}</h1>
    </div>
  );
}

export default App;