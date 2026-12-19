import { showform } from "./dom.js";
import { generateOtpCode } from "./auth_user.js";
// inscription d'utilisateur et redirection vers l'otp form
const form = document.querySelector('#signUpForm');

form.addEventListener('submit', signUpUsers)

export function signUpUsers (e) {
    e.preventDefault();

    const assName = document.querySelector('#assName').value;
    const userName = document.querySelector('#userName').value
    const TypeACtivity = document.querySelector('#typeActiviti').value
    const userContact = document.querySelector('#userContact').value
    const userEmail = document.querySelector('#userEmail').value
    const userPassword = document.querySelector('#UserMdp').value
    const mdpConfirm = document.querySelector('#mdpConfirm').value

    if(!assName ||  !userName || !TypeACtivity || !userContact || !userEmail || !userPassword || !mdpConfirm ) {
        
        showMessage('vérifiez que touts les champs sont complétés')
        return;
    }
    if(userPassword.trim() !== mdpConfirm.trim()){
        showMessage('veuillez vérifier le mot de passe correspond')
        return;
    }

    const data = {
        Name : userName,
        assName : assName,
        activity : TypeACtivity,
        contact : userContact,
        Email : userEmail,
        password : userPassword
    }

    const code = generateOtpCode()

    alert('veuillez saisir ce code pour l\'authenitification du compte' + ' '+ code )

    localStorage.setItem('userInfo', JSON.stringify({data, code}))
    
    const otpId = document.querySelector('#otpForm').id;
    const loading = document.querySelector('#loading')
    loading.hidden = false

    


    setTimeout(() => {
        loading.hidden = true
        showform(otpId)
    }, 3000);
  
}

// les fonctions pour la connexion 

export function logInUsers (e) {
    e.preventDefault()

    const name = document.querySelector('#user').value
    const mdp = document.querySelector('#mdp').value

    const userInfo= JSON.parse(localStorage.getItem('userInfo'))

    if(name.trim() !== userInfo.Name.trim() || mdp.trim() !== userInfo.password.trim()){
        alert('nom ou mot de passe incorrecte');
        return;
    }
    alert('connexion reussi')

    window.location.href="../dashboard.html"

}

function showMessage (msg) {
    document.querySelector('#msg').textContent = msg;
}


