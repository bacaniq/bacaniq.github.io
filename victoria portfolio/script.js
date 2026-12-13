
function submitMessage() {

    var name = document.getElementById("name").value;
    var email = document.getElementById("email").value;
    var message = document.getElementById("message").value;

    if (name == "" || email == "" || message == "") {
        alert("Please fill out all the fields!");
    } else {
        alert("Thank you for reaching out, " + name + "! ♡");

        document.getElementById("contactform").reset();
    }

}