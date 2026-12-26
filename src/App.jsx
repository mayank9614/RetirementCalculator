import { useState } from 'react';
import './App.css';
import LandingPage from './components/LandingPage';
import FinancialSnapshot from './components/FinancialSnapshot';
import ResultsPage from './components/ResultsPage';
import { calculateRetirementCorpus } from './lib/calculator';

const descriptionText = `
This calculator estimates the retirement corpus you need based on your current age, income, EMIs, and years to retirement. It assumes:

- Your monthly expenses will be covered post-retirement
- Inflation and investment returns are factored in
- You want your money to last till age 80

Fill in your details and click 'Calculate' to see your personalized retirement plan! Adjust assumptions anytime for more accuracy.`;

function App() {
  const [currentStep, setCurrentStep] = useState(1);
  const [formData, setFormData] = useState({
    currentAge: '',
    yearsToRetirement: '',
    currentMonthlyIncome: '',
    totalEmiMoney: ''
  });
  const [results, setResults] = useState(null);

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

  const handleCalculate = () => {
    setResults(calculateRetirementCorpus({
      currentAge: Number(formData.currentAge),
      yearsToRetire: Number(formData.yearsToRetirement),
      currentMonthlyIncome: Number(formData.currentMonthlyIncome),
      totalEmiMoney: Number(formData.totalEmiMoney)
    }));
    handleNextStep();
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
          <FinancialSnapshot 
            formData={formData}
            onInputChange={handleInputChange}
            onCalculate={handleCalculate}
            onPrevious={handlePreviousStep}
          />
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

