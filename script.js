
document.getElementById("regForm").addEventListener("submit", function(e){
    e.preventDefault();

    let name = document.getElementById("name").value.trim();
    let email = document.getElementById("email").value.trim();
    let phone = document.getElementById("phone").value.trim();
    let event = document.getElementById("event").value;

    let msg = document.getElementById("msg");

    // Name Validation
    if(name === ""){
        msg.style.color = "red";
        msg.innerHTML = "Name cannot be empty";
        return;
    }

    // Email Validation
    let emailPattern = /^[^ ]+@[^ ]+\.[a-z]{2,3}$/;

    if(!email.match(emailPattern)){
        msg.style.color = "red";
        msg.innerHTML = "Enter a valid email address";
        return;
    }

    // Phone Validation
    let phonePattern = /^[0-9]{10}$/;

    if(!phone.match(phonePattern)){
        msg.style.color = "red";
        msg.innerHTML = "Phone number must be 10 digits";
        return;
    }

    // Event Selection Validation
    if(event === ""){
        msg.style.color = "red";
        msg.innerHTML = "Please select an event";
        return;
    }

    // Success Message
    msg.style.color = "green";
    msg.innerHTML = "Registration Successful!";

    // Clear Form
    document.getElementById("regForm").reset();
});
