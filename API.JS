// const URL= "https://cat-fact.herokuapp.com/facts";

// const URL= "https://cat-fact.herokuapp.com/facts";
// let promise=fetch(URL);
// console.log(promise);


// const URL= "https://cat-fact.herokuapp.com/facts";

// const getFacts = async()=>{
//     console.log("getting data ...")
//     let response= await fetch(URL);
// console.log(response);
// }


// const URL= "https://cat-fact.herokuapp.com/facts";

// const getFacts = async()=>{
//     console.log("getting data ...")
//     let response= await fetch(URL);
// console.log(response.status);
// }


// const URL= "https://cat-fact.herokuapp.com/facts";

// const getFacts = async()=>{
//     console.log("getting data ...")
//     let response= await fetch(URL);
// console.log(response);
// let data=await response.json();
//     console.log(data);
// }


// const URL= "https://cat-fact.herokuapp.com/facts";

// const getFacts = async()=>{
//     console.log("getting data ...")
//     let response= await fetch(URL);
// console.log(response);
// let data=await response.json();
//     console.log(data[0]);
// }


// const URL= "https://cat-fact.herokuapp.com/facts";

// const getFacts = async()=>{
//     console.log("getting data ...")
//     let response= await fetch(URL);
// console.log(response);
// let data=await response.json();
//     console.log(data[0].text);
// }


// const URL= "https://cat-fact.herokuapp.com/facts";
// const factPara=document.querySelector("#fact");

// const getFacts = async()=>{
//     console.log("getting data ...")
//     let response= await fetch(URL);
// console.log(response);
// let data=await response.json();
//     factPara.innerText=data[0].text;
// }


// const URL= "https://cat-fact.herokuapp.com/facts";
// const factPara=document.querySelector("#fact");
// const btn=document.querySelector("#btn");

// const getFacts = async()=>{
//     console.log("getting data ...")
//     let response= await fetch(URL);
// console.log(response);
// let data=await response.json();
//     factPara.innerText=data[0].text;
// }
// btn.addEventListener("click",getFacts);


// const URL= "https://cat-fact.herokuapp.com/facts";
// const factPara=document.querySelector("#fact");
// const btn=document.querySelector("#btn");

// const getFacts = async()=>{
//     console.log("getting data ...")
//     let response= await fetch(URL);
// console.log(response);
// let data=await response.json();
//     factPara.innerText=data[0].text;
// }
// btn.addEventListener("click",getFacts);


// const URL= "https://cat-fact.herokuapp.com/facts";
// const factPara=document.querySelector("#fact");
// const btn=document.querySelector("#btn");

// const getFacts = async()=>{
//     console.log("getting data ...")
//     let response= await fetch(URL);
// console.log(response);
// let data=await response.json();
//     factPara.innerText=data[0].text;
// }
// btn.addEventListener("click",getFacts);


// const URL= "https://cat-fact.herokuapp.com/facts";
// const factPara=document.querySelector("#fact");
// const btn=document.querySelector("#btn");

// function getFacts(){
//     fetch(URL).then((response)=>{
//         return response.json();
//     }).then((data)=>{
//     console.log(data);
//     factPara.innerText=data[0].text;
//     })
// }

// btn.addEventListener("click",getFacts);


// const URL= "https://cat-fact.herokuapp.com/facts/Vishnu";
// const factPara=document.querySelector("#fact");
// const btn=document.querySelector("#btn");

// const getFacts = async()=>{
//     console.log("getting data ...")
//     let response= await fetch(URL);
// console.log(response);
// let data=await response.json();
//     factPara.innerText=data[0].text;
// }
// btn.addEventListener("click",getFacts);

// const BASE_URL="https://cdn.jsdelivr.net/gh/fawazahmed0/currency-api@1/latest/currencies/eur/jpy.json";

// const BASE_URL="https://cdn.jsdelivr.net/gh/fawazahmed0/currency-api@1/latest/currencies/eur/jpy.json";

// const dropdowns=document.querySelectorAll(".dropdown select");
// console.log(dropdowns);

// const BASE_URL="https://cdn.jsdelivr.net/gh/fawazahmed0/currency-api@1/latest/currencies/eur/jpy.json";

// const dropdowns=document.querySelectorAll(".dropdown select");
// for (codes in countryList){
//     console.log(codes);
// }

// const BASE_URL="https://cdn.jsdelivr.net/gh/fawazahmed0/currency-api@1/latest/currencies/eur/jpy.json";

// const dropdowns=document.querySelectorAll(".dropdown select");
// for (codes in countryList){
//     console.log(codes,countryList[codes]);
// }

// const BASE_URL="https://cdn.jsdelivr.net/gh/fawazahmed0/currency-api@1/latest/currencies/eur/jpy.json";

// const dropdowns=document.querySelectorAll(".dropdown select");

// for (let select of dropdowns){
//     for (currcode in countryList){
//         let newOption=document.createElement("option");
//         newOption.innerText=currcode;
//         newOption.value=currcode;
//         if(select.name==="from" && currcode==="USD"){
//             newOption.selected="selected";
//         }
//         select.append(newOption);
//     }
// }


// const BASE_URL="https://cdn.jsdelivr.net/gh/fawazahmed0/currency-api@1/latest/currencies/eur/jpy.json";

// const dropdowns=document.querySelectorAll(".dropdown select");

// for (let select of dropdowns){
//     for (currcode in countryList){
//         let newOption=document.createElement("option");
//         newOption.innerText=currcode;
//         newOption.value=currcode;
//         if(select.name==="from" && currcode==="USD"){
//             newOption.selected="selected";
//         }else if(select.name==="to" && currcode==="INR"){
//             newOption.selected="selected";
//         }
//         select.append(newOption);
//     }
// }


// const BASE_URL="https://cdn.jsdelivr.net/gh/fawazahmed0/currency-api@1/latest/currencies/eur/jpy.json";

// const dropdowns=document.querySelectorAll(".dropdown select");

// for (let select of dropdowns){
//     for (currcode in countryList){
//         let newOption=document.createElement("option");
//         newOption.innerText=currcode;
//         newOption.value=currcode;
//         if(select.name==="from" && currcode==="USD"){
//             newOption.selected="selected";
//         }else if(select.name==="to" && currcode==="INR"){
//             newOption.selected="selected";
//         }
//         select.append(newOption);
//     }
//     select.addEventListener("change",(evt)=>{
//         updateFlag(evt.target);
//     })
// }

// const updateFlag=(element)=>{
//     console.log(element);
// }


// const BASE_URL="https://cdn.jsdelivr.net/gh/fawazahmed0/currency-api@1/latest/currencies/eur/jpy.json";

// const dropdowns=document.querySelectorAll(".dropdown select");

