import _ from 'lodash'

const handleException = (e) => {
  try {
    const { response } = e
    if (!_.isUndefined(response.data)) {
      const { erros } = response.data
      if (!_.isUndefined(erros)) {
        const erro = _.head(erros)
        Vue.prototype.$q.notify({ message: erro.mensagem, color: 'red' })
      } else {
        for (let field in response.data) {
          const currentField = response.data[field]
          if (_.isArray(currentField)) {
            Vue.prototype.$q.notify({ message: currentField.join(', '), color: 'red' })
          }
        }
      }
    }
  } catch (err) {
    console.log('handleException -> catch -> err', err)
    Vue.prototype.$q.notify({ message: err.getMessage(), color: 'red' })
  }
}

export {
  handleException
}