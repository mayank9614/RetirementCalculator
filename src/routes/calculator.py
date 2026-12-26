from flask import Blueprint, request, jsonify

calculator_bp = Blueprint('calculator', __name__)

@calculator_bp.route('/api/calculate', methods=['POST'])
def calculate_retirement_corpus():
    """
    Calculate the retirement corpus needed based on user inputs.
    
    Expected JSON payload:
    {
        "current_age": int,
        "years_to_retire": int,
        "current_monthly_income": int,
        "total_emi_money": int
    }
    """
    try:
        data = request.get_json()
        
        # Extract required parameters
        current_age = data.get('current_age')
        years_to_retire = data.get('years_to_retire')
        current_monthly_income = data.get('current_monthly_income')
        total_emi_money = data.get('total_emi_money')
        
        # Validate inputs
        if not all([isinstance(current_age, int),
                   isinstance(years_to_retire, int), 
                   isinstance(current_monthly_income, (int, float)), 
                   isinstance(total_emi_money, (int, float))]):
            return jsonify({
                'error': 'Invalid input types. Please provide valid numeric values.'
            }), 400
        
        # Default assumptions (hardcoded for MVP)
        inflation_rate_expenses = 0.06  # 6% inflation for expenses
        post_retirement_return = 0.07   # 7% post-retirement investment return
        life_expectancy = 80            # Life expectancy
        
        # Calculate retirement age
        retirement_age = current_age + years_to_retire
        
        # Calculate retirement duration
        retirement_duration = life_expectancy - retirement_age
        
        if retirement_duration <= 0:
            return jsonify({
                'message': 'Congratulations! You have already reached your longevity goal.',
                'total_corpus_needed': 0
            }), 200
        
        # Calculate projected monthly expenses at retirement
        projected_monthly_expenses = current_monthly_income * ((1 + inflation_rate_expenses) ** years_to_retire)
        
        # Calculate annual EMIs after retirement
        annual_emis = total_emi_money * 12
        
        # Calculate total annual expenses at retirement
        total_annual_expenses = (projected_monthly_expenses * 12) + annual_emis
        
        # Calculate real rate of return (post-retirement)
        real_rate_of_return = ((1 + post_retirement_return) / (1 + inflation_rate_expenses)) - 1
        
        # Calculate corpus needed at retirement
        if abs(real_rate_of_return) < 0.001:  # Very close to zero
            corpus_needed = total_annual_expenses * retirement_duration
        else:
            corpus_needed = (total_annual_expenses / real_rate_of_return) * (1 - (1 / (1 + real_rate_of_return) ** retirement_duration))
        
        # Prepare response
        response = {
            'total_corpus_needed': round(corpus_needed),
            'projected_monthly_expenses': round(projected_monthly_expenses),
            'total_monthly_emis': total_emi_money,
            'life_expectancy': life_expectancy,
            'inflation_assumption': int(inflation_rate_expenses * 100),
            'post_retirement_return': int(post_retirement_return * 100),
            'pre_retirement_return': 10,  # 10% pre-retirement investment return
            'retirement_age': retirement_age,
            'retirement_duration': retirement_duration
        }
        
        return jsonify(response), 200
        
    except Exception as e:
        return jsonify({
            'error': f'An error occurred: {str(e)}'
        }), 500