// for (let select of dropdowns){
//     for (currcode in countryList){
//         let newOption=document.createElement("option");
//         newOption.innerText=currcode;
//         newOption.value=currcode;
//         if(select.name==="from" && currcode==="USD"){
//             newOption.selected="selected";
//         }else if(select.name==="to" && currcode==="INR"){
//             newOption.selected="selected";
//         }
//         select.append(newOption);
//     }
//     select.addEventListener("change",(evt)=>{
//         updateFlag(evt.target);
//     })
// }

// const updateFlag=(element)=>{
//     let currcode=element.value;
//     console.log(currcode);
// }


// const BASE_URL="https://cdn.jsdelivr.net/gh/fawazahmed0/currency-api@1/latest/currencies/eur/jpy.json";

// const dropdowns=document.querySelectorAll(".dropdown select");

// for (let select of dropdowns){
//     for (currcode in countryList){
//         let newOption=document.createElement("option");
//         newOption.innerText=currcode;
//         newOption.value=currcode;
//         if(select.name==="from" && currcode==="USD"){
//             newOption.selected="selected";
//         }else if(select.name==="to" && currcode==="INR"){
//             newOption.selected="selected";
//         }
//         select.append(newOption);
//     }
//     select.addEventListener("change",(evt)=>{
//         updateFlag(evt.target);
//     })
// }


// const updateFlag = (element) => {
//     let currCode = element.value;
//     let countryCode = countryList[currCode];
//     let newSrc = `https://flagsapi.com/${countryCode}/flat/64.png`;
//     let img = element.parentElement.querySelector("img");
//     img.src = newSrc;
//   };


// const BASE_URL="https://cdn.jsdelivr.net/gh/fawazahmed0/currency-api@1/latest/currencies/eur/jpy.json";

// const dropdowns=document.querySelectorAll(".dropdown select");
// const btn=document.querySelector("form button");

// for (let select of dropdowns){
//     for (currcode in countryList){
//         let newOption=document.createElement("option");
//         newOption.innerText=currcode;
//         newOption.value=currcode;
//         if(select.name==="from" && currcode==="USD"){
//             newOption.selected="selected";
//         }else if(select.name==="to" && currcode==="INR"){
//             newOption.selected="selected";
//         }
//         select.append(newOption);
//     }
//     select.addEventListener("change",(evt)=>{
//         updateFlag(evt.target);
//     })
// }

// const updateFlag = (element) => {
//     let currCode = element.value;
//     let countryCode = countryList[currCode];
//     let newSrc = `https://flagsapi.com/${countryCode}/flat/64.png`;
//     let img = element.parentElement.querySelector("img");
//     img.src = newSrc;
//   };

//   btn.addEventListener("click",(evt)=>{
//     evt.preventDefault();
//     let amount=document.querySelector(".amount input");
//     let amtVal=amount.value;
//     console.log(amtVal);
//   })


// const BASE_URL="https://cdn.jsdelivr.net/gh/fawazahmed0/currency-api@1/latest/currencies/eur/jpy.json";

// const dropdowns=document.querySelectorAll(".dropdown select");
// const btn=document.querySelector("form button");

// for (let select of dropdowns){
//     for (currcode in countryList){
//         let newOption=document.createElement("option");
//         newOption.innerText=currcode;
//         newOption.value=currcode;
//         if(select.name==="from" && currcode==="USD"){
//             newOption.selected="selected";
//         }else if(select.name==="to" && currcode==="INR"){
//             newOption.selected="selected";
//         }
//         select.append(newOption);
//     }
//     select.addEventListener("change",(evt)=>{
//         updateFlag(evt.target);
//     })
// }

// const updateFlag = (element) => {
//     let currCode = element.value;
//     let countryCode = countryList[currCode];
//     let newSrc = `https://flagsapi.com/${countryCode}/flat/64.png`;
//     let img = element.parentElement.querySelector("img");
//     img.src = newSrc;
//   };

//   btn.addEventListener("click",(evt)=>{
//     evt.preventDefault();
//     let amount=document.querySelector(".amount input");
//     let amtVal=amount.value;
//     console.log(amtVal);
//     if (amtVal === "" || amtVal<1){
//         amtVal=1;
//         amount.value="1";
//     }
//   })


// const BASE_URL="https://cdn.jsdelivr.net/gh/fawazahmed0/currency-api@1/latest/currencies";

// const dropdowns=document.querySelectorAll(".dropdown select");
// const btn=document.querySelector("form button");
// const fromCurr=document.querySelector(".from select");
// const toCurr=document.querySelector(".to select");

// for (let select of dropdowns){
//     for (currcode in countryList){
//         let newOption=document.createElement("option");
//         newOption.innerText=currcode;
//         newOption.value=currcode;
//         if(select.name==="from" && currcode==="USD"){
//             newOption.selected="selected";
//         }else if(select.name==="to" && currcode==="INR"){
//             newOption.selected="selected";
//         }
//         select.append(newOption);
//     }
//     select.addEventListener("change",(evt)=>{
//         updateFlag(evt.target);
//     })
// }

// const updateFlag = (element) => {
//     let currCode = element.value;
//     let countryCode = countryList[currCode];
//     let newSrc = `https://flagsapi.com/${countryCode}/flat/64.png`;
//     let img = element.parentElement.querySelector("img");
//     img.src = newSrc;
//   };

//   btn.addEventListener("click",(evt)=>{
//     evt.preventDefault();
//     let amount=document.querySelector(".amount input");
//     let amtVal=amount.value;
//     console.log(amtVal);
//     if (amtVal === "" || amtVal<1){
//         amtVal=1;
//         amount.value="1";
//     }

//     console.log(fromCurr, toCurr);    
//     // const URL=`${BASE_URL}/${fromCurr}/${toCurr}.json`
//   })


// const BASE_URL="https://cdn.jsdelivr.net/gh/fawazahmed0/currency-api@1/latest/currencies";

// const dropdowns=document.querySelectorAll(".dropdown select");
// const btn=document.querySelector("form button");
// const fromCurr=document.querySelector(".from select");
// const toCurr=document.querySelector(".to select");

// for (let select of dropdowns){
//     for (currcode in countryList){
//         let newOption=document.createElement("option");
//         newOption.innerText=currcode;
//         newOption.value=currcode;
//         if(select.name==="from" && currcode==="USD"){
//             newOption.selected="selected";
//         }else if(select.name==="to" && currcode==="INR"){
//             newOption.selected="selected";
//         }
//         select.append(newOption);
//     }
//     select.addEventListener("change",(evt)=>{
//         updateFlag(evt.target);
//     })
// }

// const updateFlag = (element) => {
//     let currCode = element.value;
//     let countryCode = countryList[currCode];
//     let newSrc = `https://flagsapi.com/${countryCode}/flat/64.png`;
//     let img = element.parentElement.querySelector("img");
//     img.src = newSrc;
//   };

