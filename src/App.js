/*import React from 'react';
import './App.css';
import lungsImage from './lungs.jpg'; // Change the path if necessary
import logo from './download.png'; // Change the path if necessary

function App() {
  return (
    <div className="App">
      <header className="App-header">
        <img src={logo} alt="Ministry of Health Logo" className="logo" />
        <img src={lungsImage} alt="Lungs Illustration" className="lungs" />
        <div className="buttons">
          <button>Upload Image</button>
          <button>Result</button>
          <button>Analyze</button>
        </div>
      </header>
    </div>
  );
}

export default App;*/
/*
import React, { useState } from 'react';
import axios from 'axios';
import './App.css';
import logo from './download-removebg-preview.png';
import headerLogo from './hospital.png';

function App() {
  return (
    <div className="App">
      <img src={logo} alt="Ministry of Health Logo" className="logo" />
      <div className="header-text">
        <p>Hôpital Hassan 2 des Spécialitées </p> 
          
        <img src={headerLogo} alt="Header Logo" className="header-logo" />
      </div>
      <header className="App-header">
        <div className="content">
          <div className="buttons">
            <button>Télécharger</button>
            <button>Résultat</button>
            <button>Analyse</button>
          </div>
        </div>
      </header>
    </div>
  );
}

export default App;*/




/*

import React, { useState } from 'react';
import axios from 'axios';
import './App.css';
import logo from './download-removebg-preview.png';
import headerLogo from './hospital.png';

function App() {
  const [file, setFile] = useState(null);
  const [result, setResult] = useState(null);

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

    try {
      const response = await axios.post('http://localhost:5000/upload', formData, {
        headers: {
          'Content-Type': 'multipart/form-data'
        }
      });
      setResult(response.data);
    } catch (error) {
      console.error("There was an error uploading the file!", error);
    }
  };

  return (
    <div className="App">
      <img src={logo} alt="Ministry of Health Logo" className="logo" />
      <div className="header-text">
        <p>Hôpital Hassan 2 des Spécialitées </p> 
        <img src={headerLogo} alt="Header Logo" className="header-logo" />
      </div>
      <header className="App-header">
        <div className="content">
          <div className="buttons">
            <input type="file" onChange={handleFileChange} />
            <button onClick={handleUpload}>Résultat et Analyse</button>
          </div>
        </div>
        {result && (
          <div>
            <h2>Analysis Result</h2>
            <p>TB Present: {result.TB_present ? 'Yes' : 'No'}</p>
            <p>Left Lung TB Risk: {result.left_lung_risk * 100}%</p>
            <p>Right Lung TB Risk: {result.right_lung_risk * 100}%</p>
          </div>
        )}
      </header>
    </div>
  );
}

export default App;*/

/*import React, { useState } from 'react';
import axios from 'axios';
import './App.css';
import logo from './download-removebg-preview.png';
import headerLogo from './hospital.png';

function App() {
  const [file, setFile] = useState(null);
  const [result, setResult] = useState(null);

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

    try {
      const response = await axios.post('https://9a36-35-194-154-234.ngrok-free.app/upload', formData, {
        headers: {
          'Content-Type': 'multipart/form-data'
        }
      });
      setResult(response.data);
    } catch (error) {
      console.error("There was an error uploading the file!", error);
    }
  };

  return (
    <div className="App">
      <img src={logo} alt="Ministry of Health Logo" className="logo" />
      <div className="header-text">
        <p>Hôpital Hassan 2 des Spécialitées</p> 
        <img src={headerLogo} alt="Header Logo" className="header-logo" />
      </div>
      <header className="App-header">
        <div className="content">
          <div className="buttons">
            <input type="file" onChange={handleFileChange} />
            <button onClick={handleUpload}>Résultat et Analyse</button>
          </div>
        </div>
        {result && (
          <div>
            <h2>Analysis Result</h2>
            <p>TB Present: {result.TB_present ? 'Yes' : 'No'}</p>
            <p>Left Lung TB Risk: {result.left_lung_risk * 100}%</p>
            <p>Right Lung TB Risk: {result.right_lung_risk * 100}%</p>
          </div>
        )}
      </header>
    </div>
  );
}

export default App;*/

