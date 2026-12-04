<template lang="pug">
.curso-main-container.pb-3
  BannerInterno(icono="fas fa-sitemap" titulo="Síntesis")
  .container.tarjeta.tarjeta--blanca.p-4.p-md-5
    p.mb-5(data-aos="fade-right") A continuación, se presenta un esquema jerárquico sobre ensamble industrial de prendas de tejido plano y de punto. Organiza los contenidos en cinco apartados relacionados con requerimientos técnicos, confección en tejido plano, confección en tejido de punto y control técnico del ensamble. Incluye terminología, documentación técnica, materiales, insumos, maquinaria, preparación y terminación de prendas, modalidades de organización, operaciones y control de puntadas, configuración de líneas y módulos, secuencias de armado y mano de obra. También aborda irregularidades, defectos, parámetros de calidad, verificación de fichas técnicas, alistamiento y condiciones ergonómicas del módulo de producción.
    

    .row.justify-content-center(data-aos="fade-left")
      .col-lg-12.mb-5
        figure
          img(src="@/assets/curso/sintesis.svg", alt="Esquema jerárquico sobre ensamble industrial de prendas de tejido plano y de punto. Organiza los contenidos en requerimientos técnicos, confección en tejido plano y de punto, y control técnico del ensamble. Incluye materiales, maquinaria, operaciones de ensamble, puntadas, organización de líneas y módulos, defectos, parámetros de calidad, alistamiento técnico y condiciones ergonómicas.")
      .col-auto
        a.anexo.mb-0(:href="obtenerLink('/downloads/Sintesis.pdf')" target="_blank")
          .anexo__icono
            img(src="@/assets/bullets/icono-pdf.svg")
          .anexo__texto
            p Anexo. Síntesis

</template>

<script>
export default {
  name: 'Sintesis',
  data: () => ({
    // variables de vue
  }),
  mounted() {
    this.$nextTick(() => {
      this.$aosRefresh()
    })
  },
  updated() {
    this.$aosRefresh()
  },
}
</script>

<style lang="sass"></style>