//   btn.addEventListener("click",(evt)=>{
//     evt.preventDefault();
//     let amount=document.querySelector(".amount input");
//     let amtVal=amount.value;
//     // console.log(amtVal);
//     if (amtVal === "" || amtVal<1){
//         amtVal=1;
//         amount.value="1";
//     }

//     console.log(fromCurr.value, toCurr.value);    
//     // const URL=`${BASE_URL}/${fromCurr}/${toCurr}.json`
//   })


// const BASE_URL="https://cdn.jsdelivr.net/gh/fawazahmed0/currency-api@1/latest/currencies";

// const dropdowns=document.querySelectorAll(".dropdown select");
// const btn=document.querySelector("form button");
// const fromCurr=document.querySelector(".from select");
// const toCurr=document.querySelector(".to select");

// for (let select of dropdowns){
//     for (currcode in countryList){
//         let newOption=document.createElement("option");
//         newOption.innerText=currcode;
//         newOption.value=currcode;
//         if(select.name==="from" && currcode==="USD"){
//             newOption.selected="selected";
//         }else if(select.name==="to" && currcode==="INR"){
//             newOption.selected="selected";
//         }
//         select.append(newOption);
//     }
//     select.addEventListener("change",(evt)=>{
//         updateFlag(evt.target);
//     })
// }

// const updateFlag = (element) => {
//     let currCode = element.value;
//     let countryCode = countryList[currCode];
//     let newSrc = `https://flagsapi.com/${countryCode}/flat/64.png`;
//     let img = element.parentElement.querySelector("img");
//     img.src = newSrc;
//   };

//   btn.addEventListener("click",async(evt)=>{
//     evt.preventDefault();
//     let amount=document.querySelector(".amount input");
//     let amtVal=amount.value;
//     // console.log(amtVal);
//     if (amtVal === "" || amtVal<1){
//         amtVal=1;
//         amount.value="1";
//     }

//     // console.log(fromCurr.value, toCurr.value);    
//     const URL=`${BASE_URL}/${fromCurr.value.toLowerCase}/${toCurr.value.toLowerCase}.json`;
//     let response=await fetch(URL);
//     console.log(response);
//   })


// const BASE_URL="https://2024-03-06.currency-api.pages.dev/v1/currencies/eur.json";

// const dropdowns=document.querySelectorAll(".dropdown select");
// const btn=document.querySelector("form button");
// const fromCurr=document.querySelector(".from select");
// const toCurr=document.querySelector(".to select");

// for (let select of dropdowns){
//     for (currcode in countryList){
//         let newOption=document.createElement("option");
//         newOption.innerText=currcode;
//         newOption.value=currcode;
//         if(select.name==="from" && currcode==="USD"){
//             newOption.selected="selected";
//         }else if(select.name==="to" && currcode==="INR"){
//             newOption.selected="selected";
//         }
//         select.append(newOption);
//     }
//     select.addEventListener("change",(evt)=>{
//         updateFlag(evt.target);
//     })
// }

// const updateFlag = (element) => {
//     let currCode = element.value;
//     let countryCode = countryList[currCode];
//     let newSrc = `https://flagsapi.com/${countryCode}/flat/64.png`;
//     let img = element.parentElement.querySelector("img");
//     img.src = newSrc;
//   };

//   btn.addEventListener("click",async(evt)=>{
//     evt.preventDefault();
//     let amount=document.querySelector(".amount input");
//     let amtVal=amount.value;
//     // console.log(amtVal);
//     if (amtVal === "" || amtVal<1){
//         amtVal=1;
//         amount.value="1";
//     }

//     // console.log(fromCurr.value, toCurr.value);    
//     const URL=`${BASE_URL}/${fromCurr.value.toLowerCase}/${toCurr.value.toLowerCase}.json`;
//     let response=await fetch(URL);
//     console.log(response);
//     let data=await response.json();
//     console.log(data);
//   })


// const BASE_URL="https://2024-03-06.currency-api.pages.dev/v1/currencies/eur.json";

// const dropdowns=document.querySelectorAll(".dropdown select");
// const btn=document.querySelector("form button");
// const fromCurr=document.querySelector(".from select");
// const toCurr=document.querySelector(".to select");

// for (let select of dropdowns){
//     for (currcode in countryList){
//         let newOption=document.createElement("option");
//         newOption.innerText=currcode;
//         newOption.value=currcode;
//         if(select.name==="from" && currcode==="USD"){
//             newOption.selected="selected";
//         }else if(select.name==="to" && currcode==="INR"){
//             newOption.selected="selected";
//         }
//         select.append(newOption);
//     }
//     select.addEventListener("change",(evt)=>{
//         updateFlag(evt.target);
//     })
// }

// const updateFlag = (element) => {
//     let currCode = element.value;
//     let countryCode = countryList[currCode];
//     let newSrc = `https://flagsapi.com/${countryCode}/flat/64.png`;
//     let img = element.parentElement.querySelector("img");
//     img.src = newSrc;
//   };

//   btn.addEventListener("click",async(evt)=>{
//     evt.preventDefault();
//     let amount=document.querySelector(".amount input");
//     let amtVal=amount.value;
//     // console.log(amtVal);
//     if (amtVal === "" || amtVal<1){
//         amtVal=1;
//         amount.value="1";
//     }

//     // console.log(fromCurr.value, toCurr.value);    
//     const URL=`${BASE_URL}/${fromCurr.value.toLowerCase}/${toCurr.value.toLowerCase}.json`;
//     let response=await fetch(URL);
//     console.log(response);
//     let data=await response.json();
//     let rate=data[toCurr.value.toLowerCase()];
//     console.log(rate);
//   })


// const BASE_URL="https://2024-03-06.currency-api.pages.dev/v1/currencies/eur.json";

// const dropdowns=document.querySelectorAll(".dropdown select");
// const btn=document.querySelector("form button");
// const fromCurr=document.querySelector(".from select");
// const toCurr=document.querySelector(".to select");
// const msg=document.querySelector(".msg");

// for (let select of dropdowns){
//     for (currcode in countryList){
//         let newOption=document.createElement("option");
//         newOption.innerText=currcode;
//         newOption.value=currcode;
//         if(select.name==="from" && currcode==="USD"){
//             newOption.selected="selected";
//         }else if(select.name==="to" && currcode==="INR"){
//             newOption.selected="selected";
//         }
//         select.append(newOption);
//     }
//     select.addEventListener("change",(evt)=>{
//         updateFlag(evt.target);
//     })
// }

// const updateFlag = (element) => {
//     let currCode = element.value;
//     let countryCode = countryList[currCode];
//     let newSrc = `https://flagsapi.com/${countryCode}/flat/64.png`;
//     let img = element.parentElement.querySelector("img");
//     img.src = newSrc;
//   };

//   btn.addEventListener("click",async(evt)=>{
//     evt.preventDefault();
//     let amount=document.querySelector(".amount input");
//     let amtVal=amount.value;
//     // console.log(amtVal);
//     if (amtVal === "" || amtVal<1){
//         amtVal=1;
//         amount.value="1";
//     }