/*import React, { useState } from 'react';
import axios from 'axios';
import './App.css';
import logo from './download-removebg-preview.png';
import headerLogo from './hospital.png';

function App() {
  const [file, setFile] = useState(null);
  const [result, setResult] = useState(null);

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

    try {
      const response = await axios.post('https://ffea-34-125-194-244.ngrok-free.app/upload', formData, {
        headers: {
          'Content-Type': 'multipart/form-data'
        }
      });
      setResult(response.data);
    } catch (error) {
      console.error("There was an error uploading the file!", error);
      alert("There was an error uploading the file! Please try again.");
    }
  };

  return (
    <div className="App">
      <img src={logo} alt="Ministry of Health Logo" className="logo" />
      <div className="header-text">
        <p>Hôpital Hassan 2 des Spécialitées</p> 
        <img src={headerLogo} alt="Header Logo" className="header-logo" />
      </div>
      <header className="App-header">
        <div className="content">
          <div className="buttons">
            <input type="file" onChange={handleFileChange} />
            <button onClick={handleUpload}>Résultat et Analyse</button>
          </div>
        </div>
        {result && (
          <div>
            <h2>Analysis Result</h2>
            <p>TB Present: {result.TB_present ? 'Yes' : 'No'}</p>
            <p>Left Lung TB Risk: {result.left_lung_risk * 100}%</p>
            <p>Right Lung TB Risk: {result.right_lung_risk * 100}%</p>
          </div>
        )}
      </header>
    </div>
  );
}

export default App;*/


/*import React, { useState } from 'react';
import axios from 'axios';
import './App.css';
import logo from './download-removebg-preview.png';
import headerLogo from './hospital.png';
import Modal from './Modal'; 

import { BrowserRouter as Router, Route, Switch } from 'react-router-dom';
import Home from './Home';
import Results from './Results';

function App() {
  const [file, setFile] = useState(null);
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [modalOpen, setModalOpen] = useState(false);

  const handleFileChange = (event) => {
    setFile(event.target.files[0]);
    setError(null);
  };

  const handleUpload = async () => {
    if (!file) {
      setError("Please select a file first!");
      return;
    }

    const formData = new FormData();
    formData.append('file', file);

    setLoading(true);
    setError(null);

    try {
      const response = await axios.post('https://67f3-104-154-62-226.ngrok-free.app/upload', formData, {
        headers: {
          'Content-Type': 'multipart/form-data'
        }
      });
      setResult(response.data);
      setModalOpen(true);
    } catch (error) {
      console.error("Error details:", error.response ? error.response.data : error);
      setError("There was an error uploading the file! Please check the console for details.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="App">
      <input type="file" onChange={handleFileChange} />
      <button onClick={handleUpload} disabled={loading}>
        {loading ? 'Analyzing...' : 'Résultat et Analyse'}
      </button>
      {modalOpen && (
        <Modal isOpen={modalOpen} onClose={() => setModalOpen(false)}>
          <h2>Analysis Result</h2>
          <p>TB Present: {result.TB_present ? 'Yes' : 'No'}</p>
          <p>Left Lung TB Risk: {(result.left_lung_risk * 100).toFixed(2)}%</p>
          <p>Right Lung TB Risk: {(result.right_lung_risk * 100).toFixed(2)}%</p>
          {result.left_lung_image && <img src={`data:image/png;base64,${result.left_lung_image}`} alt="Left Lung" />}
          {result.right_lung_image && <img src={`data:image/png;base64,${result.right_lung_image}`} alt="Right Lung" />}
        </Modal>
      )}
    </div>
  );
}

export default App;*/

