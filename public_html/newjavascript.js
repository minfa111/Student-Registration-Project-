document.getElementById("studentForm")
.addEventListener("submit", function(event) {

    event.preventDefault();

    let name = document.getElementById("name").value;
    let regno = document.getElementById("regno").value;
    let email = document.getElementById("email").value;
    let mobile = document.getElementById("mobile").value;
    let cgpa = document.getElementById("cgpa").value;
    let domain = document.getElementById("domain").value;

    if (cgpa < 0 || cgpa > 10) {
        alert("Please enter a valid CGPA between 0 and 10.");
        return;
    }

    alert(
        "Registration Successful!\n\n" +
        "Name: " + name +
        "\nRoll Number: " + regno +
        "\nEmail: " + email +
        "\nMobile: " + mobile +
        "\nCGPA: " + cgpa +
        "\nDomain: " + domain
    );

});

