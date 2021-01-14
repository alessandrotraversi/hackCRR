<template>
  <q-page>
    <div class="bg-teal-1 q-pl-lg q-pb-lg">
      <q-toolbar-title>
        <h1 class="text-h2">{{pageTitle}}</h1>
        <q-breadcrumbs active-color="primary" style="font-size: 0.8rem">
          <q-breadcrumbs-el label="Dashboard" icon="blur_linear" />
          <q-breadcrumbs-el :label="pageSection" :icon="pageIcon" />
          <q-breadcrumbs-el :label="pageDescription" />
        </q-breadcrumbs>
      </q-toolbar-title>
    </div>

    <div class="q-pa-lg flex row items-start justify-between">
      <div class="col-12 q-mb-lg">
        <router-link :to="{ name: 'rails.create'}" class="text-primary" style="text-decoration:none">
          <q-btn label="Cirar nova trilha" icon="add_circle" color="secondary" />
        </router-link>
      </div>

      <q-list class="col-6">
        <div v-for="(item, index) in myRails" :key="index">
          <q-item>
            <q-item-section top>
              <q-item-label lines="1">
                <div class="flex row items-center">
                  <div class="q-mr-sm q-mb-sm">
                    <q-btn round color="teal-6" icon="network_check" v-if="item.status === 0" />
                    <q-btn round color="yellow-6" icon="warning" v-if="item.status === 1" />
                    <q-btn round color="red-6" icon="error" v-if="item.status === 2" />
                  </div>
                  <div>
                    <span class="text-weight-medium text-h5">
                      {{item.name}}
                      <span v-if="item.category_id === 1"> (Vagas) </span>
                      <span v-if="item.category_id === 2"> (Jobs) </span>

                      <span class="text-weight-light" style="font-size:0.8rem">
                        started: <span class="text-bold">{{item.analytics.started}}</span> - finished: <span class="text-bold">{{item.analytics.finished}}</span>
                      </span>
                    </span>
                  </div>
                </div>
              </q-item-label>
              <q-item-label caption lines="2" class="q-mt-sm q-mb-sm">{{item.abstract}}</q-item-label>
              <q-item-label lines="1" class="q-mt-xs text-body2 text-weight-bold text-primary text-uppercase">
                <router-link :to="{ name: 'rails.item', params: { id: item.id }}" class="text-primary">Ver detalhes</router-link>
              </q-item-label>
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
  name: 'PageRailsList',
  data: () => {
    return {
      pageTitle: 'Lista trilhas',
      pageSection: 'Trilhas',
      pageDescription: 'Lista',
      pageIcon: 'edit_road',
      myRails: [
        {
          id: 1,
          name: 'Gestor de Negocio',
          status: 1,
          category_id: 1,
          abstract: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.',
          analytics: {
            started: 110,
            finished: 50
          }
        },
        {
          id: 2,
          name: 'Midia paga online',
          status: 0,
          category_id: 2,
          abstract: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.',
          analytics: {
            started: 110,
            finished: 50
          }
        },
        {
          id: 3,
          name: 'Midia paga online',
          status: 2,
          category_id: 2,
          abstract: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.',
          analytics: {
            started: 110,
            finished: 50
          }
        }
      ]
    }
  }
}
</script>
