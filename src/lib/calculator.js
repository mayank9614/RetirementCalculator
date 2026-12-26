// JavaScript port of src/routes/calculator.py. Keep the two in step:
// tests/calculator.test.js compares them.

const INFLATION_RATE_EXPENSES = 0.06;
const POST_RETIREMENT_RETURN = 0.07;
const LIFE_EXPECTANCY = 80;

// Python's round() rounds exact halves to the nearest even number.
function roundHalfEven(value) {
  const floor = Math.floor(value);
  if (value - floor === 0.5) {
    return floor % 2 === 0 ? floor : floor + 1;
  }
  return Math.round(value);
}

export function calculateRetirementCorpus({ currentAge, yearsToRetire, currentMonthlyIncome, totalEmiMoney }) {
  if (
    !Number.isInteger(currentAge) ||
    !Number.isInteger(yearsToRetire) ||
    !Number.isFinite(currentMonthlyIncome) ||
    !Number.isFinite(totalEmiMoney)
  ) {
    throw new TypeError('Invalid input types. Please provide valid numeric values.');
  }

  const retirementAge = currentAge + yearsToRetire;
  const retirementDuration = LIFE_EXPECTANCY - retirementAge;

  if (retirementDuration <= 0) {
    return {
      message: 'Congratulations! You have already reached your longevity goal.',
      total_corpus_needed: 0,
    };
  }

  const projectedMonthlyExpenses =
    currentMonthlyIncome * (1 + INFLATION_RATE_EXPENSES) ** yearsToRetire;
  const totalAnnualExpenses = projectedMonthlyExpenses * 12 + totalEmiMoney * 12;

  const realRateOfReturn = (1 + POST_RETIREMENT_RETURN) / (1 + INFLATION_RATE_EXPENSES) - 1;
  const corpusNeeded =
    Math.abs(realRateOfReturn) < 0.001
      ? totalAnnualExpenses * retirementDuration
      : (totalAnnualExpenses / realRateOfReturn) *
        (1 - 1 / (1 + realRateOfReturn) ** retirementDuration);

  return {
    total_corpus_needed: roundHalfEven(corpusNeeded),
    projected_monthly_expenses: roundHalfEven(projectedMonthlyExpenses),
    total_monthly_emis: totalEmiMoney,
    life_expectancy: LIFE_EXPECTANCY,
    inflation_assumption: Math.trunc(INFLATION_RATE_EXPENSES * 100),
    post_retirement_return: Math.trunc(POST_RETIREMENT_RETURN * 100),
    pre_retirement_return: 10,
    retirement_age: retirementAge,
    retirement_duration: retirementDuration,
  };
}
