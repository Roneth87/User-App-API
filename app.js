const API = "https://api.freeprojectapi.com/api/UserApp";


// Get Saved Token

function getToken() {

    return sessionStorage.getItem("accessToken");

}


// API Request Function

async function apiRequest(url, method = "GET", body = null) {

    let headers = {
        "Content-Type": "application/json"

    };

    if (getToken()) {

        headers["Authorization"] = "Bearer " + getToken();

    }

    let options = {

        method: method,
        headers: headers

    };

    if (body !== null) {

        options.body = JSON.stringify(body);

    }

    let response = await fetch(API_URL + url, options);
    let data = await response.json();

    if (!response.ok || data.result === false) {

        throw new Error(data.message || "Request Failed");

    }
    return data;

}



//-----show login and register forms-----

function showRegister() {

    document.getElementById("loginForm").style.display = "none";
    document.getElementById("registerForm").style.display = "block";
}


function showLogin() {

    document.getElementById("registerForm").style.display = "none";
    document.getElementById("loginForm").style.display = "block";
}