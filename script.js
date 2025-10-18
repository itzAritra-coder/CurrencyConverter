const BASE_URL=`https://api.frankfurter.dev/v1/latest`

let dropdowns= document.querySelectorAll(".dropdown select")
let btn=document.querySelector("form button")
let fromCurr=document.querySelector(".from select")
let toCurr=document.querySelector(".to select")
let mesg = document.querySelector(".msg")

for(let select of dropdowns){
    for(CurrCode in countryList){
        let NewOption = document.createElement("option")
        NewOption.innerText=CurrCode
        NewOption.value=CurrCode
        if(select.name==="from" && CurrCode==="USD" ){
            NewOption.selected="selected"
        }
        else if(select.name==="to" && CurrCode==="INR" ){
            NewOption.selected="selected"
        }
        select.append(NewOption)
    }
    select.addEventListener("change", (evt)=>{
        updateFlag(evt.target)
    })
}

const updateFlag = (element)=>{
    let currCode= element.value
    let countrycode= countryList[currCode]
    let newSrc= `https://flagsapi.com/${countrycode}/flat/64.png`
    let img=element.parentElement.querySelector("img")
    img.src=newSrc

}

btn.addEventListener("click", async (evt)=>{
    evt.preventDefault()
    let amount= document.querySelector(".amount input")
    let value=amount.value
    if(value===""|| value<1){
        value=1
        amount.value="1"
    }

    const URL=`${BASE_URL}?base=${fromCurr.value.toUpperCase()}&symbols=${toCurr.value.toUpperCase()}`
    let response = await fetch(URL)
    let data= await response.json()
    if (!data.rates || !data.rates[toCurr.value.toUpperCase()]) {
        mesg.innerText = `Conversion from ${fromCurr.value} to ${toCurr.value} is not available.`;
    } else {
        let rate = data.rates[toCurr.value.toUpperCase()];
        let finalAMT = (value * rate);
        mesg.innerText = `${value} ${fromCurr.value} = ${finalAMT} ${toCurr.value}`;
    }
})

