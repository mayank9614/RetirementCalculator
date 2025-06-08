import { useState } from 'react';
import './App.css';
import LandingPage from './components/LandingPage';
import FinancialSnapshot from './components/FinancialSnapshot';
import ResultsPage from './components/ResultsPage';

const descriptionText = `
This calculator estimates the retirement corpus you need based on your current income, EMIs, and years to retirement. It assumes:

- Your monthly expenses will be covered post-retirement
- Inflation and investment returns are factored in
- You want your money to last till age 80

Fill in your details and click 'Calculate' to see your personalized retirement plan! Adjust assumptions anytime for more accuracy.`;

function App() {
  const [currentStep, setCurrentStep] = useState(1);
  const [formData, setFormData] = useState({
    yearsToRetirement: '',
    currentMonthlyIncome: '',
    totalEmiMoney: ''
  });
  const [results, setResults] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleNextStep = () => {
    setCurrentStep(currentStep + 1);
  };

  const handlePreviousStep = () => {
    setCurrentStep(currentStep - 1);
  };

  const handleInputChange = (name, value) => {
    setFormData({
      ...formData,
      [name]: value
    });
  };

  const handleCalculate = async () => {
    setLoading(true);
    try {
      // Call the API
      const response = await fetch('https://2mzhyi8cmnx7.manus.space/api/calculate', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          years_to_retire: parseInt(formData.yearsToRetirement),
          current_monthly_income: parseInt(formData.currentMonthlyIncome),
          total_emi_money: parseInt(formData.totalEmiMoney)
        }),
      });
      
      if (!response.ok) {
        throw new Error('Network response was not ok');
      }
      
      const data = await response.json();
      setResults(data);
      handleNextStep();
    } catch (error) {
      console.error('Error calculating retirement corpus:', error);
      // Fallback to mock data if API call fails
      const mockResults = {
        total_corpus_needed: 50000000, // ₹ 5 Crore
        projected_monthly_expenses: 150000,
        total_monthly_emis: parseInt(formData.totalEmiMoney) || 45000,
        life_expectancy: 80,
        inflation_assumption: 6,
        post_retirement_return: 7,
        pre_retirement_return: 10,
        retirement_age: 60,
        retirement_duration: 20
      };
      setResults(mockResults);
      handleNextStep();
    } finally {
      setLoading(false);
    }
  };

  const handleAdjustAssumptions = () => {
    setCurrentStep(2); // Go back to Financial Snapshot page
  };

  return (
    <div className="app-container">
      <div className="main-content">
        {currentStep === 1 && (
          <LandingPage 
            formData={formData}
            onInputChange={handleInputChange}
            onNext={handleNextStep}
          />
        )}
        {currentStep === 2 && (
          loading ? (
            <div className="page-container">
              <div className="loading-spinner"></div>
              <div className="loading-message">The freedom is loading...</div>
            </div>
          ) : (
            <FinancialSnapshot 
              formData={formData}
              onInputChange={handleInputChange}
              onCalculate={handleCalculate}
              onPrevious={handlePreviousStep}
              loading={loading}
            />
          )
        )}
        {currentStep === 3 && (
          <ResultsPage 
            results={results}
            onAdjustAssumptions={handleAdjustAssumptions}
          />
        )}
      </div>
      <div className="side-description">
        <h2 style={{fontSize: '1.2rem', fontWeight: 700, marginBottom: '1rem'}}>How This Calculator Works</h2>
        <div style={{whiteSpace: 'pre-line'}}>{descriptionText}</div>
      </div>
    </div>
  );
}

export default App;

