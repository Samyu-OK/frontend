function setError(id, mgs) {
    document.getElementById(id).innerText = mgs;

    var input = id.replace("Error", "");
    var inputfield = document.getElementById(input);
    inputfield.classList.add("errorborder");
    inputfield.classList.remove("successborder");
}

function setSuccess(id) {
    document.getElementById(id).innerText = "";
    var input = id.replace("Error", "");
    var inputfield = document.getElementById(input);
    inputfield.classList.remove("errorborder");
    inputfield.classList.add("successborder");
}

var mydata = document.getElementById("myform");

if (mydata) {
    mydata.addEventListener("submit", function(e) {
        e.preventDefault();

        var finame = document.getElementById("fname").value.trim();
        var laname = document.getElementById("lname").value.trim();
        var emails = document.getElementById("mails").value.trim();
        var phoneno = document.getElementById("phones").value.trim();
        var mess = document.getElementById("message").value.trim();

        var formfill = true;
        var phonespat = /^\d{10}$/;
        var emailspat = /^([a-zA-Z0-9_\.\-])+\@(([a-zA-Z0-9\-])+\.)+([a-zA-Z0-9]{2,4})+$/;


        if (finame === "") {
            setError("fnameError", "Please enter your First Name");
            formfill = false;
        } else {
            setSuccess("fnameError");
        }

        
        if (laname === "") {
            setError("lnameError", "Please enter your Last Name");
            formfill = false;
        } else {
            setSuccess("lnameError");
        }

        
        if (!emailspat.test(emails)) {
            setError("mailsError", "Please enter a valid Email");
            formfill = false;
        } else {
            setSuccess("mailsError");
        }


        if (phoneno === "") {
            setError("phonesError", "Please enter Mobile Number");
            formfill = false;
        } else if (!phonespat.test(phoneno)) {
            setError("phonesError", "Mobile Number must be 10 digits");
            formfill = false;
        } else {
            setSuccess("phonesError");
        }

        if (mess === "") {
            setError("messageError", "Please enter Message");
            formfill = false;
        } else if (mess< 100) {
            setError("messageError", "Message must be at least 100 characters");
            formfill = false;
        } else {
            setSuccess("messageError");
        }

        if (!formfill) return;


        var formsdata = {
            Name: finame,
            Last: laname,
            Email: emails,
            Phone: phoneno,
            Message: mess
        };
        alert("Sent Successfully");
        console.log(formsdata);

        console.log(finame);
        console.log(laname);
        console.log(emails);
        console.log(phoneno);
        console.log(mess);
        mydata.reset();
    });
}

const menubar = document.querySelector('.menubar');
const menu = document.querySelector('.menu');

menubar.addEventListener('click', () => {
    menu.classList.toggle('active');
});