// App.js
// App.js
/*import React, { useState } from 'react';
import axios from 'axios';
import './App.css';
import logo from './download-removebg-preview.png';
import headerLogo from './hospital.png';

function App() {
  const [file, setFile] = useState(null);
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const handleFileChange = (event) => {
    setFile(event.target.files[0]);
    setError(null);
  };

  const handleUpload = async () => {
    if (!file) {
      setError("Please select a file first!");
      return;
    }

    const formData = new FormData();
    formData.append('file', file);

    setLoading(true);
    setError(null);

    try {
      const response = await axios.post('https://8121-34-41-234-57.ngrok-free.app/upload', formData, {
  headers: {
    'Content-Type': 'multipart/form-data'
  }
    });
      setResult(response.data);
    } catch (error) {
      console.error("Error details:", error.response ? error.response.data : error);
      setError("There was an error uploading the file! Please check the console for details.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="App">
      <img src={logo} alt="Ministry of Health Logo" className="logo" />
      <div className="header-text">
        <p>Hôpital Hassan 2 des Spécialitées</p>
        <img src={headerLogo} alt="Header Logo" className="header-logo" />
      </div>
      <header className="App-header">
        <div className="content">
          <div className="buttons">
            <input type="file" onChange={handleFileChange} />
            <button onClick={handleUpload} disabled={loading}>
              {loading ? 'Analyzing...' : 'Résultat et Analyse'}
            </button>
          </div>
        </div>
        {error && <p className="error">{error}</p>}
        {result && (
          <div>
            <h2>Analysis Result</h2>
            <p>TB Present: {result.TB_present ? 'Yes' : 'No'}</p>
            <p>Left Lung TB Risk: {(result.left_lung_risk * 100).toFixed(2)}%</p>
            <p>Right Lung TB Risk: {(result.right_lung_risk * 100).toFixed(2)}%</p>
            <div className="lung-images">
              <div>
                <h3>Left Lung</h3>
                <img src={`data:image/png;base64,${result.left_lung_image}`} alt="Left Lung" />
              </div>
              <div>
                <h3>Right Lung</h3>
                <img src={`data:image/png;base64,${result.right_lung_image}`} alt="Right Lung" />
              </div>
            </div>
          </div>
        )}
      </header>
    </div>
  );
}

export default App;*/

import React, { useState } from 'react';
import axios from 'axios';
import './App.css';
import logo from './download-removebg-preview.png';
import headerLogo from './hospital.png';
import ResultsPage from './ResultsPage';

function App() {
  const [file, setFile] = useState(null);
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [showResults, setShowResults] = useState(false);

  const handleFileChange = (event) => {
    setFile(event.target.files[0]);
    setError(null);
  };

  const handleUpload = async () => {
    if (!file) {
      setError("Please select a file first!");
      return;
    }

    const formData = new FormData();
    formData.append('file', file);

    setLoading(true);
    setError(null);

    try {
      const response = await axios.post('https://23b0542198c8.ngrok-free.app/upload', formData, {
        headers: {
          'Content-Type': 'multipart/form-data'
        }
      });
      setResult(response.data);
      setShowResults(true);
    } catch (error) {
      console.error("Error details:", error.response ? error.response.data : error);
      setError("There was an error uploading the file! Please check the console for details.");
    } finally {
      setLoading(false);
    }
  };

  const handleReturn = () => {
    setShowResults(false);
    setFile(null);
    setResult(null);
  };

  if (showResults && result) {
    return <ResultsPage result={result} onReturn={handleReturn} />;
  }

  return (
    <div className="App">
      <img src={logo} alt="Ministry of Health Logo" className="logo" />
      <div className="header-text">
        <p>Hôpital Hassan 2 des Spécialitées</p>
        <img src={headerLogo} alt="Header Logo" className="header-logo" />
      </div>
      <header className="App-header">
        <div className="content">
          <div className="buttons">
            <input type="file" onChange={handleFileChange} />
            <button onClick={handleUpload} disabled={loading}>
              {loading ? 'Analyzing...' : 'Résultat et Analyse'}
            </button>
          </div>
        </div>
        {error && <p className="error">{error}</p>}
      </header>
    </div>
  );
}

export default App;
