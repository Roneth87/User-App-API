//---user login form--------

const API = "https://api.freeprojectapi.com/api/UserApp";

async function registerUser(){

    let name = document.getElementById("fullName").value;
    let email = document.getElementById("regEmail").value;
    let password = document.getElementById("regPassword").value;

    let user = {
        fullName: name,
        mail : email,
        password: password
    };

    let response = await fetch(API + "/CreateNewUser", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(user)
    });

    let data = await response.json();
    console.log(data);
    
}


async function loginUser() {

    let email = document.getElementById("loginEmail").value;
    let password = document.getElementById("loginPassword").value;

    let user = {
        emailId: email,
        password: password
    };

    let response = await fetch(API_URL + "/login", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(user)
    });

    let data = await response.json();
    console.log(data);
}