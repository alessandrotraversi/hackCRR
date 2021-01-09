import _ from 'lodash'
import { removeMask } from '../shared/utils/inputMask'

export const required = (val) => {
  const displayMessage = 'Campo obrigatório'

  if (_.isArray(val)) {
    return val.length || displayMessage
  }

  return (val !== null && val !== '') || displayMessage
}

export const valorMaiorQueZero = (val) => {
  const displayMessage = 'O valor deve ser maior que 0'

  if (_.isNull(val)) {
    return displayMessage
  }

  const valor = parseFloat(removeMask(val))

  return valor > 0 || displayMessage
}

export const min3Chars = (val) => {
  const displayMessage = 'Deve ter no mínimo 3 caracteres'

  if (_.isNull(val) || _.isUndefined(val) || val === '') {
    return true
  }

  if (_.isString(val)) {
    return (val.length >= 3) || displayMessage
  }

  return displayMessage
}

export const min6Chars = (val) => {
  const displayMessage = 'Deve ter no mínimo 6 caracteres'

  if (_.isNull(val) || _.isUndefined(val) || val === '') {
    return true
  }

  if (_.isString(val)) {
    return (val.length >= 6) || displayMessage
  }

  return displayMessage
}

export const cpfValid = (val) => {
  const displayMessage = 'CPF inválido'

  if (_.isNull(val) || _.isUndefined(val) || val === '') {
    return true
  }

  const _cpf = (cpf) => {
    cpf = cpf.replace(/[^\d]+/g, '')
    if (cpf === '') return false
    if (cpf.length !== 11 || cpf === '00000000000' || cpf === '11111111111' || cpf === '22222222222' || cpf === '33333333333' || cpf === '44444444444' || cpf === '55555555555' || cpf === '66666666666' || cpf === '77777777777' || cpf === '88888888888' || cpf === '99999999999') {
      return false
    }
    let add = 0
    for (let i = 0; i < 9; i++) {
      add += parseInt(cpf.charAt(i)) * (10 - i)
    }
    let rev = 11 - (add % 11)
    if (rev === 10 || rev === 11) {
      rev = 0
    }
    if (rev !== parseInt(cpf.charAt(9))) {
      return false
    }
    add = 0
    for (let i = 0; i < 10; i++) {
      add += parseInt(cpf.charAt(i)) * (11 - i)
    }
    rev = 11 - (add % 11)
    if (rev === 10 || rev === 11) {
      rev = 0
    }
    if (rev !== parseInt(cpf.charAt(10))) {
      return false
    }
    return true
  }
  return _cpf(val) || displayMessage
}

export const emailValid = (val) => {
  const displayMessage = 'E-mail inválido'

  if (_.isNull(val) || _.isUndefined(val) || val === '') {
    return true
  }

  // eslint-disable-next-line
  const rule = /^(([^<>()\[\]\.,;:\s@\"]+(\.[^<>()\[\]\.,;:\s@\"]+)*)|(\".+\"))@(([^<>()[\]\.,;:\s@\"]+\.)+[^<>()[\]\.,;:\s@\"]{2,})$/i
  return rule.test(val) || displayMessage
}