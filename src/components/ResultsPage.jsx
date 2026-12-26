import React, { useState } from 'react';

const ResultsPage = ({ results, onAdjustAssumptions }) => {
  const [isBreakdownOpen, setIsBreakdownOpen] = useState(false);

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0
    }).format(amount);
  };

  if (!results) {
    return <div>Loading results...</div>;
  }

  // No retirement years left to fund: there is a message but no breakdown.
  if (results.message) {
    return (
      <div className="page-container">
        <div className="page-header">
          <h1 className="page-title">Your Retirement Lifeline Blueprint</h1>
          <p className="page-subtitle">{results.message}</p>
        </div>
        <div className="button-container mt-8">
          <button className="button button-outline" onClick={onAdjustAssumptions}>
            Adjust Assumptions
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="page-container">
      <div className="page-header">
        <h1 className="page-title">Your Retirement Lifeline Blueprint</h1>
        <p className="page-subtitle">
          Based on your inputs, here's what you need for a comfortable retirement till 80.
        </p>
      </div>
      
      <div>
        <h2 className="text-xl font-semibold text-center mb-2">Total Retirement Corpus Needed</h2>
        <div className="results-value">
          {formatCurrency(results.total_corpus_needed)}
        </div>
        <p className="results-subtitle">
          This is the total amount you need in your bank/investments at retirement.
        </p>
      </div>
      
      <div className="breakdown-section">
        <div 
          className="breakdown-title flex justify-between items-center cursor-pointer"
          onClick={() => setIsBreakdownOpen(!isBreakdownOpen)}
        >
          <span>Breakdown Details</span>
          <span>{isBreakdownOpen ? '▲' : '▼'}</span>
        </div>
        
        {isBreakdownOpen && (
          <div className="mt-4">
            <div className="breakdown-item">
              <span>Projected Monthly Expenses at Retirement:</span>
              <span>{formatCurrency(results.projected_monthly_expenses)}</span>
            </div>
            <div className="breakdown-item">
              <span>Total Monthly EMIs After Retirement:</span>
              <span>{formatCurrency(results.total_monthly_emis)}</span>
            </div>
            <div className="breakdown-item">
              <span>Assumed Life Expectancy:</span>
              <span>Till age {results.life_expectancy}</span>
            </div>
            <div className="breakdown-item">
              <span>Inflation Assumption:</span>
              <span>{results.inflation_assumption}% per annum for expenses</span>
            </div>
            <div className="breakdown-item">
              <span>Post-Retirement Investment Return Assumption:</span>
              <span>{results.post_retirement_return}% per annum (after tax)</span>
            </div>
            <div className="breakdown-item">
              <span>Pre-Retirement Investment Return Assumption:</span>
              <span>{results.pre_retirement_return}% per annum (after tax)</span>
            </div>
            <div className="breakdown-item">
              <span>Retirement Age:</span>
              <span>{results.retirement_age}</span>
            </div>
            <div className="breakdown-item">
              <span>Retirement Duration:</span>
              <span>{results.retirement_duration} years</span>
            </div>
          </div>
        )}
      </div>
      
      <p className="disclaimer">
        This is an estimate. Consult a SEBI Registered Investment Advisor for personalized planning.
      </p>
      
      <div className="button-container mt-8">
        <button 
          className="button button-outline"
          onClick={onAdjustAssumptions}
        >
          Adjust Assumptions
        </button>
        <button className="button button-primary">
          How to Achieve This Corpus?
        </button>
      </div>
    </div>
  );
};

export default ResultsPage;

