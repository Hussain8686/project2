const BASE_URL =  "https://api.frankfurter.dev/v2/rate";
const dropdowns = document.querySelectorAll(".dropdown select");
const btn = document.querySelector("button");
const fromCurr = document.querySelector(".from select");
const toCurr = document.querySelector(".to select");
const msg = document.querySelector(".msg")
const popup = document.querySelector(".popup");


document.addEventListener("load",() => {
    
})
for(let select of dropdowns){
    for (currCode in countryList) {
        let newOption = document.createElement("option");
        newOption.innerText =currCode;
        newOption.value = currCode;
        if(select.name === "from" && currCode === "USD"){
            newOption.selected = "selected";
        } else if (select.name === "To" && currCode === "INR"){
            newOption.selected = true;
        }
        select.append(newOption);
    }

    select.addEventListener("change",(evt) => {
        updateFlag(evt.target);
    });
}


const updateFlag = (element) =>{
    let currCode = element.value;
    let countryCode = countryList[currCode];
    let newSrc = `https://flagsapi.com/${countryCode}/flat/64.png`;
    let img = element.parentElement.querySelector("img");
    img.src = newSrc
}

btn.addEventListener("click", async (evt) =>{
    evt.preventDefault();
    let amount = document.querySelector(".amount input");
    let amtVal =  amount.value;
    if(amtVal ==="" || amtVal < 1 ){
        amtVal =1;
        amount.value = "1";
    }else if (isNaN(amtVal)){
        popup.innerText = "Please enter a valid number";
        popup.style.display = "large";
    }else{
        popup.innerText = "";
    }

    const URL = `${BASE_URL}/${fromCurr.value}/${toCurr.value}`;
    let response = await fetch(URL);
    let data = await response.json();
    let rate = data.rate;
    console.log(rate);


     let finalAmount = amtVal * rate;
     msg.innerText = `${amtVal} ${fromCurr.value} = ${finalAmount} ${toCurr.value}`

});

// add feature -button;
// add feature - form
// let URL ="https://catfact.ninja/fact";

// fetch(URL)
// .then((res) => {
//     console.log(res);
//     console.log(res.json());
// })
// .catch((err) =>{
//     console.log("Error",err);
// })