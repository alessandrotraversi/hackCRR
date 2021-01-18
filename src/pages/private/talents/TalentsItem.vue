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

    <div class="q-pa-lg row items-start q-col-gutter-lg">
      <div class="col-md-3">
        <q-card class="my-card">
          <q-img :src="userDetails.imgUrls[0]" :alt="userDetails.name + ' ' + userDetails.surname" />

          <q-card-section>
            <q-btn
              fab
              color="primary"
              icon="place"
              class="absolute"
              style="top: 0; right: 12px; transform: translateY(-50%);"
            />

            <div class="row no-wrap items-center">
              <div class="col text-h6 ellipsis">
                {{userDetails.name + ' ' + userDetails.surname}}
              </div>
              <div class="col-auto text-grey text-caption q-pt-md row no-wrap items-center">
                <q-icon name="place" />
                250 ft
              </div>
            </div>

          </q-card-section>

          <q-card-section class="q-pt-none">
            <div class="text-subtitle1">{{userDetails.category}}</div>
            <div class="text-caption text-grey">{{userDetails.about}}</div>
          </q-card-section>

          <q-separator />

          <q-card-section>
            <q-list bordered separator style="max-width: 318px" v-for="(itemLink, index) in userDetails.social" :key="index">
              <q-item clickable v-ripple>
                <a :href="itemLink.url" :title="itemLink.name" target="_blank" class="text-primary">
                  Meu perfil <span class="text-bold text-uppercase">{{itemLink.name}}</span>
                </a>
              </q-item>
            </q-list>
          </q-card-section>

          <q-separator />

          <q-card-actions>
            <q-btn round color="black" icon="local_post_office" />
            <q-btn round color="black" icon="forum" />
            <q-btn round color="black" icon="call" />
          </q-card-actions>
        </q-card>
      </div>
      <div class="col-md-6">
        <q-timeline color="secondary">
          <q-timeline-entry heading>
            Historico
          </q-timeline-entry>

          <q-timeline-entry
            v-for="(item, index) in userDetails.rails.timeline"
            :key="index"
            :title="item.title"
            :subtitle="item.date"
            :color="item.color"
          >
            <div class="ellipsis-2-lines">{{item.description}}</div>
            <q-linear-progress :value="item.progress" class="q-mt-md" color="secondary" />
            <q-btn outline rounded :to="{ name: 'rails.item', params: { id: 1 }}" class="q-mt-md q-mb-lg text-weight-bold text-primary text-uppercase">Ver detalhes</q-btn>
          </q-timeline-entry>
        </q-timeline>
      </div>
    </div>
  </q-page>
</template>

<script>
import { db } from 'src/boot/firebase'
export default {
  name: 'PageTalentsItem',
  data: () => {
    return {
      pageTitle: 'Talento selecionado',
      pageSection: 'Talentos',
      pageDescription: 'Detalhe do perfil',
      pageIcon: 'supervisor_account',

      userDetails: {}
    }
  },
  async mounted () {
    this.getTalent()
  },
  methods: {
    async getTalent () {
      try {
        const endpoint = 'userDetails'
        const response = await db.ref(endpoint)

        response.on('value', (snapshot) => {
          this.userDetails = snapshot.val()
        })
      } catch (error) {
        console.table(error)
      }
    }
  }
}
</script>
