<template>
  <q-layout view="lHh Lpr lFf">
    <q-header elevated>
      <q-toolbar>
        <q-btn
          flat
          dense
          round
          icon="menu"
          aria-label="Menu"
          @click="leftDrawerOpen = !leftDrawerOpen"
        />

        <q-toolbar-title>
          Difere-ai
        </q-toolbar-title>
      </q-toolbar>
    </q-header>

    <q-drawer
      v-model="leftDrawerOpen"
      show-if-above
      bordered
      content-class="bg-grey-1"
    >
      <q-card class="my-card q-mb-lg">
        <q-card-section>
          <div class="text-h6 q-mb-xs">{{empresa.name}}</div>
          <div class="row no-wrap items-center">
            <q-rating size="18px"
              v-model="empresa.rating"
              :max="5"
              color="primary"
              icon="star_border"
              icon-selected="star"
              icon-half="star_half"
            />
            <span class="text-caption text-grey q-ml-sm">{{empresa.rating}} ({{empresa.votes}})</span>
          </div>
        </q-card-section>

        <!--<img :src="empresa.imgUrls[0]" :alt="empresa.name">-->
        <img src="~assets/quasar-logo-full.svg" :alt="empresa.name" />
      </q-card>
      <q-list>
        <EssentialLink
          v-for="link in privateLinks"
          :key="link.title"
          v-bind="link"
        />
      </q-list>
    </q-drawer>

    <q-page-container>
      <router-view />
    </q-page-container>
  </q-layout>
</template>

<script>
import componentsModule from 'components/components.map.js'

export default {
  name: 'PrivateLayout',
  components: {
    EssentialLink: componentsModule.EssentialLinkComponent
  },
  data () {
    return {
      leftDrawerOpen: false,
      privateLinks: componentsModule.privateLinks,
      empresa: {
        name: 'Code4You',
        rating: 4.5,
        votes: 50,
        imgUrls: ['https://drive.google.com/file/d/1Db9gfrpKz0EUXe2fhqVsjAe76N3HgKBC/view?usp=sharing']
      }
    }
  }
}
</script>
