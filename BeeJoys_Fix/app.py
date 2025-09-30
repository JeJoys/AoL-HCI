import os
import logging
from flask import Flask, render_template, request, flash, redirect, url_for, jsonify

# Configure logging
logging.basicConfig(level=logging.DEBUG)

# Create Flask app
app = Flask(__name__)
app.secret_key = os.environ.get("SESSION_SECRET", "dev-secret-key")

@app.route('/')
def index():
    """Render the home page"""
    return render_template('index.html')

@app.route('/about')
def about():
    """Render the about page"""
    return render_template('about.html')

@app.route('/contact')
def contact():
    """Render the contact page"""
    return render_template('contact.html')

@app.route('/book')
def book():
    """Render the booking page"""
    destination = request.args.get('destination', 'Bali')
    return render_template('book.html', destination=destination)

@app.route('/destination')
def destination():
    """Render the destinations page"""
    return render_template('destination.html')

@app.route('/api/submit-contact', methods=['POST'])
def submit_contact():
    """Handle contact form submission"""
    # Get form data
    name = request.form.get('name', '')
    email = request.form.get('email', '')
    message = request.form.get('message', '')
    
    # Simple server-side validation as a backup
    if not all([name, email, message]):
        return jsonify({
            'success': False,
            'message': 'Mohon lengkapi semua bidang yang diperlukan'
        })
    
    # Log form submission
    logging.debug(f"Contact form submitted with: {name}, {email}, message length: {len(message)}")
    
    # In a real application, you would save to database, send email, etc.
    # For this example, we'll just return success
    return jsonify({
        'success': True,
        'message': 'Pesan Anda telah terkirim. Kami akan segera menghubungi Anda.'
    })

@app.route('/api/submit-booking', methods=['POST'])
def submit_booking():
    """Handle booking form submission"""
    # Get form data
    name = request.form.get('name', '')
    phone = request.form.get('hp', '')
    city = request.form.get('city', '')
    address = request.form.get('address', '')
    departure_date = request.form.get('departureDate', '')
    return_date = request.form.get('returnDate', '')
    departure_airport = request.form.get('departureAirport', '')
    participants = request.form.get('participants', '')
    
    # Simple server-side validation as a backup
    if not all([name, phone, city, address, departure_date, return_date, departure_airport, participants]):
        return jsonify({
            'success': False,
            'message': 'Mohon lengkapi semua bidang yang diperlukan'
        })
    
    # Log booking submission
    logging.debug(f"Booking submitted with: {name}, {phone}, {city}, {departure_date} to {return_date}, participants: {participants}")
    
    # In a real application, you would save to database, send email, etc.
    # For this example, we'll just return success
    return jsonify({
        'success': True,
        'message': 'Booking Anda telah terkirim. Kami akan segera menghubungi Anda untuk konfirmasi.'
    })

@app.errorhandler(404)
def page_not_found(e):
    """Handle 404 errors"""
    return render_template('404.html'), 404

if __name__ == '__main__':
    app.run(host='0.0.0.0', port=5000, debug=True)
