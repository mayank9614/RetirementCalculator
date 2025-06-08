import React from 'react';

const LandingPage = ({ formData, onInputChange, onNext }) => {
  const handleSubmit = (e) => {
    e.preventDefault();
    if (formData.yearsToRetirement) {
      onNext();
    }
  };

  return (
    <div className="page-container">
      <div className="page-header">
        <h1 className="page-title">My Retirement Lifeline - India Edition</h1>
        <p className="page-subtitle">Let's plan your golden years, stress-free!</p>
      </div>
      
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label htmlFor="yearsToRetirement" className="form-label">
            In how many years would you like to retire from today?
          </label>
          <div className="flex items-center">
            <input
              type="number"
              id="yearsToRetirement"
              className="form-input"
              value={formData.yearsToRetirement}
              onChange={(e) => onInputChange('yearsToRetirement', e.target.value)}
              min="1"
              max="50"
              required
            />
            <span className="ml-2">Years</span>
          </div>
          <p className="helper-text">Typically between 5 to 30 years.</p>
        </div>
        
        <div className="button-container">
          <div></div> {/* Empty div for spacing */}
          <button type="submit" className="button button-primary">
            Next
          </button>
        </div>
      </form>
    </div>
  );
};

export default LandingPage;

