function calculateBMI() {

    let weight = document.getElementById("weight").value;
    let height = document.getElementById("height").value;

    if (weight === "" || height === "") {
        document.getElementById("result").innerHTML =
        "<span class='text-danger'>Please enter all fields.</span>";
        return;
    }

    height = height / 100;

    let bmi = weight / (height * height);

    let category = "";
    let color = "";

    if (bmi < 18.5) {
        category = "Underweight";
        color = "text-warning";
    } else if (bmi < 25) {
        category = "Normal Weight";
        color = "text-success";
    } else if (bmi < 30) {
        category = "Overweight";
        color = "text-primary";
    } else {
        category = "Obese";
        color = "text-danger";
    }

    document.getElementById("result").innerHTML = `
        <p>Your BMI is</p>
        <h3>${bmi.toFixed(2)}</h3>
        <p class="${color}">${category}</p>
    `;
}