//     // console.log(fromCurr.value, toCurr.value);    
//     const URL=`${BASE_URL}/${fromCurr.value.toLowerCase}/${toCurr.value.toLowerCase}.json`;
//     let response=await fetch(URL);
//     console.log(response);
//     let data=await response.json();
//     let rate=data[toCurr.value.toLowerCase()];
//     console.log(rate);

//     let finalAmount=amtVal*rate;
//     msg.innerText= `${amtVal} ${fromCurr.value}=${finalAmount} ${toCurr.value}`;
//   })


// const BASE_URL="https://2024-03-06.currency-api.pages.dev/v1/currencies/eur.json";

// const dropdowns=document.querySelectorAll(".dropdown select");
// const btn=document.querySelector("form button");
// const fromCurr=document.querySelector(".from select");
// const toCurr=document.querySelector(".to select");
// const msg=document.querySelector(".msg");

// for (let select of dropdowns){
//     for (currcode in countryList){
//         let newOption=document.createElement("option");
//         newOption.innerText=currcode;
//         newOption.value=currcode;
//         if(select.name==="from" && currcode==="USD"){
//             newOption.selected="selected";
//         }else if(select.name==="to" && currcode==="INR"){
//             newOption.selected="selected";
//         }
//         select.append(newOption);
//     }
//     select.addEventListener("change",(evt)=>{
//         updateFlag(evt.target);
//     })
// }

// const updateExchangeRate=async()=>{
//     let amount=document.querySelector(".amount input");
//     let amtVal=amount.value;
//     // console.log(amtVal);
//     if (amtVal === "" || amtVal<1){
//         amtVal=1;
//         amount.value="1";
//     }

//     // console.log(fromCurr.value, toCurr.value);    
//     const URL=`${BASE_URL}/${fromCurr.value.toLowerCase}/${toCurr.value.toLowerCase}.json`;
//     let response=await fetch(URL);
//     console.log(response);
//     let data=await response.json();
//     let rate=data[toCurr.value.toLowerCase()];
//     console.log(rate);

//     let finalAmount=amtVal*rate;
//     msg.innerText= `${amtVal} ${fromCurr.value}=${finalAmount} ${toCurr.value}`;
//   }

// const updateFlag = (element) => {
//     let currCode = element.value;
//     let countryCode = countryList[currCode];
//     let newSrc = `https://flagsapi.com/${countryCode}/flat/64.png`;
//     let img = element.parentElement.querySelector("img");
//     img.src = newSrc;
//   };

//   btn.addEventListener("click",(evt)=>{
//     evt.preventDefault();
//     updateExchangeRate();
//   });

//   window.addEventListener("load",()=>{
//     updateExchangeRate();
//   });

// const URl="https://cat-fact.herokuapp.com/facts";

// const URL= "https://cat-fact.herokuapp.com/facts";
// let promise=fetch(URL);
// console.log(promise);


// const URL= "https://cat-fact.herokuapp.com/facts";
// const getFacts=async()=>{
//     console.log("getting data");
//     let response= await fetch(URL);
//     console.log(response);
// }

// const URL= "https://cat-fact.herokuapp.com/facts";
// const getFacts=async()=>{
//     console.log("getting data...");
//     let response=await fetch(URL);
//     console.log(response.status);
// }

// const URL= "https://cat-fact.herokuapp.com/facts";
// const getFacts=async()=>{
//     console.log("getting data...");
//     let response=await fetch(URL);
//     console.log(response);
//     let data= await response.json();
//     console.log(data)
// }

// const URL= "https://cat-fact.herokuapp.com/facts";
// const getFacts=async()=>{
//     console.log("getting data...");
//     let response=await fetch(URL);
//     console.log("respose");
//     let data=await response.json();
//     console.log(data[0]);
// }

// const URL= "https://cat-fact.herokuapp.com/facts";
// const getFacts=async()=>{
//     console.log("getting data...");
//     let response=await fetch(URL);
//     console.log(response);
//     let data=await response.json();
//     console.log(data[0].text);
// }

// const URL="https://cat-fact.herokuapp.com/facts";
// const factPara=document.querySelector("#fact");
// const getFacts=async()=>{
//     console.log("getting data...");
//     let response=await fetch(URL);
//     console.log(response);
//     let data=await response.json();
//     factPara.innerText=data[0].text;    
// }

// const URL="https://cat-fact.herokuapp.com/facts";
// const factPara =document.querySelector("#fact");
// const btn=document.querySelector("#btn");

// const getFacts=async()=>{
//     console.log("getting data...");
//     let response=await fetch(URL);
//     console.log(response);
//     let data=await response.json();
//     factPara.innerText=data[0].text;
// }
// btn.addEventListener("click",getFacts)

// const URL="https://cat-fact.herokuapp.com/facts";
// const factPara=document.querySelector("#fact");
// const btn=document.querySelector("#btn");
// function getFacts(){
//     fetch(URL).then((Response)=>{
//         return Response.json();
//     }).then((data)=>{
//         console.log(data);
//         factPara.innerText=data[0].text;
//     })
// }
// btn.addEventListener("click",getFacts);

// const URL="https://cat-fact.herokuapp.com/facts";
// const factPara=document.querySelector("#fact");
// const btn=document.querySelector("#btn");
// function getFacts(){
//     fetch(URL).then((response)=>{
//         return response.json();
//     }).then((data)=>{
//         console.log(data);
//         factPara.innerText=data[0].text;
//     })
// }
// btn.addEventListener("click",getFacts)

// const URL="https://cat-fact.herokuapp.com/facts";
// const factPara=document.querySelector("#fact");
// const btn=document.querySelector("#btn");
// const getFacts=async()=>{
//     console.log("getting data...");
//     let response=await fetch(URL);
//     console.log(response);
//     let data=await response.json()
//     factPara.innerText=data[0].Text;
// }
// btn.addEventListener("click",getFacts);

// const URL="https://cat-fact.herokuapp.com/facts/Hanuman";
// const factPara =document.querySelector("#fact");
// const btn=document.querySelector("#btn");
// const getFacts=async()=>{
//     console.log("getting data...");
//     let response=await fetch(URL);
//     console.log(response);
//     let data=await response.json();
//     factPara.innerText=data[0].text;
// }
// btn.addEventListener("click",getFacts);

// const BASE_URL="https://cdn.jsdelivr.net/gh/fawazahmed0/currency-api@1/latest/currencies/usd/inr.json";

// const dropdowns=document.querySelectorAll(".dropdown select");

// for (codes in countryList){
//     console.log(codes);
// }

// for(codes in countryList){
//     console.log(codes,countryList[codes])
// }

// const BASE_URL="https://cdn.jsdelivr.net/gh/fawazahmed0/currency-api@1/latest/currencies/usd/inr.json";

