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
            </div>

          </q-card-section>

          <q-card-section class="q-pt-none">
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
    </div>
  </q-page>
</template>

<script>
export default {
  name: 'PageProfile',
  data: () => {
    return {
      pageTitle: 'Perfil da sua empresa',
      pageSection: 'Perfil',
      pageDescription: 'Detalhe da sua empresa',
      pageIcon: 'store_mall_directory',

      userDetails: {
        id: 1,
        name: 'Code4You',
        surname: '',
        category: 'empresa',
        about: 'A nossa paixão na Code 4you é facilitar a rotina das pessoas, tornando seus sites mais  convenientes, utilizando inteligência e tecnologia. Venha fazer parte da startup que mais cresce na região.  ',
        imgUrls: ['https://firebasestorage.googleapis.com/v0/b/hackccr-a3185.appspot.com/o/empresa%2Flogo-300x200.png?alt=media&token=615e3303-6c47-43fe-a0dd-7b7c0fa52490'],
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
