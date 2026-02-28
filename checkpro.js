// checked  = property that dertimine chek state of an html check box or radio buttom element  

const mycheckbox = document.getElementById("mycheckbox");

const visabtn = document.getElementById("visabtn");
const mastercardbtn = document.getElementById("mastercardbtn");
const paypalbtn = document.getElementById("paypalbtn");
const atmcardbtn = document.getElementById("atmcardbtn");
const cashondeliverybtn = document.getElementById("cashondeliverybtn");
const creditcardbtn = document.getElementById("creditcardbtn");
const mysubmit = document.getElementById("mysubmit");
const subresult = document.getElementById("subresult");
const paymentresult = document.getElementById("paymentresult");


mysubmit.onclick = function(){

    if(mycheckbox.checked)
    {
        subresult.textContent = "THANK YOU , you are subscribed ";
    }
    else{
         subresult.textContent = "  You are  NOTsubscribed !! ";
    }

    if(visabtn.checked)
    {
        paymentresult.textContent = "You are paying with VISA";
    }
    else if(mastercardbtn.checked)
    {
        paymentresult.textContent = "You are paying with MASTERCARD";
    }
    else if(paypalbtn.checked)
    {
        paymentresult.textContent = "You are paying with PAYPAL";
    }
    else if(atmcardbtn.checked)
    {
        paymentresult.textContent = "You are paying with ATM CARD";
    }
    else if(cashondeliverybtn.checked)
    {
        paymentresult.textContent = "You are paying with CASH ON DELIVERY";
    }
    else  if(creditcardbtn.checked)
    {
        paymentresult.textContent = "You are paying with CREDIT CARD";
    }
    else {
        paymentresult.textContent = "You must select apayment type ";
    }
}