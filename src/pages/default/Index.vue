<template>
  <q-page class="page">
    <div class="page__row first">
      <div class="page__col left">
        <img class="page__logo q-mb-lg q-mt-lg" src="https://firebasestorage.googleapis.com/v0/b/hackccr-a3185.appspot.com/o/logo-difereai%2Flogo-diferese-branco.png?alt=media&token=09513822-7955-425a-8afd-349b1dc1910f" alt="logo difereAI" />
        <h1 class="q-mb-lg text-yellow-5 text-h2 text-bold">
          Desenvolvimento e Inclusão na sua Empresa
        </h1>
        <h2 class="q-mb-lg text-white text-h6 text-weight-light">
          Colaboramos para o crescimento do seu negócio enquanto você ajuda com o crescimento do Brasil
        </h2>
        <div class="flex row">
          <q-btn color="yellow-5" :to="{name: 'signin'}" class="q-mr-lg col-4 text-grey-9">INSCREVA-SE</q-btn>
          <q-btn outline color="yellow-5" :to="{name: 'login'}" class="col-4">LOGIN</q-btn>
        </div>
      </div>
      <div class="page__col right"></div>
      <div class="clear"></div>
    </div>

    <div class="page__row second flex row justify-between items-center">
      <div class="page__col left">
        <h2 class="page__title text-h4 text-bold q-mb-sm">Sobre</h2>
        <p class="page__paragraph bigger q-mb-lg">Difere Aí é uma iniciativa que busca reduzir a evasão escolar e colaborar com integração entre empresas de tecnologia que aderem a programas de inclusão a jovens pretos e pardos de baixa renda que necessitam trabalhar enquanto estudam.<br /><br />Se sua empresa quer gerar oportunidades e desenvolver talentos, somos a iniciativa ideal.</p>
        <div class="flex row justify-between q-gutter-lg">
          <div class="col-5">
            <q-icon class="page__icon" name="store" />
            <h3 class="page__title text-h6 text-bold q-mb-sm">Cadastre sua empresa</h3>
            <p class="page__paragraph smaller">Ao cadastrar sua empresa você pode colaborar com um programa de desenvolvimento social e capacitar profissionais</p>
          </div>
          <div class="col-5">
            <q-icon class="page__icon" name="work" />
            <h3 class="page__title text-h6 text-bold q-mb-sm">Crie oportunidades</h3>
            <p class="page__paragraph smaller">Ao criar oportunidades sua empresa colabora com o futuro da tecnologia no Brasil e tem a chance de expandir seu negócio.</p>
          </div>
        </div>
      </div>
      <img src="https://firebasestorage.googleapis.com/v0/b/hackccr-a3185.appspot.com/o/home%2FFrame%201.jpg?alt=media&token=57377359-cde1-4869-a902-a6df8e63a561" class="page__col right" alt="vector" />
      <div class="clear"></div>
    </div>
    <div class="page__row third flex row justify-between items-center">
      <img src="https://firebasestorage.googleapis.com/v0/b/hackccr-a3185.appspot.com/o/home%2Fundraw_mention_6k5d.jpg?alt=media&token=abc7eddb-9c45-42ce-8a59-3ded46497ffd" class="page__col left" alt="vector" />
      <div class="page__col right">
        <h2 class="page__title text-h4 text-bold q-mb-sm">Consulte-nos</h2>
        <p class="page__paragraph bigger q-mb-lg">
          Para conhecer mais sobre os diferenciais da nossa plataforma entre em contato com um de nossos consultores.<br /><br />Participe de um Brasil mais inclusivo.
        </p>
        <q-btn color="indigo-10" to="mailto:atentimento@difereai.com.br" class="col-4 text-white">Enviar E-mail</q-btn>
      </div>
      <div class="clear"></div>
    </div>
    <div class="row flex justify-center" style="margin: 100px 0">
      <div class="col-12 col-md-6 text-center">
        <h2 class="page__title text-h2 text-bold">Baixo o App agora!</h2>
        <img src="https://firebasestorage.googleapis.com/v0/b/hackccr-a3185.appspot.com/o/home%2Fqr.jpg?alt=media&token=523a4a68-9c1c-4b06-a44f-15dcbc37e636" alt="qr-code dowload app" style="max-width: 100px" />
      </div>
    </div>
  </q-page>
</template>

<script>
export default {
  name: 'PageIndex'
}
</script>

<style lang="scss" scoped>
%main-box{
  $w: 1064px;
  left: 50%;

  width: $w;

  margin-left: $w / -2;
}
.page{
  .page__row{
    margin-bottom: 100px;

    > img{width: 100%;}

    &.first{
      background-color: #5F5775;

      .page__col.left{
        position: absolute;
        z-index: 9;
        @extend %main-box;

        > * {
          width: 540px;
        }

        .page__logo{
          margin-top: 100px;
          width: 230px;
        }
      }

      .page__col.right{
        float: right;
        height: 110vh;
        width: 540px;
        background: url('https://firebasestorage.googleapis.com/v0/b/hackccr-a3185.appspot.com/o/bgs%2FWhatsApp%20Image%202021-01-17%20at%2016.49%201.jpg?alt=media&token=3ab93841-c052-476c-8815-4983b9fddc21') center center;
        background-size: cover;
      }
    }

    &.second, &.third{
      position: relative;
      @extend %main-box;

      .page__col.left{
        width: 540px;
      }
      .page__col.right{
        width: 520px;
      }

      .page__title{
        color: #091133;

        &.smaller{font-size: 1rem;}
      }

      .page__paragraph{
        &.bigger{
          font-size: 1.1rem;
          color: #6F7CB2;
        }

        &.smaller{
          font-size: 0.8rem;
          color: #5D6970;
        }
      }
    }

    &.second{
      .page__icon{
        font-size: 3rem;
        color: #091133;
      }

      .right{
        $w: 500px; $r:540/525;
        max-width: 500px;
        max-height: $w/$r;

        margin-top: -50px;
      }
    }
    &.third{
      .left{
        $w: 400px; $r:540/525;
        max-width: 500px;
        max-height: $w/$r;
      }
    }
  }
}

.clear{
  clear: both;
}
</style>
