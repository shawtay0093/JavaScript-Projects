const fromAmountElement = document.querySelector('.amount');
const convertedAmountElement = document.querySelector('.convertedAmount');
const fromCurrencyElement = document.querySelector('.fromCurrency');
const toCurrencyElement = document.querySelector('.toCurrency');
const resultElement = document.querySelector('.result');
const converterContainer = document.querySelector('.converter-container') 


// Add this here (BEFORE getExchangeRate)
const populateCurrencies = async () => {
  const response = await fetch("https://open.er-api.com/v6/latest/USD");
  const data = await response.json();

  const currencies = Object.keys(data.rates);

  currencies.forEach(code => {
    const option1 = document.createElement("option");
    const option2 = document.createElement("option");

    option1.value = option2.value = code;
    option1.textContent = option2.textContent = code;

    fromCurrencyElement.appendChild(option1);
    toCurrencyElement.appendChild(option2);
  });

  fromCurrencyElement.value = "USD";
  toCurrencyElement.value = "INR";
};

// Function to get exchange rate using API


const getExchangeRate = async ()=> {
  const amount = parseFloat(fromAmountElement.value);
  const fromCurrency = fromCurrencyElement.value;
  const toCurrency = toCurrencyElement.value;

  resultElement.textContent = "Fetching Exchange Rates..."

 try {
   //fetch data from API
    const response = await fetch(`https://open.er-api.com/v6/latest/${fromCurrency}`);
    const data = await response.json();
    console.log(data);

    const conversionRate = data.rates[toCurrency];
    const convertedAmount = (amount * conversionRate).toFixed(3);

    if(typeof conversionRate === 'undefined'){
      resultElement.textContent = "Exchange rate data is not available for selected country";
      convertedAmountElement.value = "";
    }
    else{
      convertedAmountElement.value = convertedAmount;
    resultElement.textContent = `${amount} ${fromCurrency} = ${convertedAmount} ${toCurrency}`;
    }

  } catch (error) {
      converterContainer.innerHTML = `<h2>Error while fetching exchange rates!</h2>`
    }}
  

  populateCurrencies().then(() => {
    getExchangeRate();
  });
// Fetching exchange rate when user inputs the amount
fromAmountElement.addEventListener('input', getExchangeRate);
// Fetching exchange rate when user changes the currency
fromCurrencyElement.addEventListener('change', getExchangeRate);
toCurrencyElement.addEventListener('change', getExchangeRate);
//window.addEventListener('load', getExchangeRate);