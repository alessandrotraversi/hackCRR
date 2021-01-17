<template>
  <q-page class="bg-custom flex flex-center items-center row" style="background: url('https://image.freepik.com/free-photo/red-paper-plane-out-line-with-white-paper-change-disrupt-finding-new-normal-way-blue-background-lift-business-creativity-new-idea-discovery-innovation-technology_50039-1450.jpg') center center no-repeat; background-size: cover;">
    <div class="col-12 col-md-4 flex flex-center items-center row">
      <img src="https://firebasestorage.googleapis.com/v0/b/hackccr-a3185.appspot.com/o/logo-difereai%2Flogo-diferese-branco.png?alt=media&token=09513822-7955-425a-8afd-349b1dc1910f" alt="logo DifereAI" class="col-8 col-md-4 q-mb-lg" />
      <q-card class="my-card text-grey-8 col-12">
        <q-card-section class="q-p-lg">
          <div class="text-h6 text-uppercase">Cadastro empresa</div>
        </q-card-section>

        <q-card-section class="q-p-lg">
          <q-input
            v-model="username"
            label="Email"
            lazy-rules
            :rules="[ val => val && val.length > 0 || 'Please type something']"
          />
          <q-input
            type="password"
            v-model="password"
            label="Senha"
            lazy-rules
            :rules="[ val => val && val.length > 0 || 'Please type something']"
          />
          <q-input
            type="password"
            v-model="password_confirmation"
            label="Repetir senha"
            lazy-rules
            :rules="[ val => password || 'As senhas não coincidem']"
          />
        </q-card-section>

        <q-card-actions class="q-pa-lg">
          <q-btn color="secondary" @click="signin">Enviar</q-btn>
          <q-btn flat color="secondary" :to="{name: 'login'}">Login</q-btn>
        </q-card-actions>
      </q-card>
    </div>
  </q-page>
</template>

<script>
import { firebase } from 'src/boot/firebase'
export default {
  name: 'PageLogin',
  data: () => {
    return {
      username: null,
      password: null,
      password_confirmation: null
    }
  },
  methods: {
    async signin () {
      const validate = this.validation()

      if (validate) {
        try {
          const response = await firebase.auth().createUserWithEmailAndPassword(this.username, this.password)

          window.localStorage.setItem('isAuth', 'true')

          this.$router.push({ name: 'rails.list' })

          return response
        } catch (error) {
          console.table(error)
        }
      }
    },
    validation () {
      if (this.password === this.password_confirmation) {
        return true
      }
      return false
    }
  }
}
</script>
