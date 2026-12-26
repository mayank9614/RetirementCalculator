"""Run the real Flask endpoint for a range of inputs and save its answers.

Usage, from the repository root: python tests/generate_python_results.py
"""
import json
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
sys.path.insert(0, str(ROOT))

from flask import Flask  # noqa: E402
from src.routes.calculator import calculator_bp  # noqa: E402

YEARS = [0, 1, 2, 5, 10, 17, 25, 30, 44, 45, 50]
INCOMES = [1000, 45678, 100000, 1234567]
EMIS = [0, 1, 15999, 250000]
EXTRA = [(0, 1000.5, 0), (0, 1001.5, 0), (12, 98765.43, 1234.56)]

app = Flask(__name__)
app.register_blueprint(calculator_bp)
client = app.test_client()

inputs = [(y, i, e) for y in YEARS for i in INCOMES for e in EMIS] + EXTRA
cases = []
for years, income, emi in inputs:
    payload = {
        "years_to_retire": years,
        "current_monthly_income": income,
        "total_emi_money": emi,
    }
    response = client.post("/api/calculate", json=payload)
    assert response.status_code == 200, (payload, response.get_json())
    cases.append({"input": payload, "expected": response.get_json()})

lines = ",\n".join(json.dumps(case, sort_keys=True) for case in cases)
with open(ROOT / "tests" / "python-results.json", "w", encoding="utf-8", newline="\n") as f:
    f.write(f"[\n{lines}\n]\n")
print(f"Wrote {len(cases)} cases")
