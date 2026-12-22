
export function addStyleToHeader() {
    const header = document.querySelector('header')
    window.addEventListener('scroll', (e) => {
        
        if (window.scrollY > 10) {
            header.style.backgroundColor = 'rgba(255,255,255,1)'
        }else{
            header.style.backgroundColor='';
        }
    })
}
export function showMeu () {
    const btn = document.querySelector('#toggleBtn'); 
    const menu = document.querySelector('nav');

    if(!menu || !btn) return;

    btn.addEventListener('click', function () {
       menu.classList.toggle('show')
    }

    )
}

// function pour passer l'autes onbording

export function showTargetOnbord(){
    const firstOnbord =document.querySelector('#firstOnbord');
    const lastOnbord = document.querySelector('#lastOnbord');

    const previousBtn = document.querySelector('#previousOnbord')
    const nextBtn = document.querySelector('#nextOnbord')

   if(!firstOnbord || !lastOnbord) return;

    previousBtn.addEventListener('click', function(){
        firstOnbord.removeAttribute('hidden', '')
        lastOnbord.setAttribute('hidden', '')
        
    })

    nextBtn.addEventListener('click', function(){
        firstOnbord.setAttribute('hidden','')
        lastOnbord.removeAttribute('hidden', '')
  
    })

}

// this is for changing screen phone to show screen credit and some time to show seller screen on onbord page

export function changeScreenPhone() {
    const sellScreen = document.querySelector('#sellScreen')
    const creditScreen = document.querySelector('#creditScreen')

    const showSellSreen = document.querySelector('#sellBtn')
    const showCreditScreen = document.querySelector('#creditBtn')

    if(!sellScreen || !creditScreen || !showCreditScreen || !showSellSreen) return;

    showCreditScreen.addEventListener('click', function(e){
        sellScreen.setAttribute('hidden','')
        creditScreen.removeAttribute('hidden', '')
        
    })

    showSellSreen.addEventListener('click', function(e){
        creditScreen.setAttribute('hidden','')
        sellScreen.removeAttribute('hidden', '')
         
    })

}

export function changeActiveMenu (elements) {
   elements.forEach(element => element.addEventListener('click', (e) => {
    elements.forEach (element => element.classList.remove('active'))
    e.currentTarget.classList.add('active')
   }))
    
}

// it concerns just the page compte for exemple  it is show log form and hidden others 

export function showform (id){

    const logInFom = document.querySelector('#logInForm').hidden = true
    const signUpForm = document.querySelector('#signUpForm').hidden = true
    const otpForm = document.querySelector('#otpForm').hidden = true
    const rememberForm = document.querySelector('#rememberForm').hidden = true
    document.getElementById(id).hidden = false

}

// cette fonction montre et cache le toast sur la page compte

export function showToastSuccess () {
    const toast = document.querySelector('#toast')
    toast.classList.add('toast-active')

    setTimeout(() =>{
        toast.classList.remove('toast-active')
    }, 2000)
}





