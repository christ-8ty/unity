const fundingForm =
    document.getElementById("fundingForm");

const fundAmount =
    document.getElementById("fundAmount");

const continueFunding =
    document.getElementById("continueFunding");

const methods =
    document.querySelectorAll(".fund-method");

const bankFlow =
    document.getElementById("bankTransferFlow");

const cardFlow =
    document.getElementById("cardFlow");

const processingFlow =
    document.getElementById("processingFlow");

const successFlow =
    document.getElementById("successFlow");

const transferAmount =
    document.getElementById("transferAmount");

const processingAmount =
    document.getElementById("processingAmount");

const successAmount =
    document.getElementById("successAmount");

const bankTimer =
    document.getElementById("bankTimer");

const processingTimer =
    document.getElementById("processingTimer");

const copyAccount =
    document.getElementById("copyAccount");

const accountNumber =
    document.getElementById("accountNumber");

const transferMade =
    document.getElementById("transferMade");

const cancelBank =
    document.getElementById("cancelBank");

const cancelCard =
    document.getElementById("cancelCard");

const cardForm =
    document.getElementById("cardForm");



let selectedMethod = "bank";

let selectedAmount = 0;

let timerInterval;



/* =====================================
   SELECT PAYMENT METHOD
===================================== */

methods.forEach(method => {

    method.addEventListener("click", () => {

        methods.forEach(item => {
            item.classList.remove("selected");
        });


        method.classList.add("selected");


        selectedMethod =
            method.dataset.method;

    });

});



/* =====================================
   QUICK AMOUNTS
===================================== */

document
    .querySelectorAll(".amount-options button")
    .forEach(button => {

        button.addEventListener("click", () => {

            fundAmount.value =
                button.dataset.amount;

        });

    });



/* =====================================
   CONTINUE
===================================== */

continueFunding.addEventListener("click", () => {

    selectedAmount =
        Number(fundAmount.value);


    if (
        !selectedAmount ||
        selectedAmount <= 0
    ) {

        alert("Enter the amount you want to add.");

        fundAmount.focus();

        return;

    }


    fundingForm.style.display = "none";


    if (selectedMethod === "bank") {

        openBankTransfer();

    } else {

        openCardPayment();

    }

});



/* =====================================
   BANK TRANSFER
===================================== */

function openBankTransfer() {

    transferAmount.textContent =
        formatMoney(selectedAmount);


    bankFlow.classList.add("active");


    startTimer(
        5,
        bankTimer,
        () => {

            showProcessing();

        }
    );

}



/* =====================================
   CARD PAYMENT
===================================== */

function openCardPayment() {

    cardFlow.classList.add("active");

}



/* =====================================
   CARD SUBMISSION
===================================== */

cardForm.addEventListener("submit", event => {

    event.preventDefault();


    /*
       Prototype only.

       In a real banking system,
       CVV/PIN must NOT be stored
       or processed by your own
       frontend/backend.

       Use a PCI-compliant payment
       processor instead.
    */


    cardFlow.classList.remove("active");

    showProcessing();

});



/* =====================================
   USER CONFIRMS BANK TRANSFER
===================================== */

transferMade.addEventListener("click", () => {

    clearInterval(timerInterval);

    bankFlow.classList.remove("active");

    showProcessing();

});



/* =====================================
   PROCESSING
===================================== */

function showProcessing() {

    processingAmount.textContent =
        formatMoney(selectedAmount);


    processingFlow.classList.add("active");


    startTimer(
        5,
        processingTimer,
        () => {

            completeDeposit();

        }
    );

}



/* =====================================
   COMPLETE DEPOSIT
===================================== */

function completeDeposit() {

    clearInterval(timerInterval);


    processingFlow.classList.remove("active");


    successAmount.textContent =
        formatMoney(selectedAmount);


    successFlow.classList.add("active");


    /*
       Prototype balance update.

       This only exists in the browser.
       A real banking system would update
       the balance on a secure backend
       after payment confirmation.
    */

    const oldBalance = 1250000;

    const newBalance =
        oldBalance + selectedAmount;


    localStorage.setItem(
        "demoBalance",
        newBalance
    );

}



/* =====================================
   COUNTDOWN TIMER
===================================== */

function startTimer(
    seconds,
    element,
    onComplete
) {

    clearInterval(timerInterval);


    let remaining = seconds;


    updateTimer(
        remaining,
        element
    );


    timerInterval =
        setInterval(() => {

            remaining--;


            updateTimer(
                remaining,
                element
            );


            if (remaining <= 0) {

                clearInterval(timerInterval);

                onComplete();

            }

        }, 1000);

}



function updateTimer(
    seconds,
    element
) {

    const minutes =
        Math.floor(seconds / 60);

    const secs =
        seconds % 60;


    element.textContent =
        `${String(minutes).padStart(2, "0")}:${String(secs).padStart(2, "0")}`;

}



/* =====================================
   COPY ACCOUNT NUMBER
===================================== */

copyAccount.addEventListener("click", async () => {

    try {

        await navigator.clipboard.writeText(
            accountNumber.textContent
        );


        copyAccount.textContent =
            "Copied!";


        setTimeout(() => {

            copyAccount.textContent =
                "Copy";

        }, 1500);


    } catch {

        alert(
            "Account number: " +
            accountNumber.textContent
        );

    }

});



/* =====================================
   CANCEL
===================================== */

cancelBank.addEventListener("click", resetPage);

cancelCard.addEventListener("click", resetPage);


function resetPage() {

    clearInterval(timerInterval);


    bankFlow.classList.remove("active");

    cardFlow.classList.remove("active");

    processingFlow.classList.remove("active");

    successFlow.classList.remove("active");


    fundingForm.style.display = "block";

}



/* =====================================
   FORMAT MONEY
===================================== */

function formatMoney(amount) {

    return "₦" +
        Number(amount).toLocaleString(
            "en-NG",
            {
                minimumFractionDigits: 2,
                maximumFractionDigits: 2
            }
        );

}