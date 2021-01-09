import Vue from 'vue'
import _ from 'lodash'

//import { VueReCaptcha } from 'vue-recaptcha-v3'

//import { recaptchaKey, path } from '../config/api'

// Vue.use(VueReCaptcha, { siteKey: recaptchaKey })


const favicon = document.getElementById('favicon')
favicon.href = `${path}/logo.png`

import {
  required,
  min3Chars,
  min6Chars,
  cpfValid,
  emailValid,
  valorMaiorQueZero
} from '../services/form-validation'

import { userRoles } from '../shared/constants/userRoles'



Vue.prototype.$validation = {
  rules: {
    obrigatorio: [required],
    senha: [min6Chars, required],
    senhaNaoObrigatoria: [min6Chars],
    email: [emailValid, required],
    emailNaoObrigatorio: [emailValid],
    cpf: [cpfValid, required],
    cpfNaoObrigatorio: [cpfValid],
    min3: [min3Chars, required],
    min3NaoObrigatorio: [min3Chars],
    min6: [min6Chars, required],
    min6NaoObrigatorio: [min6Chars],
    maiorQueZero: [valorMaiorQueZero]
  }
}

Vue.prototype.$constants = {
  userRoles
}