import api from './api'
import fetchBase from './fetch.base'
import _ from 'lodash'

const API = api.baseAPI
const header = fetchBase.getHeader()

export const getRecords = async (path, params = {}) => {
  return API.fetchBase.request({
    url: `/${path}`,
    method: 'GET',
    params,
    ...header
  })
}

export const getRecord = async (path, id) => {
  return API.get(`/${path}/${id}`, header)
}

export const createRecord = async (path, data) => {
  return API.post(`/${path}`, data, header)
}

export const deleteRecord = async (path, id) => {
  return API.delete(`/${path}/${id}`, header)
}

export const updateRecord = async (path, id, data) => {
  return API.put(`/${path}/${id}`, data, header)
}
