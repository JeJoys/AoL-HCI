document.addEventListener('DOMContentLoaded', function() {
    // Get the booking form element
    const bookingForm = document.getElementById('bookingForm');
    
    if (bookingForm) {
        // Add event listener for form submission
        bookingForm.addEventListener('submit', function(event) {
            // Prevent the form from submitting by default
            event.preventDefault();
            
            // Validate the form
            if (validateForm(bookingForm)) {
                // If validation passes, show success message or redirect
                alert('Booking form submitted successfully!');
                // In a real app, you might submit via AJAX or redirect
                // bookingForm.submit();
                window.location.href = 'index.html';
            }
        });
        
        // Add real-time validation on input fields
        const formInputs = bookingForm.querySelectorAll('input, select, textarea');
        formInputs.forEach(input => {
            input.addEventListener('blur', function() {
                validateField(input);
            });
            
            // For date inputs, also check on change
            if (input.type === 'date') {
                input.addEventListener('change', function() {
                    validateField(input);
                });
            }
        });
    }
    
    // Contact form validation
    const contactForm = document.getElementById('contactForm');
    
    if (contactForm) {
        contactForm.addEventListener('submit', function(event) {
            event.preventDefault();
            
            if (validateForm(contactForm)) {
                alert('Message sent successfully!');
                window.location.href = 'index.html';
            }
        });
        
        const contactInputs = contactForm.querySelectorAll('input, textarea');
        contactInputs.forEach(input => {
            input.addEventListener('blur', function() {
                validateField(input);
            });
        });
    }
    
    // Function to validate the entire form
    function validateForm(form) {
        let isValid = true;
        
        // Validate each input field
        const formInputs = form.querySelectorAll('input, select, textarea');
        formInputs.forEach(input => {
            if (!validateField(input)) {
                isValid = false;
            }
        });
        
        return isValid;
    }
    
    // Function to validate individual fields
    function validateField(field) {
        let isValid = true;
        
        // Reset previous validation state
        field.classList.remove('is-valid', 'is-invalid');
        
        // Get the error feedback element
        let feedback = field.nextElementSibling;
        if (!feedback || !feedback.classList.contains('invalid-feedback')) {
            // Create feedback element if it doesn't exist
            feedback = document.createElement('div');
            feedback.className = 'invalid-feedback';
            field.parentNode.insertBefore(feedback, field.nextSibling);
        }
        
        // Check if the field is required and empty
        if (field.hasAttribute('required') && !field.value.trim()) {
            setInvalid(field, feedback, 'Bidang ini wajib diisi');
            isValid = false;
        } 
        // Validate email field
        else if (field.type === 'email' && field.value.trim()) {
            if (!isValidEmail(field.value)) {
                setInvalid(field, feedback, 'Masukkan alamat email yang valid');
                isValid = false;
            }
        } 
        // Validate phone field (if not empty)
        else if (field.id === 'phone' || field.id === 'hp' && field.value.trim()) {
            if (!isValidPhone(field.value)) {
                setInvalid(field, feedback, 'Masukkan nomor telepon yang valid');
                isValid = false;
            }
        }
        // Validate date fields
        else if (field.type === 'date' && field.value) {
            const selectedDate = new Date(field.value);
            const today = new Date();
            today.setHours(0, 0, 0, 0);
            
            if (field.id === 'departureDate' && selectedDate < today) {
                setInvalid(field, feedback, 'Tanggal keberangkatan tidak boleh di masa lalu');
                isValid = false;
            }
            else if (field.id === 'returnDate') {
                const departureInput = document.getElementById('departureDate');
                if (departureInput && departureInput.value) {
                    const departureDate = new Date(departureInput.value);
                    if (selectedDate < departureDate) {
                        setInvalid(field, feedback, 'Tanggal kepulangan harus setelah tanggal keberangkatan');
                        isValid = false;
                    }
                }
            }
        }
        // Validate number of participants
        else if (field.id === 'participants' && field.value) {
            const value = parseInt(field.value);
            if (isNaN(value) || value < 1) {
                setInvalid(field, feedback, 'Jumlah partisipan minimal 1 orang');
                isValid = false;
            }
        }
        
        // If the field is valid and has a value, mark it as valid
        if (isValid && field.value.trim()) {
            setValid(field);
        }
        
        return isValid;
    }
    
    // Helper function to set invalid state
    function setInvalid(field, feedback, message) {
        field.classList.add('is-invalid');
        feedback.textContent = message;
    }
    
    // Helper function to set valid state
    function setValid(field) {
        field.classList.add('is-valid');
    }
    
    // Helper function to validate email format
    function isValidEmail(email) {
        const regex = /^(([^<>()\[\]\\.,;:\s@"]+(\.[^<>()\[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/;
        return regex.test(email);
    }
    
    // Helper function to validate Indonesian phone format
    function isValidPhone(phone) {
        // Allow Indonesian formats: +62, 08, 62, etc.
        const regex = /^(\+62|62|0)8[1-9][0-9]{6,10}$/;
        return regex.test(phone.replace(/[\s-]/g, ''));
    }
    
    // Destination cards click event
    const destinationCards = document.querySelectorAll('.destination-card');
    destinationCards.forEach(card => {
        card.addEventListener('click', function() {
            const destination = this.getAttribute('data-destination');
            if (destination) {
    const img = this.querySelector('img').getAttribute('src');
    const rating = this.querySelector('.rating span').textContent;

    const tripCardHTML = `
        <div class="trip-card">
            <div class="trip-header">
                <img src="${img}" alt="${destination}" class="trip-img">
                <div class="trip-info">
                    <h3>${destination}</h3>
                    <p>${rating} Stars</p>
                </div>
            </div>
        </div>
    `;

    const detailContainer = document.getElementById('trip-detail-container');
    if (detailContainer) {
        detailContainer.innerHTML = tripCardHTML;
        detailContainer.scrollIntoView({ behavior: 'smooth' }); // opsional
    }
}
        });
    });
    
    // Reset validation on form reset
    const forms = document.querySelectorAll('form');
    forms.forEach(form => {
        form.addEventListener('reset', function() {
            const inputs = form.querySelectorAll('input, select, textarea');
            inputs.forEach(input => {
                input.classList.remove('is-valid', 'is-invalid');
            });
        });
    });
    
    // Fill destination from URL parameter if available
    const urlParams = new URLSearchParams(window.location.search);
    const destination = urlParams.get('destination');
    if (destination) {
        const destinationElement = document.getElementById('destination');
        if (destinationElement) {
            destinationElement.textContent = destination;
        }
    }
});