// const dropdowns=document.querySelectorAll(".dropdown select");

// for(let select of dropdowns){
//     for(currcode in countryList){
//         let newOption=document.createElement("option");
//         newOption.innerText=currcode;
//         newOption.value=currcode;
//         select.append(newOption);
//     }
// }

// const BASE_URL="https://2024-03-06.currency-api.pages.dev/v1/currencies/eur.json";

// const dropdowns=document.querySelectorAll(".dropdown select");

// for(let select of dropdowns){
//     for(currcode in countryList){
//         let newOption=document.createElement("option");
//         newOption.innerText=currcode;
//         newOption.value=currcode;
//         select.append(newOption);
//     }
// }

// const BASE_URL="https://cdn.jsdelivr.net/gh/fawazahmed0/currency-api@1/latest/currencies/eur/jpy.json";

// const dropdowns=document.querySelectorAll(".dropdown select");

// for(let select of dropdowns){
//     for(currcode in countryList){
//         let newOption=document.createElement("option");
//         newOption.innerText=currcode;
//         newOption.value=currcode;
//         if(select.name==="from" && currcode==="USD"){
//             newOption.selected="selected";
//         }
//         select.append(newOption);
//     }
// }

// const BASE_URL ="https://cdn.jsdelivr.net/gh/fawazahmed0/currency-api@1/latest/currencies";

// const dropdowns = document.querySelectorAll(".dropdown select");

// for (let select of dropdowns) {
//     for (currCode in countryList) {
//       let newOption = document.createElement("option");
//       newOption.innerText = currCode;
//       newOption.value = currCode;
//       if (select.name === "From" && currCode === "USD") {
//         newOption.selected = "selected";
//       }
//       select.append(newOption);
//     }
// }

// const BASE_URL="https://cdn.jsdelivr.net/gh/fawazahmed0/currency-api@1/latest/currencies";

// const dropdowns=document.querySelectorAll(".dropdown select");

// for(let select of dropdowns){
//     for(currcode in countryList){
//         let newOption=document.createElement("option");
//         newOption.innerText=currcode;
//         newOption.value=currcode;
//         if(select.name==="From" && currcode==="USD"){
//             newOption.selected="selected";
//         }
//         else if(select.name==="To" && currcode==="INR"){
//                 newOption.selected="selected";
//             }
//             select.append(newOption)
//     }
// }

// const BASE_URL="https://cdn.jsdelivr.net/gh/fawazahmed0/currency-api@1/latest/currencies";

// const dropdowns=document.querySelectorAll(".dropdown select");


// const BASE_URL="https://cdn.jsdelivr.net/gh/fawazahmed0/currency-api@1/latest/currencies";

// const dropdowns=document.querySelectorAll(".dropdown select");
// for(let select of dropdowns){
//     for(currcode in countryList){
//         let newOption=document.createElement("option");
//         newOption.innerText=currcode;
//         newOption.value=currcode;
//         if(select.name==="From" && currcode==="USD"){
//             newOption.selected="selected";
//         }else if(select.name==="To" && currcode==="INR"){
//             newOption.selected="selected";
//         }
//         select.append(newOption);
//     }
//     select.addEventListener("change",(evt)=>{
//         updateFlag(evt.target);
//     })
// }
// const updateFlag=(element)=>{
//     console.log(element);
// }

// const BASE_URL="https://cdn.jsdelivr.net/gh/fawazahmed0/currency-api@1/latest/currencies";

// const dropdowns=document.querySelectorAll(".dropdown select");
// for(let select of dropdowns){
//     for(currcode in countryList){
//         let newOption=document.createElement("option");
//         newOption.innerText=currcode;
//         newOption.value=currcode;
//         if(select.name==="From" && currcode==="USD"){
//             newOption.selected="selected";
//         }else if(select.name==="To" && currcode==="INR"){
//             newOption.selected="selected";
//         }
//         select.append(newOption);
//     }
//     select.addEventListener("change",(evt)=>{
//         updateFlag(evt.target);
//     })
// }
// const updateFlag=(element)=>{
//     let currcode=element.value;
//     console.log(currcode);
// }

// const BASE_URL =
//   "https://cdn.jsdelivr.net/gh/fawazahmed0/currency-api@1/latest/currencies";

// const dropdowns = document.querySelectorAll(".dropdown select");
// for (let select of dropdowns) {
//   for (currCode in countryList) {
//     let newOption = document.createElement("option");
//     newOption.innerText = currCode;
//     newOption.value = currCode;
//     if (select.name === "From" && currCode === "USD") {
//       newOption.selected = "selected";
//     } else if (select.name === "To" && currCode === "INR") {
//       newOption.selected = "selected";
//     }
//     select.append(newOption);
//   }

//   select.addEventListener("change", (evt) => {
//     updateFlag(evt.target);
//   });
// }
// const updateFlag=(element)=>{
//     let currcode=element.value;
//     let countryCode=countryList[currcode];
//     let newSrc= `https://flagsapi.com/${countryCode}/flat/64.png`;
//     let img=element.parentElement.querySelector("img");
//     img.src=newSrc;
// }

// const BASE_URL = "https://cdn.jsdelivr.net/gh/fawazahmed0/currency-api@1/latest/currencies";

// const dropdowns=document.querySelectorAll(".dropdown select");
// for(let select of dropdowns){
//     for(currcode in countryList){
//         let newOption=document.createElement("option");
//         newOption.innerText=currcode;
//         newOption.value=currcode;
//         if(select.name==="From" && currcode==="USD"){
//             newOption.selected="selected";
//         }else if(select.name==="To" && currcode==="INR"){
//             newOption.selected="selected";
//         }
//         select.append(newOption);
//     }
//     select.addEventListener("change",(evt)=>{
//         updateFlag(evt.target);
//     })
// }
// const updateFlag=(element)=>{
//     let currcode=element.value;
//     let countryCode=countryList[currcode];
//     let newSrc=`https://flagsapi.com/${countryCode}/flat/64.png`;
//     let img=element.parentElement.querySelector("img");
//     img.src=newSrc;
// }

// const BASE_URL = "https://cdn.jsdelivr.net/gh/fawazahmed0/currency-api@1/latest/currencies";

// const dropdowns=document.querySelectorAll(".dropdown select");
// const btn=document.querySelector("form button");
// for(let select of dropdowns){
//     for(currcode in countryList){
//         let newOption=document.createElement("option");
//         newOption.innerText=currcode;
//         newOption.value=currcode;
//         if(select.name==="From" && currcode==="USD"){
//             newOption.selected="selected";
//         }else if(select.name==="To" && currcode==="INR"){
//             newOption.selected="selected"
//         }
//         select.append(newOption);
//     }
//     select.addEventListener("change",(evt)=>{
//         updateFlag(evt.target);
//     })
// }
// const updateFlag=(element)=>{
//     let currcode=element.value;
//     countryCode=countryList[currcode];
//     let newSrc=`https://flagsapi.com/${countryCode}/flat/64.png`;
//     let img=element.parentElement.querySelector("img");
//     img.src=newSrc;
// }

