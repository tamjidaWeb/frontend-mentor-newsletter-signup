const submitEmail = document.getElementById('submit-email-btn');
const emailInput = document.getElementById('email');
const validEmailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;


submitEmail.addEventListener('click', function(event) {
    event.preventDefault();
    const trimEmail = emailInput.value.trim();
    const emailContainer = document.getElementById('email-container');
    // emailContainer.innerHTML = '';
    const successMessage = document.createElement('p');

    if(validEmailRegex.test(trimEmail)){
        window.location.href = 'thankyou.html';
        // successMessage.innerText= 'Thank you for subscribing!';
        // successMessage.className = 'text-green-500 text-lg';
       // Clear the input field after successful submission
    }
    else{
        successMessage.innerText = 'Please enter a valid email address.';
        successMessage.className = 'text-red-500 text-lg';
    }
    emailContainer.appendChild(successMessage);
    
})

submitEmail.addEventListener('mouseover', function() {
    
})