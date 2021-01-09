import _ from 'lodash'
import chars from '../shared/constants/invalidChars'

function stringifyInput (val) {
  const stringVal = `${val}`
  return stringVal
}

function checkChars (checkString) {
  let toCheck
  let counter = 0

  const result = {
    message: null,
    valid: true
  }

  if (_.isString(checkString)) {
    toCheck = checkString
  } else {
    toCheck = stringifyInput(checkString)
  }

  chars.invalidChars.forEach( (item) => {
    if (checkString.indexOf(item) >= 0) {
      counter++
    }
  })

  if (counter > 0) {
    result.message = chars.textMessage
    result.valid = false
  }

  return result
}

export default {
  checkChars
}