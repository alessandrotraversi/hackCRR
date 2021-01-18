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

    <div class="q-pa-lg flex row">
      <router-link :to="{ name: 'rails.create'}" class="text-primary" style="text-decoration:none">
        <q-btn label="Cirar nova trilha" icon="add_circle" color="secondary" />
      </router-link>
    </div>

    <q-separator />

    <div class="q-pa-lg flex row items-start justify-between q-col-gutter-lg">
      <q-list class="col-6 q-mt-lg">
        <div class="text-h4">Trilhas de vagas</div>
        <q-separator class="q-mt-sm q-mb-lg" />
        <div v-for="(item, index) in myRails" :key="index" class="q-mb-sm">
          <q-item class="bg-grey-1">
            <div class="flex row items-center justify-between q-col-gutter-lg">
              <div class="col-md-1 col-sm-2">
                <q-btn round color="teal-6" icon="network_check" v-if="item.status === 0">
                  <q-tooltip>Em aberto</q-tooltip>
                </q-btn>
                <q-btn round color="yellow-6" icon="warning" v-if="item.status === 1">
                  <q-tooltip>Fechando</q-tooltip>
                </q-btn>
                <q-btn round color="red-6" icon="error" v-if="item.status === 2">
                  <q-tooltip>Conclusa</q-tooltip>
                </q-btn>
              </div>
              <div class="col-md-11 col-sm-10">
                <div class="text-weight-medium text-h5">{{item.name}}</div>
                <div class="text-weight-light" style="font-size:0.8rem">
                  started: <span class="text-bold">{{item.analytics.started}}</span> - finished: <span class="text-bold">{{item.analytics.finished}}</span>
                </div>

                <div class="q-mt-sm q-mb-sm text-body2 ellipsis-2-lines">{{item.abstract}}</div>
                <q-btn outline rounded :to="{ name: 'rails.item', params: { id: item.id }}" class="q-mt-xs text-weight-bold text-primary text-uppercase">Ver detalhes</q-btn>
              </div>
            </div>
          </q-item>
        </div>
      </q-list>
    </div>

    <q-separator class="q-mb-lg" />
  </q-page>
</template>

<script>
import { db } from 'src/boot/firebase'
export default {
  name: 'PageRailsList',
  data: () => {
    return {
      pageTitle: 'Minhas trilhas',
      pageSection: 'Trilhas',
      pageDescription: 'Lista',
      pageIcon: 'edit_road',
      myRails: []
    }
  },
  async mounted () {
    this.railsList()
  },
  methods: {
    async railsList () {
      try {
        const endpoint = 'myRails/vagas'
        const response = await db.ref(endpoint)

        response.on('value', (snapshot) => {
          this.myRails = snapshot.val()
        })
      } catch (error) {
        console.table(error)
      }
    }
  }
}
</script>
