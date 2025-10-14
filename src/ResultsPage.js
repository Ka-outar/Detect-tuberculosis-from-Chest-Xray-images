/*import React from 'react';

function ResultsPage({ result }) {
  return (
    <div className="results-page">
      <h1>Analysis Results</h1>
      <div className="results-content">
        <div className="risk-info">
          <h2>TB Risk Assessment</h2>
          <p>TB Present: {result.TB_present ? 'Yes' : 'No'}</p>
          <p>Left Lung TB Risk: {(result.left_lung_risk * 100).toFixed(2)}%</p>
          <p>Right Lung TB Risk: {(result.right_lung_risk * 100).toFixed(2)}%</p>
        </div>
        <div className="lung-images">
          <div className="lung-image">
            <h3>Left Lung</h3>
            <img src={`data:image/png;base64,${result.left_lung_image}`} alt="Left Lung" />
          </div>
          <div className="lung-image">
            <h3>Right Lung</h3>
            <img src={`data:image/png;base64,${result.right_lung_image}`} alt="Right Lung" />
          </div>
        </div>
      </div>
    </div>
  );
}

export default ResultsPage;*/
/*import React from 'react';

function ResultsPage({ result, onReturn }) {
  return (
    <div className="results-page">
      <h1>Analysis Results</h1>
      <div className="results-content">
        {result.TB_present ? (
          <>
            <div className="risk-info">
              <h2>TB Risk Assessment</h2>
              <p>TB Present: Yes</p>
              <p>Left Lung TB Risk: {(result.left_lung_risk * 100).toFixed(2)}%</p>
              <p>Right Lung TB Risk: {(result.right_lung_risk * 100).toFixed(2)}%</p>
            </div>
            <div className="lung-images">
              <div className="lung-image">
                <h3>Left Lung</h3>
                <img src={`data:image/png;base64,${result.left_lung_image}`} alt="Left Lung" className="lung-xray" />
              </div>
              <div className="lung-image">
                <h3>Right Lung</h3>
                <img src={`data:image/png;base64,${result.right_lung_image}`} alt="Right Lung" className="lung-xray" />
              </div>
            </div>
          </>
        ) : (
          <div className="no-tb-message">
            <h2>No TB Detected</h2>
            <p>{result.message}</p>
          </div>
        )}
        <button className="return-button" onClick={onReturn}>Return</button>
      </div>
    </div>
  );
}

export default ResultsPage;*/

import React from 'react';

function ResultsPage({ result, onReturn }) {
  return (
    <div className="results-page">
      <h1 style={{ color: 'blue', textAlign: 'center', marginBottom: '50px' }}>Résultats de l'Analyse</h1>
      <div className="results-content" style={{ marginBottom: '50px' }}>
        {result.TB_present ? (
          <>
            <div className="risk-info">
              
              <p>Tuberculose Présente: <span style={{ color: 'red', fontWeight: 'bold' }}>Oui</span></p>
              <p>Risque de TB Poumon Gauche: <span style={{ color: 'red', fontWeight: 'bold' }}>{(result.left_lung_risk * 100).toFixed(2)}%</span></p>
              <p>Risque de TB Poumon Droit: <span style={{ color: 'red', fontWeight: 'bold' }}>{(result.right_lung_risk * 100).toFixed(2)}%</span></p>
            </div>
            <div className="lung-images">
              <div className="lung-image">
                <h3>Poumon Gauche</h3>
                <img src={`data:image/png;base64,${result.left_lung_image}`} alt="Poumon Gauche" className="lung-xray" />
              </div>
              <div className="lung-image">
                <h3>Poumon Droit</h3>
                <img src={`data:image/png;base64,${result.right_lung_image}`} alt="Poumon Droit" className="lung-xray" />
              </div>
            </div>
          </>
        ) : (
          <div className="no-tb-message" style={{ color: 'green', marginBottom: '50px' }}>
            <h2>Aucune Tuberculose Détectée</h2>
           {/* <p>{result.message}</p> */}
          </div>
        )}
      </div>
      <div style={{ display: 'flex', justifyContent: 'center', marginTop: '30px' }}>
        <button className="return-button" onClick={onReturn}>Retour</button>
      </div>
    </div>
  );
}

export default ResultsPage;