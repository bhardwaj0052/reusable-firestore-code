import React, { useState } from 'react';
import { collection, getDocs, doc, setDoc } from "firebase/firestore";
// 1. Import BOTH firestore (Prod) and firestoretext (Test) from your config
import { firestore, firestoretext } from '../firebaseCon'; 

const Test = () => {
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState("");

  /**
   * Logic to push data specifically to the Test Database
   * This is separated for clarity but stays within the file
   */
  const pushDataToTestDB = async (sourceData) => {
    try {
      for (const item of sourceData) {
        // Use the ID from the source document (e.g., T8BPL4KeDz4HxlsF8TmC)
        const docRef = doc(firestoretext, "homeCleaningServiceDB", item.id);

        // Save the entire object (...item) to keep the nested arrays/maps intact
        await setDoc(docRef, item);
        
        console.log(`Document ${item.id} successfully mirrored to Test DB.`);
      }
    } catch (error) {
      console.error("Error writing to Test DB:", error);
      throw error;
    }
  };

  /**
   * Main Sync Handler
   */
  const handleSync = async () => {
    // Optional: Add a confirmation dialog
    if (!window.confirm("Copy all sales/cleaning data from Production to Test?")) return;

    setLoading(true);
    setStatus("Fetching from Production...");

    try {
      // 2. Fetch current source data from the PRODUCTION database
      const querySnapshot = await getDocs(collection(firestore, "homeCleaningServiceDB"));
      
      const currentData = querySnapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      }));

      if (currentData.length === 0) {
        setStatus("No data found in Production.");
        setLoading(false);
        return;
      }

      setStatus(`Fetched ${currentData.length} records. Syncing to Test...`);

      // 3. Hand the data over to the Test Project (firestoretext)
      await pushDataToTestDB(currentData);
      
      setStatus("Sync Complete! Data is now in firestoretext.");
      alert("Success! Your test environment is updated.");

    } catch (err) {
      console.error("Sync Process Failed:", err);
      setStatus("Error: " + err.message);
      alert("Sync failed. Check console for details.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ padding: '40px', fontFamily: 'Arial, sans-serif' }}>
      <div style={{ 
        maxWidth: '500px', 
        margin: 'auto', 
        border: '1px solid #ddd', 
        padding: '30px', 
        borderRadius: '12px',
        textAlign: 'center',
        boxShadow: '0 4px 6px rgba(0,0,0,0.1)'
      }}>
        <h2 style={{ color: '#333' }}>Database Sync Tool</h2>
        <p style={{ color: '#666', fontSize: '14px' }}>
          Moving data from <strong>Production</strong><br/>
          to <strong>Test (firestoretext)</strong>
        </p>
        <hr style={{ margin: '20px 0', border: '0.5px solid #eee' }} />

        <button 
          onClick={handleSync}
          disabled={loading}
          style={{
            padding: '12px 30px',
            backgroundColor: loading ? '#ccc' : '#4CAF50',
            color: 'white',
            border: 'none',
            borderRadius: '6px',
            cursor: loading ? 'not-allowed' : 'pointer',
            fontSize: '16px',
            fontWeight: 'bold',
            transition: 'background 0.3s'
          }}
        >
          {loading ? "Processing..." : "Sync Prod → Test"}
        </button>

        {status && (
          <p style={{ 
            marginTop: '20px', 
            fontSize: '13px', 
            color: status.includes("Error") ? "red" : "#2ecc71" 
          }}>
            <strong>Status:</strong> {status}
          </p>
        )}
      </div>
    </div>
  );
};

export default Test;