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
export default {
  name: 'PageRailsItem',
  data: () => {
    return {
      pageTitle: 'Detalhe trilha',
      pageSection: 'Trilhas',
      pageDescription: 'Detalhe trilha',
      pageIcon: 'edit_road',
      rail: {
        name: 'Front-end Vue.js com foco em tests',
        abstract: 'Contratação de desenvolvedor front-end para desenvolver testes automatizados em sistemas/aplicações criadas com Vue.js. O caminho proposto permitirá que você alcance um nível intermediário na criação de testes unitarios com foco na ferramenta JEST. O conhecimento mínimo de Javascript e / ou Typescript é um pré-requisito.',
        rail_category_id: 1,
        user_category_id: 1,
        status: 0,
        details: {
          workload: 'Segunda à Sexta - Manhã ou Tarde (meio período) Home Office',
          benefit: 'Curso técnico de aprendizagem, Assistência médica, Auxílio farmácia, Cesta básica, Seguro de vida, Remuneração: R$ 1.000,00 à R$ 1.200,00'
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
            title: 'Ver todo curso “Vue.js Intermediário”',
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
            title: 'Avançando com testes automatizados',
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
            title: 'Experiência',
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
            title: 'Responder teste rapido',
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
  }
}
</script>
