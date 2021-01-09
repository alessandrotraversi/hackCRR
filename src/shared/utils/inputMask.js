import _ from 'lodash'

const removeMask = (val) => {
  val = val.replace(/,/g, '_')
  val = val.replace(/\./g, '')
  val = val.replace(/_/g, '.')

  return val
}

const getOnlyDigits = (val) => {
  if (_.isNil(val) || _.isEmpty(val)) {
    return null
  }

  val = val.replace(/ /g, '')
  val = val.replace(/\(/g, '')
  val = val.replace(/\)/g, '')
  val = val.replace(/,/g, '')
  val = val.replace(/\./g, '')
  val = val.replace(/_/g, '')
  val = val.replace(/-/g, '')
  val = val.replace(/\\/g, '')
  val = val.replace(/\//g, '')

  return val
}

export {
  removeMask,
  getOnlyDigits
}