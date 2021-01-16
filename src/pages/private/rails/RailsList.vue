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
        <div v-for="(item, index) in myRails.vagas" :key="index" class="q-mb-sm">
          <q-item class="bg-grey-1">
            <div class="flex row items-center justify-between q-col-gutter-lg">
              <div class="col-md-1 col-sm-2">
                <q-btn round color="teal-6" icon="network_check" v-if="item.status === 0" />
                <q-btn round color="yellow-6" icon="warning" v-if="item.status === 1" />
                <q-btn round color="red-6" icon="error" v-if="item.status === 2" />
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
      <q-list class="col-6 q-mt-lg">
        <div class="text-h4">Trilhas de jobs</div>
        <q-separator class="q-mt-sm q-mb-lg" />
        <div v-for="(item, index) in myRails.jobs" :key="index" class="q-mb-sm">
          <q-item class="bg-grey-1">
            <div class="flex row items-center justify-between q-col-gutter-lg">
              <div class="col-md-1 col-sm-2">
                <q-btn round color="teal-6" icon="network_check" v-if="item.status === 0" />
                <q-btn round color="yellow-6" icon="warning" v-if="item.status === 1" />
                <q-btn round color="red-6" icon="error" v-if="item.status === 2" />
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
export default {
  name: 'PageRailsList',
  data: () => {
    return {
      pageTitle: 'Minhas trilhas',
      pageSection: 'Trilhas',
      pageDescription: 'Lista',
      pageIcon: 'edit_road',
      myRails: {
        vagas: [
          {
            id: 1,
            name: 'Front-end Vue.js com foco em tests',
            status: 2,
            abstract: 'Contratação de desenvolvedor front-end para desenvolver testes automatizados em sistemas/aplicações criadas com Vue.js. O caminho proposto permitirá que você alcance um nível intermediário na criação de testes unitarios com foco na ferramenta JEST. O conhecimento mínimo de Javascript e / ou Typescript é um pré-requisito.',
            analytics: {
              started: 110,
              finished: 50
            }
          },
          {
            id: 2,
            name: 'Midia paga online',
            status: 0,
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
            abstract: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.',
            analytics: {
              started: 110,
              finished: 50
            }
          }
        ],
        jobs: [
          {
            id: 1,
            name: 'Front-end Vue.js com foco em tests',
            status: 2,
            abstract: 'Contratação de desenvolvedor front-end para desenvolver testes automatizados em sistemas/aplicações criadas com Vue.js. O caminho proposto permitirá que você alcance um nível intermediário na criação de testes unitarios com foco na ferramenta JEST. O conhecimento mínimo de Javascript e / ou Typescript é um pré-requisito.',
            analytics: {
              started: 110,
              finished: 50
            }
          },
          {
            id: 2,
            name: 'Midia paga online',
            status: 0,
            abstract: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.',
            analytics: {
              started: 110,
              finished: 50
            }
          },
          {
            id: 3,
            name: 'Midia paga online',
            status: 0,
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
}
</script>
