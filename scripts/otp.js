
window.addEventListener('keydown', (e) =>{
    if(e.key === 'Backspace'){
        console.log(e.key)
    }
    
})

export function setUpOtp (){
    const allInputs = document.querySelectorAll('#otpForm input')

    allInputs.forEach((input, index) => {
    input.addEventListener('input', () => {
        if(input.value && index < 5){
            allInputs[index + 1].focus()
        }
    })
    input.addEventListener('keydown', (e) => {
        if(e.key === 'Backspace' && index > 0 && !input.value){
            allInputs[index - 1].focus ()
        }
    })

    input.addEventListener('paste', (e) => {
        e.preventDefault(); 
        const paste = e.clipboardData.getData('text').slice(0, 6);
        paste.split('').forEach((char , i) => {
            if(allInputs[i]) allInputs[i].value= char;
        });
       
    })
});
}

export function getUserCode () {
    const inputsValue = document.querySelectorAll('#otpForm input')
    let userOtpCode= '';
    inputsValue.forEach(input => userOtpCode += input.value  )

    return userOtpCode
}


