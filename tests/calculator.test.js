import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { test } from 'node:test'
import { calculateRetirementCorpus } from '../src/lib/calculator.js'

// Produced by the Flask endpoint: see generate_python_results.py.
const cases = JSON.parse(readFileSync(new URL('./python-results.json', import.meta.url), 'utf8'))

test('has Python results to compare with', () => {
  assert.ok(cases.length > 100)
})

for (const { input, expected } of cases) {
  test(`matches Python for ${JSON.stringify(input)}`, () => {
    assert.deepEqual(
      calculateRetirementCorpus({
        currentAge: input.current_age,
        yearsToRetire: input.years_to_retire,
        currentMonthlyIncome: input.current_monthly_income,
        totalEmiMoney: input.total_emi_money,
      }),
      expected,
    )
  })
}

test('rejects missing or non-numeric inputs', () => {
  const valid = { currentAge: 35, yearsToRetire: 25, currentMonthlyIncome: 100000, totalEmiMoney: 0 }
  for (const bad of [{ currentAge: undefined }, { yearsToRetire: 2.5 }, { yearsToRetire: '25' }, { currentMonthlyIncome: NaN }, { totalEmiMoney: undefined }]) {
    assert.throws(() => calculateRetirementCorpus({ ...valid, ...bad }), TypeError)
  }
})
