const form = document.querySelector('form');

form.addEventListener('submit', function(e) {
    e.preventDefault(); // Byemna3 l-page enha t3mel reload
    
    const email = document.getElementById('email').value;
    const password = document.getElementById('password').value;

    if (email === '' || password === '') {
        alert('Please fill in all fields!');
    } else {
        console.log('Login successful with:', email);
        alert('Logged in successfully!');
    }
});