// btn.addEventListener("click",(evt)=>{
//     evt.preventDefault();
//     let amount=document.querySelector(".amount input");
//     let amtVal=amount.value;
//     console.log(amtVal);
// })

// const BASE_URL = "https://cdn.jsdelivr.net/gh/fawazahmed0/currency-api@1/latest/currencies";

// const dropdowns=document.querySelectorAll(".dropdown select");
// const btn=document.querySelector("form button");
// for(let select of dropdowns){
//     for(currcode in countryList){
//         let newOption=document.createElement("option");
//         newOption.innerText=currcode;
//         newOption.value=currcode;
//         if(select.name==="From" && currcode==="USD"){
//             newOption.selected="selected";
//         }else if(select.name==="To" && currcode==="INR"){
//             newOption.selected="selected";
//         }
//         select.append(newOption);
//     }
//     select.addEventListener("change",(evt)=>{
//         updateFlag(evt.target);
//     })
// }
// const updateFlag=(element)=>{
//     let currcode=element.value;
//     countryCode=countryList[currcode];
//     let newSrc=`https://flagsapi.com/${countryCode}/flat/64.png`;
//     let img=element.parentElement.querySelector("img");
//     img.src=newSrc;
// }
// btn.addEventListener("click",(evt)=>{
//     evt.preventDefault();
//     let amount=document.querySelector(".amount input");
//     let amtVal=amount.value;
//     console.log(amtVal);
//     if(amtVal===""||amtVal<1){
//         amtVal=1;
//         amount.value="1";
//     }
// })


// const BASE_URL = "https://cdn.jsdelivr.net/gh/fawazahmed0/currency-api@1/latest/currencies";

// const dropdowns=document.querySelectorAll(".dropdown select");
// const btn=document.querySelector("form button");
// const Fromcurr=document.querySelector(".From select");
// const Tocurr=document.querySelector(".To select");
// for(let select of dropdowns){
//     for(currcode in countryList){
//         let newOption=document.createElement("option");
//         newOption.innerText=currcode;
//         newOption.value=currcode;
//         if(select.name==="From" && currcode==="USD"){
//             newOption.selected="selected";
//         }else if(select.name==="To" && currcode==="INR"){
//             newOption.selected="selected";
//         }
//         select.append(newOption);
//     }
//     select.addEventListener("change",(evt)=>{
//         updateFlag(evt.target);
//     })
// }
// const updateFlag=(element)=>{
//     let currcode=element.value;
//     countryCode=countryList[currcode];
//     let newSrc=`https://flagsapi.com/${countryCode}/flat/64.png`;
//     let img=element.parentElement.querySelector("img");
//     img.src=newSrc;
// }
// btn.addEventListener("click",(evt)=>{
//     evt.preventDefault();
//     let amount=document.querySelector(".amount input");
//     let amtVal=amount.value;
//     console.log(amtVal);
//     if(amtVal===""||amtVal<1){
//         amtVal=1;
//         amount.value="1";
//     }
//     console.log(Fromcurr, Tocurr);
//     // const URL=`${BASE_URL}/${Fromcurr}/${Tocurr}.json`;
// })

// const BASE_URL = "https://cdn.jsdelivr.net/gh/fawazahmed0/currency-api@1/latest/currencies";

// const dropdowns=document.querySelectorAll(".dropdown select");
// const btn=document.querySelector("form button");
// const Fromcurr=document.querySelector(".From select");
// const Tocurr=document.querySelector(".To select");
// for(let select of dropdowns){
//     for(currcode in countryList){
//         let newOption=document.createElement("option");
//         newOption.innerText=currcode;
//         newOption.value=currcode;
//         if(select.name==="From" && currcode==="USD"){
//             newOption.selected="selected";
//         }else if(select.name==="To" && currcode==="INR"){
//             newOption.selected="selected";
//         }
//         select.append(newOption);
//     }
//     select.addEventListener("change",(evt)=>{
//         updateFlag(evt.target);
//     })
// }
// const updateFlag=(element)=>{
//     currcode=element.value;
//     countryCode=countryList[currcode];
//     let newSrc=`https://flagsapi.com/${countryCode}/flat/64.png`;
//     let img=element.parentElement.querySelector("img");
//     img.src=newSrc;
// }
// btn.addEventListener("click",(evt)=>{
//     evt.preventDefault();
//     let amount=document.querySelector(".amount input");
//     let amtVal=amount.value;
//     console.log(amtVal);
//     if(amtVal===""||amtVal<1){
//         amtVal=1;
//         amount.value="1";
//     }
//     console.log(Fromcurr.value,Tocurr.value);
// })

// const BASE_URL =  "https://cdn.jsdelivr.net/gh/fawazahmed0/currency-api@1/latest/currencies";

// const dropdowns=document.querySelectorAll(".dropdown select");
// const btn=document.querySelector(".form button");
// const Fromcurr=document.querySelector(".From select");
// const Tocurr=document.querySelector(".To select");
// for(let select of dropdowns){
//     for(currcode in countryList){
//         let newOption=document.createElement("option");
//         newOption.innerText=currcode;
//         newOption.value=currcode;
//         if(select.name==="From" && currcode==="USD"){
//             newOption.selected="selected";
//         }else if(select.name==="To" && currcode==="INR"){
//             newOption.selected="selected";
//         }
//         select.append(newOption)   
//     }
//     select.addEventListener("change",(evt)=>{
//         updateFlag(evt.target);
//     })
// }
// const updateFlag=(element)=>{
//     currcode=element.value;
//     countrycode=countryList[currcode];
//     let newSrc=`https://flagsapi.com/${countryCode}/flat/64.png`;
//     let img=element.parentElement.document.querySelector("img");
//     img.src=newSrc;
// }
// btn.addEventListener("click",async(evt)=>{
//     evt.preventDefault();
//     let amount=document.querySelector(".amount input");
//     let amtVal=amount.value;
//     console.log(amtVal);
//     if(amtVal=""||amtVal<1){
//         amtVal=1;
//         amount.value="1";
//     }
//     // console.log(Fromcurr.value,Tocurr.value)
//     const URL=`${BASE_URL}/${Fromcurr.value.toLowercase()}/${Tocurr.value.toLowercase()}`;
//     let response=await fetch(URL);
//     console.log(response);
// })

// const BASE_URL = "https://cdn.jsdelivr.net/npm/@fawazahmed0/currency-api@latest/v1/currencies/eur.json";

