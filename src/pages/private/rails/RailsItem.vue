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

    <div class="q-pa-lg flex row items-start">
      <div class="col-5 q-ml-lg">
        <div class="text-h3 q-mb-lg">Resume</div>
        <div class="text-h5 q-mb-lg">
          Nome: <span class="text-bold">{{rail.name}}</span>
          <q-popup-edit v-model="rail.name" :validate="val => val.length > 5">
            <template v-slot="{ initialValue, value, emitValue, validate, set, cancel }">
              <q-input
                autofocus
                dense
                :value="rail.name"
                hint="Nome"
                :rules="[
                  val => validate(value) || 'More than 5 chars required'
                ]"
                @input="emitValue"
              >
                <template v-slot:after>
                  <q-btn flat dense color="negative" icon="cancel" @click.stop="cancel" />
                  <q-btn flat dense color="positive" icon="check_circle" @click.stop="set" :disable="validate(value) === false || initialValue === value" />
                </template>
              </q-input>
            </template>
          </q-popup-edit>
        </div>
        <p class="text-overline">
          {{rail.abstract}}
          <q-popup-edit v-model="rail.abstract" :validate="val => val.length > 5">
            <template v-slot="{ initialValue, value, emitValue, validate, set, cancel }">
              <q-input
                type="textarea"
                autofocus
                dense
                :value="rail.abstract"
                hint="Descriçao"
                :rules="[
                  val => validate(value) || 'More than 5 chars required'
                ]"
                @input="emitValue"
              >
                <template v-slot:after>
                  <q-btn flat dense color="negative" icon="cancel" @click.stop="cancel" />
                  <q-btn flat dense color="positive" icon="check_circle" @click.stop="set" :disable="validate(value) === false || initialValue === value" />
                </template>
              </q-input>
            </template>
          </q-popup-edit>
        </p>
        <q-separator />
        <div class="q-mt-sm q-mb-sm text-h6" style="font-size: 1.0rem">
          <span class="text-light text-weight-light">Carga Horária: </span>
          <br />
          {{rail.details.workload}}
          <q-popup-edit v-model="rail.details.workload" :validate="val => val.length > 5">
            <template v-slot="{ initialValue, value, emitValue, validate, set, cancel }">
              <q-input
                autofocus
                dense
                :value="rail.details.workload"
                hint="Carga Horária: "
                :rules="[
                  val => validate(value) || 'More than 5 chars required'
                ]"
                @input="emitValue"
              >
                <template v-slot:after>
                  <q-btn flat dense color="negative" icon="cancel" @click.stop="cancel" />
                  <q-btn flat dense color="positive" icon="check_circle" @click.stop="set" :disable="validate(value) === false || initialValue === value" />
                </template>
              </q-input>
            </template>
          </q-popup-edit>
        </div>
        <div class="q-mt-sm q-mb-sm text-h6" style="font-size: 1.0rem">
          <span class="text-light text-weight-light">Benefícios: </span>
          <br />
          {{rail.details.benefit}}
          <q-popup-edit v-model="rail.details.benefit" :validate="val => val.length > 5">
            <template v-slot="{ initialValue, value, emitValue, validate, set, cancel }">
              <q-input
                autofocus
                dense
                :value="rail.details.benefit"
                hint="Benefícios: "
                :rules="[
                  val => validate(value) || 'More than 5 chars required'
                ]"
                @input="emitValue"
              >
                <template v-slot:after>
                  <q-btn flat dense color="negative" icon="cancel" @click.stop="cancel" />
                  <q-btn flat dense color="positive" icon="check_circle" @click.stop="set" :disable="validate(value) === false || initialValue === value" />
                </template>
              </q-input>
            </template>
          </q-popup-edit>
        </div>
        <q-separator />

        <div class="q-mt-lg">Categoria de trilha:
          <span class="text-bold" v-for="cr in categoryRails" :key="cr.id">
            <span v-if="rail.rail_category_id === cr.id"> {{cr.name}}</span>
          </span>
          <q-popup-edit v-model="rail.abstract" :validate="val => val.length > 5">
            <template v-slot="{ initialValue, value, emitValue, validate, set, cancel }">
              <q-select
                :options="categoryRails"
                label="Selecionar tipo de trilha"
                option-value="id"
                option-label="name"
                emit-value
                map-options
                autofocus
                dense
                :value="rail.rail_category_id"
                hint="Your nickname"
                :rules="[
                  val => validate(value) || 'More than 5 chars required'
                ]"
                @input="emitValue"
              >
                <template v-slot:after>
                  <q-btn flat dense color="negative" icon="cancel" @click.stop="cancel" />
                  <q-btn flat dense color="positive" icon="check_circle" @click.stop="set" :disable="validate(value) === false || initialValue === value" />
                </template>
              </q-select>
            </template>
          </q-popup-edit>
        </div>
        <div class="q-mt-sm q-mb-sm">Talentos selecionados:
          <span class="text-bold" v-for="ct in categoryTalents" :key="ct.id">
            <span v-if="rail.user_category_id === ct.id"> {{ct.name}}</span>
          </span>
        </div>
        <div class="q-mb-lg">Estado atual da trilha:
          <span class="text-bold" v-for="sr in statusRails" :key="sr.id">
            <span v-if="rail.status === sr.id">
              <span v-if="rail.status === 0" class="text-green-6"> {{sr.name}}</span>
              <span v-if="rail.status === 2" class="text-red-2"> {{sr.name}}</span>
            </span>
          </span>
        </div>

        <q-separator />

        <q-timeline color="secondary">
          <q-timeline-entry v-for="hItem in rail.activities" :key="hItem.id" >
            <div v-if="!hItem.details" class="text-h3 text-bold">{{hItem.title}}</div>
            <div v-if="hItem.details" class="text-h6 text-bold">
              <span style="font-size:2.0rem">
                <span v-if="hItem.details.group === 1"><q-icon name="local_library" /> </span>
                <span v-if="hItem.details.group === 2"><q-icon name="ondemand_video" /> </span>
                <span v-if="hItem.details.group === 3"><q-icon name="engineering" /> </span>
                <span v-if="hItem.details.group === 4"><q-icon name="work" /> </span>
                <span v-if="hItem.details.group === 5"><q-icon name="code" /> </span>
                <span v-if="hItem.details.group === 6"><q-icon name="grading" /> </span>
              </span>
              {{hItem.title}}
            </div>
            <div v-if="hItem.details">{{hItem.details.description}}</div>
            <div v-if="hItem.details">
              <q-btn
                v-for="(link, index) in hItem.details.links" :key="index"
                outline rounded color="primary" class="q-dmr-sm"
                type="a" :href="link.url" target="_blank" :label="link.text" />
            </div>
          </q-timeline-entry>
        </q-timeline>

      </div>
    </div>
  </q-page>
</template>

<script>
import { db } from 'src/boot/firebase'
export default {
  name: 'PageRailsItem',
  data: () => {
    return {
      pageTitle: 'Detalhe trilha',
      pageSection: 'Trilhas',
      pageDescription: 'Detalhe trilha',
      pageIcon: 'edit_road',
      rail: {},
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
  async mounted () {
    this.getRail()
  },
  methods: {
    async getRail () {
      try {
        const endpoint = 'rail'
        const response = await db.ref(endpoint)

        response.on('value', (snapshot) => {
          this.rail = snapshot.val()
        })
      } catch (error) {
        console.table(error)
      }
    }
  }
}
</script>
