from flask import Flask, jsonify, request

app = Flask(__name__)

# ================= Projects Endpoint =================
@app.route('/api/projects')
def projects():
    return jsonify([
        {
            "title": "E-Chart Platform",
            "description": "Yii2 microblogging platform with login, posts, likes, and comments."
        },
        {
            "title": "AI Fraud Detection",
            "description": "Machine learning system for detecting mobile money fraud in real time."
        },
        {
            "title": "Tanzanite Analytics",
            "description": "Data analytics system for mining predictive insights."
        }
    ])

# ================= Skills Endpoint =================
@app.route('/api/skills')
def skills():
    return jsonify([
        "Data Analysis",
        "Web Development",
        "Machine Learning",
        "Communication"
    ])

# ================= Contact Endpoint =================
@app.route('/api/contact', methods=['POST'])
def contact():
    data = request.json
    # Hapa unaweza kuongeza logic ya kuhifadhi message kwenye database au kutuma email
    return jsonify({
        "message": "Message received successfully!",
        "data": data
    })

if __name__ == "__main__":
    app.run(debug=True)
