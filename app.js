const API_URL = "https://jsonplaceholder.typicode.com/users";
//https://api.freeprojectapi.com/api/UserApp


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






//---login----------

async function login() {

    let email = document.getElementById("loginEmail").value;
    let password = document.getElementById("loginPassword").value;

    if (email === "" || password === "") {
        alert("Enter Email and Password");
        return;

    }

    try {
        let data = await apiRequest("/login", "POST", {

            emailId: email,
            password: password

        });

        let result = data.data || data;
        let token = result.accessToken || result.token || result.jwtToken;

        if (!token) {
            throw new Error("Access Token not found");

        }

        sessionStorage.setItem("accessToken", token);
        sessionStorage.setItem("refreshToken", result.refreshToken || "");
        showDashboard();

    }

    catch (error) {
        alert(error.message);

    }

}


//-----------------register--------

async function register() {

    let name = document.getElementById("registerName").value;
    let email = document.getElementById("registerEmail").value;
    let password = document.getElementById("registerPassword").value;

    if (name === "" || email === "" || password === "") {
        alert("Fill all Details");
        return;

    }

    let registerData = {

        fullName: name,
        emailId: email,
        password: password

    };

    try {
        let data = await apiRequest("/CreateNewUser", "POST", registerData);
        alert("Registration Successful");
        showLogin();

    }

    catch (error) {
        alert(error.message);

    }
}



//-------------Dashboard----------------

function showDashboard() {
    document.getElementById("loginSection").style.display = "none";
    document.getElementById("dashboardSection").style.display = "block";
    getAllUsers();
}

//----get all users------

async function getAllUsers() {

    try {
        let data = await apiRequest("/GetAllUsers");
        console.log("Users response:", data);

        let users = data.data || data;
        displayUsers(Array.isArray(users) ? users : []);
    }

    catch (error) {
        alert(error.message);
    }
}


//-----------display users--------

function displayUsers(users) {

    let table = document.getElementById("userTable");
    table.innerHTML = "";

    users.forEach(function(user) {
        let row = `

            <tr>

                <td>${user.customerId || user.id || ""}</td>
                <td>${user.fullName || user.name || ""}</td>
                <td>${user.emailId || user.email || ""}</td>

            </tr>
        `;
        table.innerHTML += row;
    });
}


//---------search user------------

function showSearch() {

    document.getElementById("searchSection").style.display = "block";
    document.getElementById("resetSection").style.display = "none";
    document.getElementById("updateSection").style.display = "none";

}


async function searchUsers() {

    let searchText = document.getElementById("searchText").value;
    let pageNumber = document.getElementById("pageNumber").value;
    let pageSize = document.getElementById("pageSize").value;

    try {
        let url = "/searchUsers?searchText=" + encodeURIComponent(searchText)
            + "&pageNumber=" + pageNumber
            + "&pageSize=" + pageSize;

        let data = await apiRequest(url);
        let users = data.data || [];
        displayUsers(Array.isArray(users) ? users : []);

    }

    catch (error) {
        alert(error.message);

    }

}



//Password Reset

function showReset() {

    document.getElementById("resetSection").style.display = "block";
    document.getElementById("searchSection").style.display = "none";
    document.getElementById("updateSection").style.display = "none";
}


async function sendOTP() {

    let email = document.getElementById("resetEmail").value;

    if (email === "") {
        alert("Enter Email");
        return;
    }

    try {
        let data = await apiRequest(
            "/send-reset-otp?emailId=" + encodeURIComponent(email),
            "POST"

        );
        alert(data.message || "OTP Request Sent");
    }

    catch (error) {
        alert(error.message);
    }
}


async function verifyOTP() {

    let email = document.getElementById("resetEmail").value;
    let otp = document.getElementById("otp").value;
    let password = document.getElementById("newPassword").value;

    if (email === "" || otp === "" || password === "") {
        alert("Fill all fields");
        return;

    }
    alert("Verify OTP API Request Body must match Swagger Schema");
}




//Update Password


function showUpdate() {

    document.getElementById("updateSection").style.display = "block";
    document.getElementById("searchSection").style.display = "none";
    document.getElementById("resetSection").style.display = "none";

}


async function updatePassword() {

    let customerId = document.getElementById("customerId").value;

    if (customerId === "") {
        alert("Enter Customer ID");
        return;
    }
    alert("Update Password Request Body must match Swagger Schema");
}


//Refresh Token


async function refreshToken() {

    let refresh = sessionStorage.getItem("refreshToken");
    let access = sessionStorage.getItem("accessToken");
    let email = document.getElementById("loginEmail").value;

    try {
        let data = await apiRequestWithoutAuth("/refresh", {

            emailId: email,
            token: access,
            refreshToken: refresh
        });

        let result = data.data || data;
        let newToken = result.accessToken || result.token;

        if (!newToken) {
            throw new Error("New token not found");
        }

        sessionStorage.setItem("accessToken", newToken);

        if (result.refreshToken) {
            sessionStorage.setItem("refreshToken", result.refreshToken);

        }
        alert("Token Refreshed Successfully");

    }

    catch (error) {
        alert(error.message);

    }

}


async function apiRequestWithoutAuth(url, body) {

    let response = await fetch(API_URL + url, {

        method: "POST",
        headers: {
            "Content-Type": "application/json"

        },

        body: JSON.stringify(body)

    });

    let data = await response.json();
    if (!response.ok || data.result === false) {
        throw new Error(data.message || "Refresh Failed");

    }

    return data;

}



//-----logout-------------------

function logout(){

    sessionStorage.clear();
    document.getElementById("dashboardSection").style.display = "none";
    document.getElementById("loginSection").style.display = "block";
    showLogin();
}
