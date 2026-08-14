document
.getElementById("signupForm")
.addEventListener("submit", function(event){

    event.preventDefault();


    let isValid = true;


    let name = document.getElementById("name").value.trim();

    let email = document.getElementById("email").value.trim();

    let phone = document.getElementById("phone").value.trim();

    let password = document.getElementById("password").value.trim();

    let confirmPassword = document.getElementById("confirmPassword").value.trim();



    // Name Validation

    if(name === ""){

        showError("nameError","Name is required");

        isValid=false;

    }
    else{

        clearError("nameError");

    }



    // Email Validation

    let emailPattern=/^[^\s@]+@[^\s@]+\.[^\s@]+$/;


    if(!emailPattern.test(email)){

        showError("emailError","Enter valid email");

        isValid=false;

    }

    else{

        clearError("emailError");

    }



    // Phone Validation

    let phonePattern=/^[0-9]{10}$/;


    if(!phonePattern.test(phone)){

        showError(
            "phoneError",
            "Enter valid 10 digit phone number"
        );

        isValid=false;

    }

    else{

        clearError("phoneError");

    }




    // Password Validation


    if(password.length < 6){

        showError(
            "passwordError",
            "Password must contain minimum 6 characters"
        );

        isValid=false;

    }

    else{

        clearError("passwordError");

    }





    // Confirm Password


    if(password !== confirmPassword){

        showError(
            "confirmPasswordError",
            "Passwords do not match"
        );

        isValid=false;

    }

    else{

        clearError("confirmPasswordError");

    }




    // Success


    if(isValid){

        let success=document.getElementById("successMessage");

        success.innerHTML="Signup Successful!";

        success.style.display="block";


        document.getElementById("signupForm").reset();



        setTimeout(()=>{

            success.style.display="none";

        },3000);

    }


});





function showError(id,message){

    document.getElementById(id).innerHTML=message;

}



function clearError(id){

    document.getElementById(id).innerHTML="";

}





function togglePassword(id){

    let input=document.getElementById(id);


    if(input.type==="password"){

        input.type="text";

    }

    else{

        input.type="password";

    }

}