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

    <div class="q-pa-lg flex row items-start">
      <div class="col-6">
        <q-form @submit="saveNewItem" @reset="resetNewObj" class="q-gutter-md">
          <q-stepper
            v-model="step"
            vertical
            color="primary"
            animated
          >
            <q-step
              :name="1"
              title="Select campaign settings"
              icon="settings"
              :done="step > 1"
            >
              For each ad campaign that you create, you can control how much you're willing to
              spend on clicks and conversions, which networks and geographical locations you want
              your ads to show on, and more.

              <div class="q-mt-md q-mb-md">
                <q-input
                  filled
                  v-model="newItem.name"
                  label="Nome nova trilha *"
                  hint="Nome trilha"
                  lazy-rules
                  :rules="[ val => val && val.length > 0 || 'Please type something']"
                />
              </div>

              <q-separator />

              <q-stepper-navigation>
                <q-btn @click="step = 2" color="primary" label="Continue" v-if="newItem.name" />
              </q-stepper-navigation>
            </q-step>

            <q-step
              :name="2"
              title="Create an ad group"
              icon="create_new_folder"
              :done="step > 2"
            >
              An ad group contains one or more ads which target a shared set of keywords.

              <div class="q-mt-md q-mb-md">
                <q-input
                  v-model="newItem.abstract"
                  label="Descriçao nova trilha *"
                  hint="Descriçao trilha"
                  lazy-rules
                  :rules="[ val => val && val.length > 0 || 'Please type something']"
                  filled
                  autogrow
                />
              </div>

              <q-separator />

              <q-stepper-navigation>
                <q-btn @click="step = 3" color="primary" label="Continue" v-if="newItem.abstract" />
                <q-btn flat @click="step = 1" color="primary" label="Voltar" class="q-ml-sm" />
              </q-stepper-navigation>
            </q-step>

            <q-step
              :name="3"
              title="Ad template"
              icon="assignment"
              :done="step > 3"
            >
              This step won't show up because it is disabled.

              <div class="flex row justify-between q-col-gutter-sm q-mt-md q-mb-md">
                <q-select
                  class="col-12 col-md-4"
                  v-model="newItem.rail_category_id"
                  :options="categoryRails"
                  label="Selecionar tipo de trilha"
                  option-value="id"
                  option-label="name"
                  emit-value
                  map-options
                />

                <q-select
                  class="col-12 col-md-4"
                  v-model="newItem.user_category_id"
                  :options="categoryTalents"
                  label="Selecionar a categoria de talentos"
                  option-value="id"
                  option-label="name"
                  emit-value
                  map-options
                />

                <q-select
                  class="col-12 col-md-4"
                  v-model="newItem.status"
                  :options="statusRails"
                  label="Selecionar estado"
                  option-value="id"
                  option-label="name"
                  emit-value
                  map-options
                />
              </div>

              <q-stepper-navigation>
                <q-btn @click="step = 4" color="primary" label="Continue"
                  v-if="newItem.rail_category_id && newItem.user_category_id"
                />
                <q-btn flat @click="step = 2" color="primary" label="Voltar" class="q-ml-sm" />
              </q-stepper-navigation>
            </q-step>

            <q-step
              :name="4"
              title="Create an ad"
              icon="add_comment"
            >
              Try out different ad text to see what brings in the most customers, and learn how to
              enhance your ads using features like ad extensions. If you run into any problems with
              your ads, find out how to tell if they're running and how to resolve approval issues.

              <q-separator />

              <q-stepper-navigation>
                <q-btn color="primary" label="Criar" type="submit" />
                <q-btn flat @click="step = 3" color="primary" label="Voltar" class="q-ml-sm" />
              </q-stepper-navigation>
            </q-step>
          </q-stepper>

          <div>
            <q-btn label="Resetar" color="primary" flat class="q-ml-sm" type="reset" />
          </div>
        </q-form>
      </div>
      <div class="col-5 q-ml-lg">
        <div class="text-h3 q-mb-lg">Resume</div>
        <div class="text-h5 q-mb-lg">Nome: <span class="text-bold">{{newItem.name}}</span></div>
        <p class="text-overline">{{newItem.abstract}}</p>

        <q-separator />

        <div class="q-mt-lg">Categoria de trilha:
          <span class="text-bold" v-for="cr in categoryRails" :key="cr.id">
            <span v-if="newItem.rail_category_id === cr.id"> {{cr.name}}</span>
          </span>
        </div>
        <div class="q-mt-sm q-mb-sm">Talentos selecionados:
          <span class="text-bold" v-for="ct in categoryTalents" :key="ct.id">
            <span v-if="newItem.user_category_id === ct.id"> {{ct.name}}</span>
          </span>
        </div>
        <div class="q-mb-lg">Estado atual da trilha:
          <span class="text-bold" v-for="sr in statusRails" :key="sr.id">
            <span v-if="newItem.status === sr.id"> {{sr.name}}</span>
          </span>
        </div>

        <q-separator />

        <q-timeline color="secondary">
          <q-timeline-entry v-for="hItem in newItem.activities" :key="hItem.id">
            <div v-if="!hItem.details" class="text-h3 text-bold">{{hItem.title}}</div>
            <div v-if="hItem.details" class="text-h6 text-bold">{{hItem.title}}</div>
            <div v-if="hItem.details">{{hItem.details.description}}</div>
          </q-timeline-entry>
        </q-timeline>

      </div>
    </div>

  </q-page>
</template>

<script>
export default {
  name: 'PageRailsCreate',
  data: () => {
    return {
      pageTitle: 'Criar nova trilha',
      pageSection: 'Trilhas',
      pageDescription: 'Criar nova',
      pageIcon: 'edit_road',
      step: 1,
      newItem: {
        name: null,
        abstract: null,
        rail_category_id: null,
        user_category_id: null,
        status: 2,
        activities: [
          {
            id: 1,
            item: false,
            title: 'First activities',
            details: null
          },
          {
            id: 2,
            item: true,
            title: 'Title activity 1',
            details: {
              description: 'Lorem ipsum dolor sit amet, consectetur adipisicing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.',
              group: 1 // reading
            }
          },
          {
            id: 3,
            item: true,
            title: 'Title activity 2',
            details: {
              description: 'Lorem ipsum dolor sit amet, consectetur adipisicing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.',
              group: 1 // reading
            }
          },
          {
            id: 4,
            item: true,
            title: 'Second activity',
            details: null
          },
          {
            id: 5,
            item: true,
            title: 'Title activity 3',
            details: {
              description: 'Lorem ipsum dolor sit amet, consectetur adipisicing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.',
              group: 2 // Jobs
            }
          }
        ]
      },
      categoryRails: [
        {
          id: 1,
          name: 'Vagas'
        },
        {
          id: 2,
          name: 'Jobs'
        }
      ],
      categoryTalents: [
        {
          id: 1,
          name: 'Jovem Aprendiz'
        },
        {
          id: 2,
          name: 'Jovem trainee'
        },
        {
          id: 3,
          name: 'Jovem Líder'
        }
      ],
      statusRails: [
        {
          id: 0,
          name: 'Ativo'
        },
        {
          id: 2,
          name: 'Desativo'
        }
      ]
    }
  },
  methods: {
    resetNewObj () {
      this.newItem.name = null
      this.newItem.abstract = null
      this.newItem.rail_category_id = null
      this.newItem.user_category_id = null
      this.newItem.status = 2
    },
    saveNewItem () {
      this.resetNewObj()
    }
  }
}
</script>
