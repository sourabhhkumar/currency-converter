const BASE_URL = "https://cdn.jsdelivr.net/npm/@fawazahmed0/currency-api@latest/v1/currencies";

const dropdowns = document.querySelectorAll(".dropdown select");
const btn = document.querySelector("form button");
const fromCurr = document.querySelector(".from select");
const toCurr = document.querySelector(".to select");
const msg = document.querySelector(".msg");

// Fill Dropdown
for (let select of dropdowns) {

    for (let currCode in countryList) {

        let option = document.createElement("option");
        option.innerText = currCode;
        option.value = currCode;

        if (select.name === "from" && currCode === "USD") {
            option.selected = true;
        }

        if (select.name === "to" && currCode === "INR") {
            option.selected = true;
        }

        select.append(option);
    }

    select.addEventListener("change", (e) => {
        updateFlag(e.target);
    });
}


// Update Flag
function updateFlag(element) {

    let currCode = element.value;
    let countryCode = countryList[currCode];

    let src = `https://flagsapi.com/${countryCode}/flat/64.png`;

    let img = element.parentElement.querySelector("img");
    img.src = src;
}


// Button Click
btn.addEventListener("click", async (evt) => {

    evt.preventDefault();

    let amount = document.querySelector(".amount input");
    let amtVal = amount.value;

    if (amtVal === "" || amtVal < 1) {
        amtVal = 1;
        amount.value = "1";
    }

    // Correct API URL
    const URL = `${BASE_URL}/${fromCurr.value.toLowerCase()}.json`;

    let res = await fetch(URL);
    let data = await res.json();

    // Get rate
    let rate =
        data[fromCurr.value.toLowerCase()][toCurr.value.toLowerCase()];

    let finalAmount = amtVal * rate;
    msg.innerText =`${amtVal} ${fromCurr.value} =${finalAmount}${toCurr.value}`;

    console.log("Converted Amount =", finalAmount);
});
