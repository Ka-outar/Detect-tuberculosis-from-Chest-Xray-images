// UploadPage.js

import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

function UploadPage() {
  const [file, setFile] = useState(null);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleFileChange = (event) => {
    setFile(event.target.files[0]);
  };

  const handleUpload = async () => {
    if (!file) {
      alert("Please select a file first!");
      return;
    }

    const formData = new FormData();
    formData.append('file', file);

    setLoading(true);

    try {
      const response = await axios.post('https://29bb-34-41-234-57.ngrok-free.app/upload', formData, {
        headers: {
          'Content-Type': 'multipart/form-data'
        }
      });
      setLoading(false);
      // Redirection vers la page de résultats avec les données
      navigate('/results', { state: { result: response.data } });
    } catch (error) {
      console.error("There was an error uploading the file!", error);
      setLoading(false);
      alert("There was an error uploading the file! Please try again.");
    }
  };

  return (
    <div>
      <h1>Upload Your File</h1>
      <input type="file" onChange={handleFileChange} />
      <button onClick={handleUpload} disabled={loading}>
        {loading ? 'Analyzing...' : 'Upload and Analyze'}
      </button>
    </div>
  );
}

export default UploadPage;

