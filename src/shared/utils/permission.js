import _ from 'lodash'
import { PERMISSIONS } from '../config/permissions'

const verifyPermissionFromPage = (page) => {
  const usuario = JSON.parse(localStorage.getItem('usuario'))
  let tipo = null

  if (_.isNil(usuario)) {
    return true
  }

  if (_.isNil(PERMISSIONS)) {
    return true
  }

  if (usuario.type === 'ADMIN') {
    return true
  }

  tipo = PERMISSIONS[usuario.type]

  if (_.isNil(tipo)) {
    return true
  }

  if (tipo.paginas.indexOf('*') >= 0) {
    return true
  } else {
    if (tipo.paginas.indexOf(page) >= 0) {
      return true
    }
  }

  return false
}

const userHasPermission = (permissionKey) => {
  const usuario = JSON.parse(localStorage.getItem('usuario'))
  const { permissions, type } = usuario
  const permissionKeys = permissions.map(p => p.key)
  return (permissionKeys.indexOf(permissionKey) >= 0) || type === 'ADMIN'
}

export {
  verifyPermissionFromPage,
  userHasPermission
}