// More / Less text
function showMore() {
    document.getElementById("text").innerText = "Pakistan is a largest country.";
}
function showLess() {
    document.getElementById("text").innerText = "Pakistan is a";
}

// Form validation
function checkForm() {
    var name = document.getElementById("name").value.trim();
    var email = document.getElementById("email").value.trim();

    if (name == "") {
        alert("Please enter your name");
        return false;
    }
    if (email == "") {
        alert("Please enter your email");
        return false;
    }
    alert("Form submitted");
    return false;  // prevent actual submit for demo
}

// Show/hide image
function showImage() {
    var box = document.getElementById("imageBox");
    box.innerHTML = '<img src="images/surprise.jpg" alt="Surprise">';
}
function hideImage() {
    var box = document.getElementById("imageBox");
    box.innerHTML = "";
}
