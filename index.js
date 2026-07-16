const dropdowns = document.querySelectorAll(".drop-down select");

const btn = document.querySelector("button");

const fromCurr = document.querySelector(".from select");

const toCurr = document.querySelector(".to select");

let msg = document.querySelector(".msg");


// access the country code
for (let select of dropdowns) {
  for (currCode in countryList) {
    newOption = document.createElement("option");
    newOption.innerText = currCode;
    newOption.value = currCode;
    select.append(newOption);
  }

  if (select.name === "from") {
    select.value = "USD";
  } else {
    select.value = "INR";
  }

  select.addEventListener("change", (evt) => {
    updateFlag(evt.target);
  });
}

// real time currency exchange
const updateExchangeRate = async () => {
  let amount = document.querySelector(".amount input");
  let amtVal = amount.value;
  if (amtVal === "" || amtVal < 1) {
    amtVal = 1;
    amount.value = "1";
  }
  const URL = `https://open.er-api.com/v6/latest/${fromCurr.value}`;

  let response = await fetch(URL);
  let data = await response.json();

  let rate = data.rates[toCurr.value];

  let finalAmount = amtVal * rate;
  msg.innerText = `${amtVal} ${fromCurr.value} = ${finalAmount.toFixed(2)} ${toCurr.value}`;
};

// flag update 
const updateFlag = (element) => {
  let currCode = element.value;
  let countryCode = countryList[currCode];
  let newSrc = `https://flagsapi.com/${countryCode}/flat/64.png`;
  let img = element.parentElement.querySelector("img");
  img.src = newSrc;
};

btn.addEventListener("click", (dets) => {
  dets.preventDefault();
  updateExchangeRate();
});

window.addEventListener("load", () => {
  updateExchangeRate();
});
