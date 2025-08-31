import React, { useState } from 'react';
import SkillForm from './components/SkillForm';
import ResultsDashboard from './components/ResultsDashboard';
import Header from './components/Header';

function App() {
  const [analysisResults, setAnalysisResults] = useState(null);
  const [isLoading, setIsLoading] = useState(false);

  const handleAnalysis = async (linkedinUrl, jobDescription) => {
    setIsLoading(true);
    try {
      const response = await fetch('http://localhost:5001/api/analyze', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ linkedinUrl, jobDescription }),
      });

      if (!response.ok) {
        throw new Error('Analysis failed');
      }

      const results = await response.json();
      setAnalysisResults(results);
    } catch (error) {
      console.error('Error during analysis:', error);
      alert('Analysis failed. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  const resetAnalysis = () => {
    setAnalysisResults(null);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      <main className="container mx-auto px-4 py-8 max-w-6xl">
        {!analysisResults ? (
          <SkillForm onAnalyze={handleAnalysis} isLoading={isLoading} />
        ) : (
          <ResultsDashboard 
            results={analysisResults} 
            onReset={resetAnalysis}
          />
        )}
      </main>
    </div>
  );
}

export default App;
