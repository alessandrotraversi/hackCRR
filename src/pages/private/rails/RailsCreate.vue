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
              title="Coloca um nome para a sua trilha"
              icon="spellcheck"
              :done="step > 1"
            >
              For each ad campaign that you create, you can control how much you're willing to
              spend on clicks and conversions, which networks and geographical locations you want
              your ads to show on, and more.

              <div class="q-mt-md">
                <q-input
                  filled
                  v-model="newItem.name"
                  label="Nome nova trilha *"
                  lazy-rules
                  :rules="[ val => val && val.length > 0 || 'Please type something']"
                />
              </div>

              <q-stepper-navigation>
                <q-btn @click="step = 2" color="primary" label="Continue" v-if="newItem.name" />
              </q-stepper-navigation>
            </q-step>

            <q-step
              :name="2"
              title="Adiciona uma descriçao"
              icon="subject"
              :done="step > 2"
            >
              An ad group contains one or more ads which target a shared set of keywords.

              <div class="q-mt-md">
                <q-input
                  type="textarea"
                  v-model="newItem.abstract"
                  label="Descriçao nova trilha *"
                  lazy-rules
                  :rules="[ val => val && val.length > 0 || 'Please type something']"
                  filled
                  autogrow
                />
              </div>

              <q-stepper-navigation>
                <q-btn @click="step = 3" color="primary" label="Continue" v-if="newItem.abstract" />
                <q-btn flat @click="step = 1" color="primary" label="Voltar" class="q-ml-sm" />
              </q-stepper-navigation>
            </q-step>

            <q-step
              :name="3"
              title="Coloca detalhes mais relevantes"
              icon="spellcheck"
              :done="step > 3"
            >
              For each ad campaign that you create, you can control how much you're willing to
              spend on clicks and conversions, which networks and geographical locations you want
              your ads to show on, and more.

              <div class="q-mt-md">
                <q-input
                  filled
                  v-model="newItem.details.workload"
                  label="Carga Horária"
                  lazy-rules
                  :rules="[ val => val && val.length > 0 || 'Please type something']"
                />
              </div>
              <div class="q-mt-md">
                <q-input
                  filled
                  v-model="newItem.details.benefit"
                  label="Benefícios"
                  lazy-rules
                  :rules="[ val => val && val.length > 0 || 'Please type something']"
                />
              </div>

              <q-stepper-navigation>
                <q-btn @click="step = 4" color="primary" label="Continue" v-if="newItem.abstract" />
                <q-btn flat @click="step = 2" color="primary" label="Voltar" class="q-ml-sm" />
              </q-stepper-navigation>
            </q-step>

            <q-step
              :name="4"
              title="Ativa os filtros"
              icon="tune"
              :done="step > 4"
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
                <q-btn @click="step = 5" color="primary" label="Continue"
                  v-if="newItem.rail_category_id && newItem.user_category_id"
                />
                <q-btn flat @click="step = 3" color="primary" label="Voltar" class="q-ml-sm" />
              </q-stepper-navigation>
            </q-step>

            <q-step
              :name="5"
              title="Acionar IA"
              icon="list"
              :done="step > 5"
            >
              Try out different ad text to see what brings in the most customers, and learn how to
              enhance your ads using features like ad extensions. If you run into any problems with
              your ads, find out how to tell if they're running and how to resolve approval issues.

              <q-linear-progress dark query color="cyan" class="q-mt-sm" v-if="showTimer" />

              <q-stepper-navigation>
                <q-btn color="primary" label="Rodar IA" @click="runIA()" />
                <q-btn flat @click="step = 4" color="primary" label="Voltar" class="q-ml-sm" />
              </q-stepper-navigation>
            </q-step>

            <q-step
              :name="6"
              title="Define cada etapa"
              icon="list"
            >
              Try out different ad text to see what brings in the most customers, and learn how to
              enhance your ads using features like ad extensions. If you run into any problems with
              your ads, find out how to tell if they're running and how to resolve approval issues.

              <q-stepper-navigation>
                <q-btn color="primary" label="Salvar trilha" type="submit" />
                <q-btn flat @click="step = 5" color="primary" label="Voltar" class="q-ml-sm" />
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
        <div class="q-mt-sm q-mb-sm text-h6" style="font-size: 1.0rem">
          <span class="text-light text-weight-light">Carga Horária: </span>
          <br />
          {{newItem.details.workload}}
          <q-popup-edit v-model="newItem.details.workload" :validate="val => val.length > 5">
            <template v-slot="{ initialValue, value, emitValue, validate, set, cancel }">
              <q-input
                autofocus
                dense
                :value="newItem.details.workload"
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
          {{newItem.details.benefit}}
          <q-popup-edit v-model="newItem.details.benefit" :validate="val => val.length > 5">
            <template v-slot="{ initialValue, value, emitValue, validate, set, cancel }">
              <q-input
                autofocus
                dense
                :value="newItem.details.benefit"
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

        <q-circular-progress
          v-if="showTimer"
          indeterminate
          size="50px"
          color="lime"
          class="q-ma-md"
        />

        <q-timeline color="secondary" v-if="showTimeline">
          <q-timeline-entry v-for="hItem in newItem.activities" :key="hItem.id" >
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
export default {
  name: 'PageRailsCreate',
  data: () => {
    return {
      pageTitle: 'Criar nova trilha',
      pageSection: 'Trilhas',
      pageDescription: 'Criar nova',
      pageIcon: 'edit_road',
      showTimeline: false,
      showTimer: false,
      step: 1,
      newItem: {
        name: null,
        abstract: null,
        rail_category_id: null,
        user_category_id: null,
        status: 2,
        details: {
          workload: null,
          benefit: null
        },
        activities: [
          {
            id: 1,
            item: false,
            title: 'Primeiros passos',
            details: null
          },
          {
            id: 2,
            item: true,
            title: 'Conhecer a documentação do Vue.js',
            details: {
              description: '... a fim de conhecer o potencial da estrutura utilizada por nossa empresa.',
              group: 1, // reading
              links: [
                {
                  text: 'Ir para documentação oficial',
                  url: '#'
                }
              ]
            }
          },
          {
            id: 3,
            item: true,
            title: 'Conhecer a documentação do Jest',
            details: {
              description: 'Para que você não tenha limites na criação de seus testes.',
              group: 1, // reading
              links: [
                {
                  text: 'Ir para documentação oficial',
                  url: '#'
                }
              ]
            }
          },
          {
            id: 4,
            item: false,
            title: 'Cursos basicos',
            details: null
          },
          {
            id: 5,
            item: true,
            title: 'Ver todo curso: “Vue.js basic”',
            details: {
              description: 'Antes de mergulhar no mundo dos testes, é essencial conhecer a ferramenta principal que você está usando. Com este curso, você desenvolverá os fundamentos para entender a anatomia de qualquer projeto em Vue.js.',
              group: 2, // watching
              links: [
                {
                  text: 'Acessar a pagina do curso',
                  url: '#'
                }
              ]
            }
          },
          {
            id: 6,
            item: true,
            title: 'Ver todo curso “Vue.js intermediario”',
            details: {
              description: 'Agora que você já conhece o básico, tem tudo para descobrir todos os recursos mais usados ​​por quem programa com Vue.js. Ao final do curso, você chegará a um tal entendimento e de conhecimento, que poderà lidar com qualquer projeto em poucos minutos',
              group: 2, // watching
              links: [
                {
                  text: 'Acessar a pagina do curso',
                  url: '#'
                }
              ]
            }
          },
          {
            id: 7,
            item: false,
            title: 'Avançando com tests automatizados',
            details: null
          },
          {
            id: 8,
            item: true,
            title: 'Ler artigo: “Como e o que testar”',
            details: {
              description: 'Lembre-se, quando você estiver procurando por um tema específico e precisar de mais informações ou tutoriais, ou se simplesmente quiser se manter atualizado, a plataforma Medium é um recurso fundamental. Em particular, neste caso, recomendamos que você leia esses artigos interessantes.',
              group: 1, // reading
              links: [
                {
                  text: 'Ler o artigo',
                  url: '#'
                }
              ]
            }
          },
          {
            id: 9,
            item: true,
            title: 'Entender a estrutura de um projeto baseado em testes automatizados',
            details: {
              description: 'Colaborar sempre traz vantagens e, no contexto da programação, uma delas é a possibilidade de evoluir uma ideia ou um produto. Github, Bitbucket e Gitlab são plataformas fundamentais para aprimorar suas habilidades técnicas. Use-os como fonte de inspiração!',
              group: 3, // reverse engineering
              links: [
                {
                  text: 'Ver repositorio',
                  url: '#'
                }
              ]
            }
          },
          {
            id: 10,
            item: true,
            title: 'Ver a serie de video “Vue3 with Jest” no canal da Rockeseat',
            details: {
              description: 'Às vezes, alguns canais sociais podem ser uma alternativa útil, tanto para ter uma visão geral quanto para encontrar mais detalhes. Entre eles, sugerimos:',
              group: 2, // watching
              links: [
                {
                  text: 'Acessar serie do canal',
                  url: '#'
                }
              ]
            }
          },
          {
            id: 11,
            item: false,
            title: 'Experiencia',
            details: null
          },
          {
            id: 12,
            item: true,
            title: '1 jobs da plataforma que envolve javascript/typescript',
            details: {
              description: 'Chegando ao final deste caminho, pedimos que inicie ou que já tenha criado um pequeno JOBS, que inclui o uso de Javascript (ES5 ou ES6) ou Typescript.',
              group: 4 // Jobs
            }
          },
          {
            id: 13,
            item: false,
            title: 'Entrega',
            details: null
          },
          {
            id: 14,
            item: true,
            title: 'Desenvolver projeto para avaliação',
            details: {
              description: 'Colocana pratica o que você aprendeu até agora com este breve exercício: crie testes automátizados para uma calculadora feita em javascript através do vue.js.',
              group: 5, // Work
              links: [
                {
                  text: 'Baixar calculadora',
                  url: '#'
                },
                {
                  text: 'Solução exercício',
                  url: '#'
                },
                {
                  text: 'Upload projeto',
                  url: '#'
                }
              ]
            }
          },
          {
            id: 15,
            item: true,
            title: 'Responder test rapido',
            details: {
              description: 'Nesta última etapa, oferecemos um pequeno teste teórico para verificar o que você transmitiu. E importante que você tenha concluído com êxito todos os outros pontos antes de prosseguir. Você está pronto?',
              group: 6, // Test
              links: [
                {
                  text: 'Iniciar test',
                  url: '#'
                },
                {
                  text: 'Acompanhar resultado',
                  url: '#'
                }
              ]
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
      this.newItem.details = {
        workload: null,
        benefit: null
      }
      this.newItem.activities = []
    },
    saveNewItem () {
      this.resetNewObj()
      this.$router.push({ name: 'rails.list' })
    },
    async runIA () {
      this.showTimer = true

      await this.delay(3000)
      this.simulateIA()
    },
    simulateIA () {
      this.step = 6
      this.showTimeline = true
      this.showTimer = false
    },
    delay (ms) {
      return new Promise(
        resolve => setTimeout(resolve, ms)
      )
    }
  }
}
</script>
