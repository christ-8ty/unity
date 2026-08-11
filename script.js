const balanceEye = document.getElementById("balanceEye");
const balanceAmount = document.querySelector(".balance-amount");

const balance = "₦1,250,000.00";
let isVisible = true;

balanceEye.addEventListener("click", () => {
    if (isVisible) {
        balanceAmount.firstChild.textContent = "₦•••••••• ";
        balanceEye.textContent = "◎";
        isVisible = false;
    } else {
        balanceAmount.firstChild.textContent = balance + " ";
        balanceEye.textContent = "◉";
        isVisible = true;
    }
});


