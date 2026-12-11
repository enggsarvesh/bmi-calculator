document.getElementById("bmiform").addEventListener('submit', function(e) {
    e.preventDefault();

    const gender = document.getElementById("gender").value;
    const age = parseInt(document.getElementById("age").value);
    const heightFeet = parseInt(document.getElementById("height-feet").value);
    const heightInches = parseInt(document.getElementById("height-inches").value);
    const weight = parseFloat(document.getElementById("weight").value);

    // Check heightInches >= 0 so exact feet (e.g., 5'0") still work
    if (gender && age > 0 && heightFeet > 0 && heightInches >= 0 && weight > 0) {
        const heightInMeters = (heightFeet * 12 + heightInches) * 0.0254;
        const bmi = weight / (heightInMeters ** 2);
        
        // Fixed typo: removed the 's' in getElementById
        const result = document.getElementById("result");

        let category = '';

        if (bmi < 18.5) {
            category = 'Underweight';
        } else if (bmi < 25) {
            category = 'Normal Weight';
        } else if (bmi < 30) {
            category = 'Overweight';
        } else {
            category = 'Obese';
        }

        let resultMessage = "Your BMI: " + bmi.toFixed(2) + "<br/>";
        resultMessage += "Category: " + category;

        result.innerHTML = resultMessage;
    } else {
        alert("Please enter valid numbers for all fields.");
    }
});
