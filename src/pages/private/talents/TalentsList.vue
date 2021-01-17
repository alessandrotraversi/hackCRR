<template>
  <q-page>
    <div class="bg-teal-1 q-pl-lg q-pb-lg">
      <q-toolbar-title>
        <h1 class="text-h2">{{pageTitle}}</h1>
        <q-breadcrumbs active-color="primary" style="font-size: 0.8rem">
          <q-breadcrumbs-el :label="pageSection" :icon="pageIcon" />
          <q-breadcrumbs-el :label="pageDescription" />
        </q-breadcrumbs>
      </q-toolbar-title>
    </div>

    <div class="q-pa-lg row items-start justify-between q-col-gutter-lg">
      <!-- TALENTOS PARTECIPANDOS VAGAS -->
      <q-list class="col-12 col-md-6">
        <q-item-label header>
          <h2 class="text-h5">Talentos partecipando nas suas vagas</h2>
        </q-item-label>

        <div v-for="(user, index) in userList" :key="index">
          <q-item>
            <q-item-section top>
              <div class="flex row">
                <q-avatar>
                  <img :src="user.imgUrls[0]" :alt="user.name + ' ' + user.surname">
                </q-avatar>
                <div class="q-ml-lg">
                  <q-item-label lines="1">
                    <span class="text-weight-medium">{{ user.name }} {{ user.surname }}</span>
                    <span class="text-grey-8"> - {{ user.category }}</span>
                  </q-item-label>
                  <q-item-label caption lines="1">
                    <span class="text-weight-medium text-primary">{{user.rails.active}}</span> trilhas ativas / <span class="text-weight-medium text-green-13">{{user.rails.completed}}</span> trilhas concluidas
                  </q-item-label>
                  <q-item-label lines="1" class="q-mt-xs text-body2 text-weight-bold text-primary text-uppercase">
                    <router-link :to="{ name: 'talents.item', params: { id: user.id }}" class="text-primary">Ver detalhes</router-link>
                  </q-item-label>
                </div>
              </div>
            </q-item-section>
          </q-item>

          <q-separator spaced />
        </div>
      </q-list>

      <!-- TALENTOS PARTECIPANDOS JOBS -->
      <q-list class="col-12 col-md-6">
        <q-item-label header>
          <h2 class="text-h5">Talentos contratados</h2>
        </q-item-label>

        <div v-for="(user, index) in userList" :key="index">
          <q-item>
            <q-item-section top>
              <div class="flex row">
                <q-avatar>
                  <img :src="user.imgUrls[0]" :alt="user.name + ' ' + user.surname">
                </q-avatar>
                <div class="q-ml-lg">
                  <q-item-label lines="1">
                    <span class="text-weight-medium">{{ user.name }} {{ user.surname }}</span>
                    <span class="text-grey-8"> - {{ user.category }}</span>
                  </q-item-label>
                  <q-item-label caption lines="1">
                    <span class="text-weight-medium text-primary">{{user.rails.active}}</span> trilhas ativas / <span class="text-weight-medium text-green-13">{{user.rails.completed}}</span> trilhas concluidas
                  </q-item-label>
                  <q-item-label lines="1" class="q-mt-xs text-body2 text-weight-bold text-primary text-uppercase">
                    <router-link :to="{ name: 'talents.item', params: { userId: user.id }}" class="text-primary">Ver detalhes</router-link>
                  </q-item-label>
                </div>
              </div>
            </q-item-section>
          </q-item>

          <q-separator spaced />
        </div>
      </q-list>

      <!-- TALENTOS EM DESTAQUES -->
      <q-list class="col-12 col-md-6">
        <q-item-label header>
          <h2 class="text-h5">Talentos em destaque</h2>
        </q-item-label>

        <div v-for="(user, index) in userList" :key="index">
          <q-item>
            <q-item-section top>
              <div class="flex row">
                <q-avatar>
                  <img :src="user.imgUrls[0]" :alt="user.name + ' ' + user.surname">
                </q-avatar>
                <div class="q-ml-lg">
                  <q-item-label lines="1">
                    <span class="text-weight-medium">{{ user.name }} {{ user.surname }}</span>
                    <!--<span class="text-grey-8"> - {{ user.category }}</span>-->
                  </q-item-label>
                  <q-item-label caption lines="1">
                    <span class="text-weight-medium text-primary">{{user.rails.active}}</span> trilhas ativas / <span class="text-weight-medium text-green-13">{{user.rails.completed}}</span> trilhas concluidas
                  </q-item-label>
                  <q-item-label lines="1" class="q-mt-xs text-body2 text-weight-bold text-primary text-uppercase">
                    <router-link :to="{ name: 'talents.item', params: { userId: user.id }}" class="text-primary">Ver detalhes</router-link>
                  </q-item-label>
                </div>
              </div>
            </q-item-section>
          </q-item>

          <q-separator spaced />
        </div>
      </q-list>
    </div>
  </q-page>
</template>

<script>
export default {
  name: 'PageTalentsList',
  data: () => {
    return {
      pageTitle: 'Lista talentos',
      pageSection: 'Talentos',
      pageDescription: 'Lista',
      pageIcon: 'supervisor_account',
      userList: [
        {
          id: 1,
          name: 'Ana',
          surname: 'Luíza',
          category: 'Jovem Aprendiz',
          about: '',
          imgUrls: ['https://firebasestorage.googleapis.com/v0/b/hackccr-a3185.appspot.com/o/talentos%2Fperfil-1-500x500.png?alt=media&token=89540aa9-315d-4c53-91fb-c45f60fcfcb1'],
          rails: {
            active: 2,
            completed: 5
          }
        },
        {
          id: 2,
          name: 'Leonardo',
          surname: 'DAlessandro',
          category: 'Joven Trainee',
          imgUrls: ['https://firebasestorage.googleapis.com/v0/b/hackccr-a3185.appspot.com/o/talentos%2Fperfil-2-500x500.png?alt=media&token=f1e89992-3271-4866-9a6a-91d008666dfe'],
          rails: {
            active: 4,
            completed: 1
          }
        },
        {
          id: 3,
          name: 'Leonardo',
          surname: 'DAlessandro 3',
          category: 'Jovem Líder',
          imgUrls: ['https://firebasestorage.googleapis.com/v0/b/hackccr-a3185.appspot.com/o/talentos%2Fperfil-3-500x500.png?alt=media&token=a06b6ddc-bebd-4d87-87fb-344c482deacf'],
          rails: {
            active: 2,
            completed: 2
          }
        }
      ]
    }
  }
}
</script>
