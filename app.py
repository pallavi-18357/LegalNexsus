from flask import Flask, render_template, request, jsonify

app = Flask(__name__)

@app.route("/")
def home():
    return render_template("index.html")  

@app.route("/chat", methods=['POST'])
def user_query():
    try:
        data = request.get_json()
        if not data:
            return jsonify({"result": "Please provide a query."}), 400
        
        query = data.get('query')
        if not query:
            return jsonify({"result": "Please provide a query."}), 400

        query_type = processQuery(query)
        result = None
        
        if query_type == 0:
            # Divisions
            result = "The Department of Justice has the following divisions:\n1. Appointments\n2. National Mission for Justice Delivery & Legal Reforms\n3. Access to Justice\n4. eCourts\n5. Justice-I\n6. Justice-II\n7. Administration"
        elif query_type == 1:
            # Judges Appointed
            result = judgesAppointed(query)
            # Convert DataFrame to string if needed
            import pandas as pd
            if isinstance(result, pd.DataFrame):
                result = result.to_string(index=False)
        elif query_type == 2:
            # Judges Vacancy
            result = "For vacancy information, please visit: https://doj.gov.in/vacancy-position/"
        elif query_type == 3:
            # Case Pendency
            result = casePendency(query)
            # Convert list/dict to string if needed
            if isinstance(result, (list, dict)):
                import json
                result = json.dumps(result, indent=2, ensure_ascii=False)
        elif query_type == 4:
            # Live Stream
            result = liveStream(query)
        elif query_type == 6:
            # Laws
            from modules import legal_info
            result = legal_info.get_laws_info(query)
        elif query_type == 7:
            # Legal Services
            from modules import legal_info
            result = legal_info.get_legal_services_info(query)
        elif query_type == 8:
            # Complaints
            from modules import legal_info
            result = legal_info.get_complaints_info(query)
        elif query_type == 9:
            # Case Status
            from modules import legal_info
            result = legal_info.get_case_status_info(query)
        elif query_type == 10:
            # Rights
            from modules import legal_info
            result = legal_info.get_rights_info(query)
        elif query_type == 11:
            # Government Schemes
            from modules import legal_info
            result = legal_info.get_govt_schemes_info(query)
        else:
            # Default/Unknown query type
            result = """I'm here to help you with legal information! I can assist you with:

📚 **Available Services:**
• Laws & Legal Information
• Legal Services & Legal Aid
• Filing Complaints
• Case Status Check
• Legal Rights
• Government Schemes
• Divisions of DOJ
• Judges Information
• Case Pendency
• Live Court Streaming

💡 **Try asking:**
- "What are my legal rights?"
- "How to file a complaint?"
- "Where can I get legal help?"
- "How to check case status?"
- "Tell me about government schemes"
- "What laws apply to my situation?"

Please ask me a specific question, and I'll provide detailed information!"""

        if result is None:
            result = "I'm sorry, I couldn't process your request. Please try again."
        
        # Ensure result is a string
        if not isinstance(result, str):
            result = str(result)

        return jsonify({"result": result})
    except Exception as e:
        return jsonify({"result": f"An error occurred: {str(e)}"}), 500

def processQuery(query):
    from modules import trainedModel
    tempModel=trainedModel.model
    tempVec = trainedModel.v
    return trainedModel.threshold(query, tempModel, tempVec, threshold=0.5)

def casePendency(courtType):
    from modules import case_pendency
    return case_pendency.case(courtType)

def liveStream(courtType):
    from modules import live_streaming
    return live_streaming.live(courtType)

def judgesAppointed(courtType):
    from modules import judges_appointed
    return judges_appointed.judge(courtType)

if __name__ == "__main__":
    import os
    port = int(os.environ.get('PORT', 5000))
    app.run(host='0.0.0.0', port=port, debug=False)
