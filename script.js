const container = document.querySelector(".main-container");
const registerBtn = document.querySelector(".register-btn");


registerBtn.addEventListener("click", () => {
    container.classList.add("active");
});

const loginBtn = document.querySelector(".login-btn");

loginBtn.addEventListener("click", () => {
    container.classList.remove("active");
});