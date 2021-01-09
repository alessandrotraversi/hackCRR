import { url } from '../config/api'
import axios from 'axios'
import _ from 'lodash'
import Vue from 'vue'

// Backend
const baseAPI = axios.create({
  baseURL: `${url}`
})

baseAPI.interceptors.response.use(
  response => response,
  error => {
    const { status } = error.response
    if (status === 401) {
      Vue.prototype.$q.loading.hide()
      window.location.href = '/#/'
    }
    return Promise.reject(error)
  }
)

// User Agent
import uaEndpoint from '@/core/config/_userstackFingerprint'
const uaAPI = axios.create({
  baseURL: uaEndpoint.userstackAPIfreePlan
})



export default {
  baseAPI,
  uaAPI
}