// const dropdowns=document.querySelectorAll(".dropdown select");
// const btn=document.querySelector("form button");
// const Fromcurr=document.querySelector(".From select");
// const Tocurr=document.querySelector(".To select");
// for(let select of dropdowns){
//     for(currcode in countryList){
//         let newOption=document.createElement("option");
//         newOption.innerText=currcode;
//         newOption.value=currcode;
//         if(select.name==="From" && currcode==="USD"){
//             newOption.selected="selected";
//         }else if(select.name==="To" && currcode==="INR"){
//             newOption.selected="selected";
//         }
//         select.append(newOption);
//     }
//     select.addEventListener("change",(evt)=>{
//         updateFlag(evt.target);
//     })
// }
// const updateFlag=(element)=>{
//     currcode=element.value;
//     countryCode=countryList[currcode];
//     let newSrc=`https://flagsapi.com/${countryCode}/flat/64.png`;
//     let img=element.parentElement.querySelector("img");
//     img.src=newSrc;
// }
// btn.addEventListener("click",async(evt)=>{
//     evt.preventDefault();
//     let amount=document.querySelector(".amount input");
//     let amtVal=amount.value;
//     console.log(amtVal);
//     if(amtVal===""||amtVal<1){
//         amtVal=1;
//         amount.value="1";
//     }
//     // console.log(Fromcurr.value,Tocurr.value);
//     const URL = `${BASE_URL}/${Fromcurr.value.toLowerCase()}/${Tocurr.value.toLowerCase()}.json`;
// let response=await fetch(BASE_URL);
// console.log(response);
// })



// const Base_URL="https://cdn.jsdelivr.net/npm/@fawazahmed0/currency-api@latest/v1/currencies/eur.json";

// const dropdowns=document.querySelectorAll(".dropdown select");
// const btn=document.querySelector("form button");
// const Fromcurr=document.querySelector(".From select");
// const Tocurr=document.querySelector(".To select");
// for(let select of dropdowns){
//     for(currcode in countryList){
//         let newOption=document.createElement("option");
//         newOption.innerText=currcode;
//         newOption.value=currcode;
//         if(select.name==="From" && currcode==="USD"){
//             newOption.selected="selected";
//         }
//         select.append(newOption);
//     }
//     select.addEventListener("change",(evt)=>{
//         updateFlag(evt.target);
//     })
// }
// const updateFlag=(element)=>{
//     currcode=element.value;
//     let countryCode=countryList[currcode];
//     let newSrc=`https://flagsapi.com/${countryCode}/flat/64.png`;
//     let img=element.parentElement.querySelector("img");
//     img.src=newSrc;
// }
// btn.addEventListener("click",async(evt)=>{
//     evt.preventDefault();
//     let amount=document.querySelector(".amount input");
//     let amtVal=amount.value;
//     console.log(amtVal);
//     if(amtVal===""||amtVal<1){
//         amtVal=1;
//         amount.value="1";
//     }
//     const URL=`${Base_URL}/${Fromcurr.value.toLowerCase()}/${Tocurr.value.toLowerCase()}.json`;
//     let response=await fetch(Base_URL);
//     let data=await response.json();
//     console.log(data);
// })


// const BASE_URL = "https://cdn.jsdelivr.net/npm/@fawazahmed0/currency-api@latest/v1/currencies/inr.json";

// const dropdowns=document.querySelectorAll(".dropdown select");
// const btn=document.querySelector("form button");
// const Fromcurr=document.querySelector(".From select");
// const Tocurr=document.querySelector(".To select");
// for(let select of dropdowns){
//     for(currcode in countryList){
//         let newOption=document.createElement("option");
//         newOption.innerText=currcode;
//         newOption.value=currcode;
//         if(select.name==="From" && currcode==="USD"){
//             newOption.selected="selected";
//         }else if(select.name==="To" && currcode==="INR"){
//             newOption.selected="selected";
//         }
//         select.append(newOption);
//     }
//     select.addEventListener("change",(evt)=>{
//         updateFlag(evt.target);
//     })
// }
// const updateFlag=(element)=>{
//     currcode=element.value;
//     countryCode=countryList[currcode];
//     let newSrc=`https://flagsapi.com/${countryCode}/flat/64.png`;
//     let img=element.parentElement.querySelector("img");
//     img.src=newSrc;
// }
// btn.addEventListener("click",async(evt)=>{
//     evt.preventDefault();
//     let amount=document.querySelector(".amount input");
//     let amtVal=amount.value;
//     console.log(amtVal);
//     if(amtVal===""||amtVal<1){
//         amtVal=1;
//         amount.value="1";
//     }
//     // console.log(Fromcurr.value,Tocurr.value);
//     const URL = `${BASE_URL}/${Fromcurr.value.toLowerCase()}/${Tocurr.value.toLowerCase()}.json`;
// let response=await fetch(BASE_URL);
// let data=await response.json();
// console.log(data);
// })


// const Base_URL="https://cdn.jsdelivr.net/npm/@fawazahmed0/currency-api@latest/v1/currencies/eur.json";

// const dropdowns=document.querySelectorAll(".dropdown select");
// const btn=document.querySelector("form button");
// const Fromcurr=document.querySelector(".From select");
// const Tocurr=document.querySelector(".To select");
// for(let select of dropdowns){
//     for(currcode in countryList){
//         let newOption=document.createElement("option");
//         newOption.innerText=currcode;
//         newOption.value=currcode;
//         if(select.name==="From" && currcode==="USD"){
//             newOption.selected="selected";
//         }
//         select.append(newOption);
//     }
//     select.addEventListener("change",(evt)=>{
//         updateFlag(evt.target);
//     })
// }
// const updateFlag=(element)=>{
//     currcode=element.value;
//     let countryCode=countryList[currcode];
//     let newSrc=`https://flagsapi.com/${countryCode}/flat/64.png`;
//     let img=element.parentElement.querySelector("img");
//     img.src=newSrc;
// }
// btn.addEventListener("click",async(evt)=>{
//     evt.preventDefault();
//     let amount=document.querySelector(".amount input");
//     let amtVal=amount.value;
//     console.log(amtVal);
//     if(amtVal===""||amtVal<1){
//         amtVal=1;
//         amount.value="1";
//     }
//     const URL=`${Base_URL}/${Fromcurr.value.toLowerCase()}/${Tocurr.value.toLowerCase()}.json`;
//     let response=await fetch(Base_URL);
//     let data=await response.json();
//     let rate=data[Tocurr.value.toLowerCase()];
//     console.log(rate);
// })

// const Base_URL="https://cdn.jsdelivr.net/npm/@fawazahmed0/currency-api@latest/v1/currencies/eur.json";

