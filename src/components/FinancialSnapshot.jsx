import React from 'react';

const FinancialSnapshot = ({ formData, onInputChange, onCalculate, onPrevious, loading }) => {
  const handleSubmit = (e) => {
    e.preventDefault();
    if (formData.currentMonthlyIncome && formData.totalEmiMoney !== '') {
      onCalculate();
    }
  };

  return (
    <div className="page-container">
      <div className="page-header">
        <h1 className="page-title">Your Current Financial Snapshot</h1>
        <p className="page-subtitle">Great! Let's understand your current financial situation.</p>
      </div>
      
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label htmlFor="currentMonthlyIncome" className="form-label">
            What is your current in-hand monthly income (post-tax)?
          </label>
          <div className="currency-input-container">
            <span className="currency-symbol">₹</span>
            <input
              type="number"
              id="currentMonthlyIncome"
              className="form-input currency-input"
              value={formData.currentMonthlyIncome}
              onChange={(e) => onInputChange('currentMonthlyIncome', e.target.value)}
              min="1000"
              required
            />
          </div>
          <p className="helper-text">This is your take-home pay after all deductions like PF, tax, etc.</p>
        </div>
        
        <div className="form-group">
          <label htmlFor="totalEmiMoney" className="form-label">
            Total EMI Money you'll <em>still</em> be paying monthly after {formData.yearsToRetirement} years
          </label>
          <div className="currency-input-container">
            <span className="currency-symbol">₹</span>
            <input
              type="number"
              id="totalEmiMoney"
              className="form-input currency-input"
              value={formData.totalEmiMoney}
              onChange={(e) => onInputChange('totalEmiMoney', e.target.value)}
              min="0"
              required
            />
          </div>
          <p className="helper-text">Total monthly EMI payments for all active loans like home, car, personal loans. If none, enter 0.</p>
        </div>
        
        <div className="button-container">
          <button 
            type="button" 
            className="button button-outline"
            onClick={onPrevious}
            disabled={loading}
          >
            Previous
          </button>
          <button type="submit" className="button button-secondary" disabled={loading}>
            {loading ? <span className="loading-spinner" style={{width: 24, height: 24, borderWidth: 4, margin: 0}}></span> : 'Calculate My Retirement Corpus'}
          </button>
        </div>
      </form>
    </div>
  );
};

export default FinancialSnapshot;

