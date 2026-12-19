import { addStyleToHeader, showMeu , showTargetOnbord, changeScreenPhone, showform, changeActiveMenu} from "./dom.js";
changeScreenPhone();
addStyleToHeader();
showMeu();
showTargetOnbord();

// pour changer l'active sur mes liens en navigation sur la page onbord et compte

const navLinks = document.querySelectorAll('#nav-onbord ul li , #navScreenOnbord button, #nav-compte ul li')
changeActiveMenu(navLinks)


//  pour la navigation sur les formulaires dans ma page compte 


const logInBtn = document.querySelector('#logBtn').addEventListener('click', () => showform('logInForm'))

const signInBtn  = document.querySelector('#signBtn').addEventListener('click', () =>  showform('signUpForm'))

const rememberBtn = document.querySelector('#rememberBtn').addEventListener('click', () => showform('rememberForm'))