// const dropdowns=document.querySelectorAll(".dropdown select");
// const btn=document.querySelector("form button");
// const Fromcurr=document.querySelector(".From select");
// const Tocurr=document.querySelector(".To select");
// for(let select of dropdowns){
//     for(currcode in countryList){
//         let newOption=document.createElement("option");
//         newOption.innerText=currcode;
//         newOption.value=currcode;
//         if(select.name==="From" && currcode==="USD"){
//             newOption.selected="selected";
//         }
//         select.append(newOption);
//     }
//     select.addEventListener("change",(evt)=>{
//         updateFlag(evt.target);
//     })
// }
// const updateFlag=(element)=>{
//     currcode=element.value;
//     let countryCode=countryList[currcode];
//     let newSrc=`https://flagsapi.com/${countryCode}/flat/64.png`;
//     let img=element.parentElement.querySelector("img");
//     img.src=newSrc;
// }
// btn.addEventListener("click",async(evt)=>{
//     evt.preventDefault();
//     let amount=document.querySelector(".amount input");
//     let amtVal=amount.value;
//     console.log(amtVal);
//     if(amtVal===""||amtVal<1){
//         amtVal=1;
//         amount.value="1";
//     }
//     const URL=`${Base_URL}/${Fromcurr.value.toLowerCase()}/${Tocurr.value.toLowerCase()}.json`;
//     let response=await fetch(Base_URL);
//     let data=await response.json();
//     let rate=data[Tocurr.value.toLowerCase()];
//     console.log(rate);
// })


// const BASE_URL = "https://cdn.jsdelivr.net/npm/@fawazahmed0/currency-api@latest/v1/currencies/eur.json";

// const dropdowns=document.querySelectorAll(".dropdown select");
// const btn=document.querySelector("form button");
// const Fromcurr=document.querySelector(".From select");
// const Tocurr=document.querySelector(".To select");
// for(let select of dropdowns){
//     for(currcode in countryList){
//         let newOption=document.createElement("option");
//         newOption.innerText=currcode;
//         newOption.value=currcode;
//         if(select.name==="From" && currcode==="USD"){
//             newOption.selected="selected";
//         }else if(select.name==="To" && currcode==="INR"){
//             newOption.selected="selected";
//         }
//         select.append(newOption);
//     }
//     select.addEventListener("change",(evt)=>{
//         updateFlag(evt.target);
//     })
// }
// const updateFlag=(element)=>{
//     currcode=element.value;
//     countryCode=countryList[currcode];
//     let newSrc=`https://flagsapi.com/${countryCode}/flat/64.png`;
//     let img=element.parentElement.querySelector("img");
//     img.src=newSrc;
// }
// btn.addEventListener("click",async(evt)=>{
//     evt.preventDefault();
//     let amount=document.querySelector(".amount input");
//     let amtVal=amount.value;
//     console.log(amtVal);
//     if(amtVal===""||amtVal<1){
//         amtVal=1;
//         amount.value="1";
//     }
//     // console.log(Fromcurr.value,Tocurr.value);
//     const URL = `${BASE_URL}/${Fromcurr.value.toLowerCase()}/${Tocurr.value.toLowerCase()}.json`;
// let response=await fetch(BASE_URL);
// let data=await response.json();
// let rate=data[Tocurr.value.toLowerCase()];
// console.log(rate);
// })

// const BASE_URL = "https://cdn.jsdelivr.net/npm/@fawazahmed0/currency-api@latest/v1/currencies/usd.json";

// const dropdowns=document.querySelectorAll(".dropdown select");
// const btn=document.querySelector("form button");
// const Fromcurr=document.querySelector(".From select");
// const Tocurr=document.querySelector(".To select");
// const msg=document.querySelector(".msg");
// for(let select of dropdowns){
//     for(currcode in countryList){
//         let newOption=document.createElement("option");
//         newOption.innerText=currcode;
//         newOption.value=currcode;
//         if(select.names==="From" && currcode==="USD"){
//             newOption.selected="selected";
//         }else if (select.name==="To" && currcode==="INR"){
//             newOption.selected="selected"
//         }
//         select.append(newOption);
//     }
//     select.addEventListener("change",(evt)=>{
//         updateFlag(evt.target);
//     })
// }
// const updateFlag=(element)=>{
//     currcode=element.value;
//     countryCode=countryList[currcode];
//     let newSrc=`https://flagsapi.com/${countryCode}/flat/64.png`;
//     let img=element.parentElement.querySelector("img");
//     img.src=newSrc;
// }
// btn.addEventListener("click",async(evt)=>{
//     evt.preventDefault();
//     let amount=document.querySelector(".amount input");
//     let amtVal=amount.value;
//     console.log(amtVal);
//     if(amtVal===""||amtVal<1){
//         amtVal=1;
//         amount.value="1";
//     }
//     // console.log(Fromcurr.value,Tocurr.value);
//     const URL = `${BASE_URL}/${Fromcurr.value.toLowerCase()}/${Tocurr.value.toLowerCase()}.json`;
// let response=await fetch(BASE_URL);
// let data=await response.json();
// let rate=data[Tocurr.value.toLowerCase()];
// console.log(rate);

// let finalAmount=amtVal*rate;
// msg.innerText=`${amtVal}${Fromcurr.value}=${finalAmount} ${Tocurr.value}`;
// })

const BASE_URL = "https://cdn.jsdelivr.net/npm/@fawazahmed0/currency-api@latest/v1/currencies/usd.json";

const dropdowns=document.querySelectorAll(".dropdown select");
const btn=document.querySelector("form button");
const Fromcurr=document.querySelector(".From select");
const Tocurr=document.querySelector(".To select");
const msg=document.querySelector(".msg");

document.addEventListener("load",()=>{
    updateExchangeRate();
})
for(let select of dropdowns){
    for(currcode in countryList){
        let newOption=document.createElement("option");
        newOption.innerText=currcode;
        newOption.value=currcode;
        if(select.name==="From" && currcode==="USD"){
            newOption.selected="selected";
        }else if(select.name==="TO" && currcode==="INR"){
            newOption.selected="selected";
        }
        select.append(newOption)
    }
    select.addEventListener("change",(evt)=>{
        updateFlag(evt.target);
    })
}
const updateFlag=(element)=>{
    currcode=element.value;
    let countryCode=countryList[currcode];
    let newSrc=`https://flagsapi.com/${countryCode}/flat/64.png`;
    let img=element.parentElement.querySelector("img");
    img.src=newSrc;
}
btn.addEventListener("click",(evt)=>{
    evt.preventDefault();
    updateExchangeRate();
    });

const updateExchangeRate=async()=>{
    let amount=document.querySelector(".amount input");
    let amtVal=amount.value;
    console.log(amtVal);
    if(amtVal===""||amtVal<1){
        amtVal=1;
        amount.value="1";
    }
    const URL=`${BASE_URL}/${Fromcurr.value.toLowerCase()}/${Tocurr.value.toLowerCase()}.josn`;
    let response=await fetch(BASE_URL);
    let data=await response.json();
    let rate=data[Tocurr.value.toLowerCase()];

    let finalAmount=amtVal*rate;
    msg.innerText=`${amtVal} ${Fromcurr.value}=${finalAmount} ${Tocurr.value}`;

}