import { getUserCode } from "./otp.js";
import { showToastSuccess } from "./dom.js";
import { showform } from "./dom.js";


export function verifyUserCode(code) {
    if( code.length != 6) return 'incomplet'
    return 'verification en cours'
    
}

export function generateOtpCode (){
    let otpCode='';

    for(let i =0; i < 6; i ++){
        otpCode += parseInt( Math.random()*10).toString()
    }  
    return otpCode
}

export function regenerateOtpCode () {
    const newCode = generateOtpCode()
    const userInfo =JSON.parse(localStorage.getItem('userInfo'))
    const data = userInfo.data;
    let code = userInfo.code;

    code = newCode
    alert('votre nouveau code est ' + newCode)

    localStorage.setItem('userInfo', JSON.stringify({data, code}))
}



const allInputs =  document.querySelectorAll('#otpForm input')
let essai = 0

export function isCompareTrue () {
    essai++
    const userCode = getUserCode()
    const loading = document.querySelector('#loading')

    const userInfo = JSON.parse(localStorage.getItem('userInfo'))
    const otpCode = userInfo.code
    console.log(otpCode)

    if(verifyUserCode(userCode) ==='incomplet') {
        otpMsg.textContent = ' code fournis est incomplet';
        return;
    }

    if(essai >=3) {
       stopUserAttempt();
       allInputs.forEach(input =>input.value = '')
       return;
    }

    if(userCode.trim() == otpCode.trim()) {
         showToastSuccess()
         essai = 0
        setTimeout(()=> {
            showform('logInForm')
            window.location.href='../main_page/dashboard.html'
        }, 4000)
        return;
    } ;

   
    allInputs.forEach(input => input.value = '')

}

function stopUserAttempt (){
    const otpMsg = document.querySelector('#otpMsg');
    let shoWTime = document.querySelector('#time');
    let timeCount = 59
    otpMsg.textContent ='trop des tentatives, réessayer  après une munite'
   
    
    const verifyBtn = document.querySelector('#verifyBtn');
    verifyBtn.disabled = true
    allInputs.forEach(input => input.disabled = true)

    const time = setInterval(() => {
       
        timeCount--
        shoWTime.textContent = timeCount

        if(timeCount === 0){

            otpMsg.textContent=''

            verifyBtn.disabled = false

            allInputs.forEach(input => input.disabled = true)

            essai = 0
            clearInterval(time)
        }
        
    }, 1000);



}