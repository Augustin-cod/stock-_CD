import { signUpUsers, logInUsers } from "./compte.js";
import { setUpOtp, getUserCode } from "./otp.js";
import { isCompareTrue, regenerateOtpCode } from "./auth_user.js";

setUpOtp()
const signForm = document.querySelector('#logInForm')
signForm.addEventListener('submit', signUpUsers)
const logForm = document.querySelector('#logInForm')
logForm.addEventListener('submit', logInUsers)


const verifyBtn = document.querySelector('#verifyBtn').addEventListener('click', isCompareTrue)
const resendOtpBtn = document.querySelector('#resendBtn').addEventListener('click', regenerateOtpCode)

