<template lang="pug">
.curso-main-container.introduccion
  BannerInterno
  .container.tarjeta.tarjeta--blanca.p-4.p-md-5.mb-5
    .titulo-principal.color-acento-contenido
      .titulo-principal__numero
        span
          i.fas.fa-info
      h1 Introducción
    
    .row.justify-content-center.align-items-center.mb-5(data-aos="fade-right")
      .col-lg-5.d-none.d-lg-block
        img(src='@/assets/curso/intro/1.png')
      .col-lg-7
        .row.justify-content-center.mb-4
          .col-lg-2
            img.img-t.d-none.d-lg-block(src='@/assets/curso/intro/2.svg')
          .col-lg-10.ps-lg-0
            p.mb-0 El ensamble constituye una de las etapas centrales del proceso de confección industrial porque transforma las piezas previamente cortadas en una prenda estructurada de acuerdo con las especificaciones definidas para el producto. Para realizar esta transformación de manera controlada no basta con ejecutar operaciones de costura; es necesario interpretar previamente la ficha técnica, reconocer las características de los materiales, seleccionar la maquinaria adecuada, organizar la secuencia de operaciones y verificar que cada unión cumpla con los parámetros establecidos.
        p.mb-0 Las condiciones de ensamble varían de acuerdo con el tipo de material y con la construcción de la prenda. El tejido plano presenta una estructura relativamente estable en las direcciones de urdimbre y trama, mientras que el tejido de punto posee mayor capacidad de elongación y recuperación. Estas diferencias influyen en la elección de puntadas, agujas, hilos, sistemas de alimentación, aditamentos y métodos de manipulación, por lo que la misma operación no debe aplicarse de manera idéntica a todos los materiales.

    p.mb-5(data-aos="fade-left") La secuencia de operaciones relaciona cada pieza con los componentes que debe recibir y con el estado que entrega a la operación siguiente. Su organización afecta la estabilidad de las costuras y la detección de irregularidades antes de que se repitan en el lote. La articulación entre documentación, materiales, maquinaria y métodos permite ejecutar y verificar prendas de tejido plano y de punto, considerando las condiciones técnicas y ergonómicas del puesto.

    .row.justify-content-center.align-items-center(data-aos="fade-right")           
      .col-lg-12
        figure
          .video
            iframe(width="560" height="315" src="https://www.youtube.com/embed/vdPrCjWJSHo?si=X4NxENRo3LLXAua_" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen)

</template>

<script>
export default {
  name: 'Introduccion',
  data: () => ({
    // variables de vue
  }),
}
</script>

<style lang="sass"></style>
