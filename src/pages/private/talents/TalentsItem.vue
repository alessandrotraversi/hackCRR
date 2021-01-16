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
            <div>{{item.description}}</div>
            <q-linear-progress :value="item.progress" class="q-mt-md" color="secondary" />
          </q-timeline-entry>
        </q-timeline>
      </div>
    </div>
  </q-page>
</template>

<script>
export default {
  name: 'PageTalentsItem',
  data: () => {
    return {
      pageTitle: 'Detalhe do perfil',
      pageSection: 'Talentos',
      pageDescription: 'Detalhe do perfil',
      pageIcon: 'supervisor_account',

      userDetails: {
        id: 1,
        name: 'Leonardo',
        surname: 'DAlessandro',
        category: 'Joven Trainee',
        about: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.',
        imgUrls: ['https://cdn.quasar.dev/img/avatar.png'],
        rails: {
          active: 2,
          completed: 5,
          timeline: [
            {
              icon: null,
              color: null,
              date: 'FEBRUARY 22, 1986',
              title: 'Event Title',
              description: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.',
              progress: 0.4
            },
            {
              icon: 'insights',
              color: null,
              date: 'FEBRUARY 21, 1986',
              title: 'Event Title',
              description: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.',
              progress: 0.7
            },
            {
              icon: 'edit',
              color: 'orange',
              date: 'FEBRUARY 21, 1986',
              title: 'Event Title',
              description: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.',
              progress: 0.2
            }
          ]
        },
        social: [
          { name: 'Facebook', url: 'www.facebook.com' },
          { name: 'Linkedin', url: 'www.linkedin.com' },
          { name: 'Instagram', url: 'www.instagram.com' }
        ]
      }
    }
  }
}
</script>
