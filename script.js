function registerUser() {
    let username = document.getElementById("username").value.trim();
    let email = document.getElementById("email").value.trim();
    let gender = document.getElementById("gender").value.trim();
    let phone = document.getElementById("phone").value.trim();
    let status = document.getElementById("status").value.trim();

    if (!phone.startsWith("255") || phone.length !== 12 || isNaN(phone)) {
        alert("Phone number must start with 255 and have 12 digits.");
        return;
    }

    let result = `<strong>Registration Successful</strong><br>
      Username: ${username}<br>
      Email: ${email}<br>
      Gender: ${gender}<br>
      Phone: ${phone}<br>
      Marital Status: ${status}<br>`;

    document.getElementById("output").innerHTML = result;
}
