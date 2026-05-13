const checkBtn = document.getElementById('check-btn');
const clearBtn = document.getElementById('clear-btn');
const userInput = document.getElementById('user-input');
const resultsDiv = document.getElementById('results-div');

checkBtn.addEventListener('click', () => {
    const input = userInput.value.trim();
    if (!input) {
        alert('Please provide a phone number');
        return;
    }
    const isValid = telephoneCheck(input);
    resultsDiv.textContent = isValid ? `Valid US number: ${input}` : `Invalid US number: ${input}`;
});

clearBtn.addEventListener('click', () => {
    resultsDiv.textContent = '';
});

function telephoneCheck(str) {
    const regexes = [
        /^\d{10}$/,                          // 5555555555
        /^\d{3}-\d{3}-\d{4}$/,               // 555-555-5555
        /^\(\d{3}\)\d{3}-\d{4}$/,            // (555)555-5555
        /^1 \d{3}-\d{3}-\d{4}$/,             // 1 555-555-5555
        /^1 \(\d{3}\) \d{3}-\d{4}$/,         // 1 (555) 555-5555
        /^1\(\d{3}\)\d{3}-\d{4}$/,           // 1(555)555-5555
        /^1 \d{3} \d{3} \d{4}$/              // 1 555 555 5555
    ];
    return regexes.some(regex => regex.test(str));
}