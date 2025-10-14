document.addEventListener('DOMContentLoaded', () => {
    const inquiryForm = document.getElementById('inquiryForm');
    const formStatus = document.getElementById('formStatus');

    inquiryForm.addEventListener('submit', (event) => {
        event.preventDefault(); // Prevent default form submission

        // Basic form validation
        const name = document.getElementById('name').value.trim();
        const email = document.getElementById('email').value.trim();
        const message = document.getElementById('message').value.trim();

        if (!name || !email || !message) {
            formStatus.textContent = 'Please fill in all required fields.';
            formStatus.style.color = 'red';
            return;
        }

        // Simulate form submission
        formStatus.textContent = 'Submitting your inquiry...';
        formStatus.style.color = 'orange';

        setTimeout(() => {
            // In a real application, you would send this data to a server
            // using fetch() or XMLHttpRequest.
            console.log('Inquiry Submitted:', {
                name: name,
                email: email,
                phone: document.getElementById('phone').value.trim(),
                propertyId: document.getElementById('propertyId').value.trim(),
                message: message
            });

            formStatus.textContent = 'Your inquiry has been sent successfully!';
            formStatus.style.color = 'green';
            inquiryForm.reset(); // Clear the form
        }, 1500); // Simulate network delay
    });
});