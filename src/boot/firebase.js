import firebase from 'firebase/app'

import 'firebase/auth'
import 'firebase/database'

import { fireConfig } from '../config/firebase'

// eslint-disable-next-line
firebase.initializeApp(fireConfig)
const db = firebase.database()

export { db, firebase }
