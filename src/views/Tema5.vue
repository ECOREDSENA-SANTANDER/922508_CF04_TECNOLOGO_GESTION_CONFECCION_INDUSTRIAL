<template lang="pug">
.curso-main-container.pb-3
  BannerInterno
  .container.tarjeta.tarjeta--blanca.p-4.p-md-5.mb-5
    .titulo-principal.color-acento-contenido
      .titulo-principal__numero
        span 5
      h1 Organización del puesto

    .row.justify-content-center.align-items-center(data-aos="fade-right").mb-0
      .col-lg-12
        .bloque-texto-g.color-terciario.p-3.p-lg-5.p-md-4
          .bloque-texto-g__img(
            :style="{'background-image': `url(${require_src('@/assets/curso/tema4/8.png')})`}"
          )
          .bloque-texto-g__texto.p-lg-5.p-4
            p.mb-0 La organización del puesto comprende las condiciones materiales, técnicas y físicas que permiten a cada operario ejecutar las operaciones asignadas de forma continua, segura y conforme a la especificación. En un módulo de confección, estas condiciones no se resuelven puesto por puesto de manera aislada. Los operarios rotan entre máquinas y la prenda pasa de mano en mano, de modo que una carencia en un puesto detiene el flujo de toda la célula. Por esa razón, el alistamiento técnico y las condiciones ergonómicas se planifican para el conjunto del módulo y se verifican antes de iniciar cada referencia.


    separador 
    #t_5_1.titulo-segundo.mb-5
      h2 5.1 Alistamiento técnico

    .row.justify-content-center.align-items-end.mb-5
      .col-lg-5.mb-lg-0.mb-4
        img.img-t.mb-4.d-none.d-lg-block(src='@/assets/curso/tema5/1.svg')
        p.mb-0 El alistamiento técnico del módulo es el conjunto de actividades que dejan la célula en condición de producir una referencia determinada desde la primera unidad. Supera la preparación individual de cada máquina e incluye la disponibilidad de la documentación técnica, el aprovisionamiento de máquinas, aditamentos, herramientas e insumos, la recepción de las piezas cortadas y la comprobación de los dispositivos de seguridad. Concluye con la elaboración y aprobación de una primera prenda.
      .col-lg-3.d-none.d-lg-block
        img(src='@/assets/curso/tema5/2.svg')
      .col-lg-4
        .bg1.p-4
          p.mb-0.mt-lg-1.mb-lg-1 La importancia de esta preparación se explica por la naturaleza del trabajo de costura. Jana (2015) informa que el operario dedica cerca de una cuarta parte de su tiempo a coser y el resto a manipular, alinear y doblar un material flexible. Un puesto sin el aditamento correcto, con herramientas fuera de alcance o con piezas que llegan incompletas aumenta precisamente esa fracción de manipulación. Así reduce la regularidad de la costura y prolonga el tiempo de cada operación.

    .tit-doble--azul.mb-5(data-aos="fade-left")
      img.tit-doble__ico(:src="require_src('@/assets/curso/tema1/maquina.svg')")
      h3.mb-0 Componentes del alistamiento

    p.mb-4 La Tabla 20 agrupa las actividades de alistamiento técnico del módulo en seis componentes. Para cada uno indica el criterio de verificación que confirma que la célula está lista.

    .row.justify-content-center.align-items-center.mb-5
      .col-lg-12
        .titulo-sexto.mb-4
          h5 Tabla 20.
          | Componentes del alistamiento técnico del módulo de confección
        .tabla-a.tab20.mb-0
          table
            thead
              tr
                th Componente
                th Actividades
                th Criterio de verificación
            tbody
              tr
                td Documentación técnica
                td Disponer en el módulo la ficha técnica vigente, la secuencia de armado y la muestra aprobada de la referencia.
                td La versión de la ficha coincide con la de la orden de producción y la muestra corresponde a esa versión.
              tr
                td Maquinaria
                td Ubicar las máquinas requeridas por la secuencia, con aguja, hilo, aditamento y longitud de puntada ajustados a cada operación.
                td Cada máquina cose una muestra conforme con la especificación de su operación.
              tr
                td Aditamentos y herramientas
                td Proveer dobladilladores, ribeteadores, guías y prensatelas especiales, junto con tijeras, despitadores, cinta métrica y plantillas de marcado.
                td Los aditamentos corresponden al ancho terminado especificado y las herramientas están disponibles en cada puesto que las requiere.
              tr
                td Insumos
                td Abastecer hilos por color y referencia, entretelas, elásticos, etiquetas y cierres en las cantidades del lote.
                td Las referencias y los colores coinciden con la ficha técnica y con la orden de producción.
              tr
                td Piezas cortadas
                td Recibir los paquetes de corte con su identificación de talla, color y lote.
                td Los paquetes están completos y sus piezas son coherentes en talla, color y tono.
              tr
                td Seguridad de las máquinas
                td Comprobar que las protecciones y dispositivos de seguridad de cada máquina estén instalados y en funcionamiento.
                td Ninguna máquina opera sin sus protecciones o con dispositivos desactivados.
        
    .row.g-0.align-items-stretch.mb-5
      .col-auto.foto-pc(data-aos="fade-right")
        img.img-t.d-block(src='@/assets/curso/tema5/3.png')
      .col(data-aos="fade-left")
        .bg2.h-100.d-flex.flex-column.justify-content-center.p-4
          .tit-doble--azul.mb-4.mx-lg-2
            img.tit-doble__ico(:src="require_src('@/assets/curso/tema1/maquinaa.svg')")
            h3.mb-0 Documentación disponible en el módulo
          p.mb-0.mx-lg-2 La ficha técnica, la secuencia de armado y la muestra aprobada deben estar disponibles en el módulo y no solo en la oficina de ingeniería o de producción. Cuando el operario rota entre puestos, necesita confirmar en el momento las exigencias de la operación que asume. Senanayake (2015) describe el paquete técnico como el medio que comunica el diseño a la producción. Esa comunicación se interrumpe si el documento no llega al lugar donde se ejecuta la operación o si llega en una versión desactualizada.

    .tit-doble--azul.mb-5(data-aos="fade-left")
      img.tit-doble__ico(:src="require_src('@/assets/curso/tema1/maquina.svg')")
      h3.mb-0 Aprovisionamiento de máquinas, aditamentos y herramientas

    .row.justify-content-center.align-items-center.mb-5(data-aos="fade-right")
      .col-lg-7
        p.mb-4 El aprovisionamiento parte de la secuencia de armado. Cada operación de la secuencia indica una máquina, una puntada y, en muchos casos, un aditamento. A partir de esa información se determina qué máquinas deben estar en la célula y con qué preparación. Además de los elementos montados, conviene que el módulo disponga de agujas de repuesto del sistema, el grosor y la punta especificados. Groz-Beckert (2015) recomienda sustituir la aguja cuando su punta muestra daño, y una aguja de reemplazo inadecuada puede introducir defectos en el material.
        .bg1.p-4
          p.mb-0.mt-lg-2.mb-lg-1 Las herramientas manuales y las plantillas de marcado se distribuyen según las operaciones que las requieren. La cinta métrica y la muestra de referencia permanecen en el punto de verificación de la célula. Las tijeras y los despitadores, en cambio, se ubican en los puestos donde se cortan y limpian hilos.
      .col-lg-5.d-none.d-lg-block
        img(src='@/assets/curso/tema5/4.png')

    .tit-doble--azul.mb-5(data-aos="fade-left")
      img.tit-doble__ico(:src="require_src('@/assets/curso/tema1/maquina.svg')")
      h3.mb-0 Recepción de piezas e insumos

    .row.align-items-center.mb-5
      .col-lg-1.d-none.d-lg-block
        img.img-t(src='@/assets/curso/tema5/5.svg')
      .col-lg-11
        p.mb-0 Las piezas cortadas se reciben en paquetes identificados por talla, color y lote. Antes de iniciar el ensamble se comprueba que cada paquete esté completo y que sus piezas sean coherentes entre sí. En tejidos de punto teñidos, las diferencias de tono entre piezas de un mismo paquete pueden quedar en evidencia solo cuando la prenda está armada. Los insumos se verifican frente a la ficha técnica y la orden de producción, con especial atención a los colores de hilo de las costuras visibles y a las etiquetas de talla.

    .row.justify-content-center.align-items-center.mb-5(data-aos="fade-right")
      .col-lg-3.d-none.d-lg-block
        img(src='@/assets/curso/tema5/6.png')
      .col-lg-9
        .tit-doble--azul.mb-4(data-aos="fade-left")
          img.tit-doble__ico(:src="require_src('@/assets/curso/tema1/maquina.svg')")
          h3.mb-0 Comprobación de seguridad
        p.mb-4 El aprovisionamiento parte de la secuencia de armado. Cada operación de la secuencia indica una máquina, una puntada y, en muchos casos, un aditamento. A partir de esa información se determina qué máquinas deben estar en la célula y con qué preparación. Además de los elementos montados, conviene que el módulo disponga de agujas de repuesto del sistema, el grosor y la punta especificados. Groz-Beckert (2015) recomienda sustituir la aguja cuando su punta muestra daño, y una aguja de reemplazo inadecuada puede introducir defectos en el material.
        .cajon.color-acento-contenido.p-4.mb-0
          p.mb-0.mt-lg-3.mb-lg-2.mx-lg-2 #[b Advertencia:] los ajustes de aguja, aditamentos o enhebrado se realizan con la máquina detenida y desenergizada. La rotación entre puestos propia del módulo aumenta la probabilidad de que un operario encuentre una máquina en condición distinta a la que dejó otro compañero. Por ello, la comprobación de protecciones se repite al inicio de cada turno y después de cada intervención técnica.

    .tit-doble--azul.mb-5(data-aos="fade-left")
      img.tit-doble__ico(:src="require_src('@/assets/curso/tema1/maquina.svg')")
      h3.mb-0 Primera prenda y liberación del módulo
    
    p.mb-4 El alistamiento técnico concluye con la elaboración de una primera prenda completa siguiendo la secuencia de armado. Esa prenda se verifica frente a la ficha técnica y la muestra aprobada. Si cumple, el módulo queda liberado para producir el lote. Si presenta diferencias, se corrige el puesto que las origina y se repite la comprobación.

    .row.justify-content-center.align-items-center.mb-5(data-aos="fade-right")
      .col-lg-7
        p.mb-4 La primera prenda es un recurso de control porque revela fallas que la prueba individual de cada máquina no detecta. Entre ellas están las incompatibilidades entre operaciones consecutivas, los márgenes que se acumulan a lo largo de la secuencia y los aditamentos que, aunque correctos por separado, producen un resultado inadecuado al combinarse con la costura siguiente.
        .bg3.p-4.mb-0
          p.mb-0.mt-lg-2.mb-lg-1 #[b Error frecuente:] iniciar la producción de una nueva referencia con el módulo alistado para la anterior y corregir sobre la marcha. Las primeras unidades se elaboran con hilos, aditamentos o longitudes de puntada que no corresponden. Cuando se detecta el error, varias prendas ya han avanzado en la secuencia y requieren reproceso.
      .col-lg-5.d-none.d-lg-block
        img(src='@/assets/curso/tema5/7.png')

    .row.g-0.align-items-stretch.mb-0
      .col-auto.foto-pc(data-aos="fade-right")
        img.img-t.d-block(src='@/assets/curso/tema5/8.png')
      .col(data-aos="fade-left")
        .bg222.h-100.d-flex.flex-column.justify-content-center.p-4
          .tit-doble--azul.mb-4.mx-lg-2
            img.tit-doble__ico(:src="require_src('@/assets/curso/tema1/maquinaa.svg')")
            h3.mb-0 Cambio de referencia
          p.mb-0.mx-lg-2 Cuando el módulo pasa de una referencia a otra, el alistamiento se repite sobre los elementos que cambian. Una comparación ordenada entre la ficha técnica saliente y la entrante identifica qué máquinas, aditamentos, hilos e insumos deben sustituirse y cuáles se mantienen. Esta comparación evita dos errores opuestos. El primero es desmontar elementos que siguen siendo válidos para la nueva referencia, con la consiguiente pérdida de tiempo. El segundo es conservar elementos de la referencia anterior que ya no corresponden.


    separador 
    #t_5_2.titulo-segundo.mb-5
      h2 5.2 Condiciones ergonómicas del módulo

    .row.justify-content-center.align-items-center.mb-5(data-aos="fade-right")
      .col-lg-7
        p.mb-4 El trabajo en máquina de coser combina una postura sostenida, alta exigencia visual sobre la línea de costura y movimientos repetitivos de manos y brazos para guiar el material. Wang et al. (2007) estudiaron a 520 operarios de máquinas de coser de 13 talleres de confección en Los Ángeles. Cerca del 24 % refirió dolor moderado o severo en cuello y hombros, y alrededor del 16 % en la parte distal de las extremidades superiores. Los mismos autores asociaron una mayor prevalencia de estos trastornos con factores de organización del trabajo, como una relación alta entre tiempo de trabajo y descanso, el uso de una sola máquina, la alta exigencia del cargo y la baja satisfacción laboral, y con factores físicos, como el esfuerzo elevado y las cargas isométricas sostenidas.
        .bg5.p-4.mb-0
          p.mb-0.mt-lg-2.mb-lg-1 Estos resultados corresponden a una población y a un contexto específicos y no deben trasladarse como cifras de referencia a otras plantas. Muestran, sin embargo, que las condiciones del puesto y la organización del trabajo influyen tanto como la destreza individual en la salud de quienes cosen.
      .col-lg-5.d-none.d-lg-block
        img(src='@/assets/curso/tema5/9.png')

    .row.justify-content-center.align-items-end.mb-5
      .col-lg-3.d-none.d-lg-block
        img(src='@/assets/curso/tema5/10.png')
      .col-lg-9
        p.mb-4 Delleman y Dul (2002) evaluaron a operarios profesionales en un puesto tradicional de máquina de coser bajo distintas combinaciones de altura de mesa, inclinación del tablero y posición del pedal. Con base en la postura de trabajo y en las percepciones de los participantes, formularon tres recomendaciones para reducir la carga musculoesquelética. La primera es ubicar el tablero entre 5 y 15 cm por encima de la altura del codo en posición sentada. La segunda es inclinarlo, con un ángulo indicado de alrededor de 10°. La tercera es situar el pedal tan adentro bajo la mesa como resulte cómodo, con su eje por detrás de la aguja.
        .row.g-0.align-items-stretch.mb-0
          .col-lg-auto.foto-pc(data-aos="fade-right")
            img.img-t(src='@/assets/curso/tema5/11.svg')
          .col(data-aos="fade-left")
            .bg4.h-100.d-flex.flex-column.justify-content-center.p-4
              p.mb-4 La recomendación sobre la altura del tablero puede expresarse así:
              h4.mb-4 Hm = Hc + Δ, con 5 cm ≤ Δ ≤ 15 cm
              p.mb-0 En la expresión, #[b Hm] es la altura del tablero de la mesa medida desde el piso, #[b Hc] es la altura del codo del operario sentado medida desde el piso con la silla ya ajustada, y #[b Δ] es la diferencia recomendada por Delleman y Dul (2002). Todas las magnitudes se expresan en centímetros. La expresión solo se aplica después de ajustar la silla, porque la altura del codo depende de la altura del asiento.

    p.mb-5 #[b Ejemplo:] si la altura del codo de un operario sentado es de 66 cm, el tablero debería ubicarse entre 66 + 5 = 71 cm y 66 + 15 = 81 cm. Dentro de ese intervalo, la altura definitiva se elige según la operación. Una operación que exige observar de cerca la línea de costura puede favorecer valores altos del intervalo, porque acercan el trabajo a los ojos y reducen la flexión del cuello.

    .row.align-items-center.mb-5
      .col-lg-1.d-none.d-lg-block
        img.img-t(src='@/assets/curso/tema5/12.svg')
      .col-lg-11
        p.mb-0 La expresión tiene límites que conviene reconocer. Se deriva de un estudio realizado en un puesto tradicional y no constituye un valor normativo. Tampoco resuelve por sí sola el problema en un módulo donde varios operarios de distinta estatura comparten la misma máquina. En ese caso, una mesa de altura fija solo será adecuada para una parte del grupo. Por esa razón, las mesas y sillas regulables, y el hábito de ajustarlas al rotar de puesto, son condiciones básicas del módulo.

    .row.justify-content-center.align-items-center.mb-5
      .col-lg-12
        .titulo-sexto.mb-3
          h5 Figura 3.
          | Postura correcta en la máquina  de coser
        img(src='@/assets/curso/tema5/13.svg', alt='Esquema de persona sentada frente a una mesa de trabajo con antebrazos apoyados sobre la superficie, espalda recta y ángulos aproximados de noventa a ciento diez grados en rodillas y asiento.')
        figcaption #[b Fuente:] https://www.osha.gov/etools/sewing-sp/station-design

    .tit-doble--azul.mb-5(data-aos="fade-left")
      img.tit-doble__ico(:src="require_src('@/assets/curso/tema1/maquina.svg')")
      h3.mb-0 Factores ergonómicos del puesto en el módulo

    p.mb-4 La Tabla 21 reúne los factores ergonómicos que intervienen en el puesto de costura dentro del módulo, la condición de riesgo asociada a cada uno y el criterio de control correspondiente.

    .row.justify-content-center.align-items-center.mb-5
      .col-lg-12
        .titulo-sexto.mb-4
          h5 Tabla 21.
          | Factores ergonómicos del puesto de costura en el módulo
        .tabla-a.tab21.mb-0
          table
            thead
              tr
                th Factor
                th Condición de riesgo
                th Criterio de control
            tbody
              tr
                td Altura e inclinación del tablero
                td Flexión sostenida del cuello y del tronco para observar la línea de costura.
                td Tablero regulable en altura e inclinación, ajustado al operario que ocupa el puesto.
              tr
                td Silla
                td Apoyo insuficiente de la espalda o altura que obliga a elevar los hombros.
                td Silla regulable en altura con respaldo, ajustada antes de ajustar la mesa.
              tr
                td Pedal
                td Postura forzada de la pierna o del tronco por un pedal mal ubicado.
                td Pedal ubicado bajo la mesa con su eje por detrás de la aguja, sin forzar la postura.
              tr
                td Iluminación
                td Esfuerzo visual y acercamiento del rostro a la aguja.
                td Iluminación del área y del punto de costura acorde con la exigencia visual de la tarea.
              tr
                td Repetición y esfuerzo
                td Movimientos repetitivos de manos y brazos y cargas isométricas sostenidas al guiar el material.
                td Uso de aditamentos que reduzcan la manipulación y rotación entre operaciones con exigencias distintas.
              tr
                td Organización del trabajo
                td Periodos prolongados en una sola máquina y alta exigencia sin variación de tareas.
                td Rotación entre puestos y distribución de tiempos de trabajo y descanso.

    .tit-doble--azul.mb-5(data-aos="fade-left")
      img.tit-doble__ico(:src="require_src('@/assets/curso/tema1/maquina.svg')")
      h3.mb-0 Iluminación

    .row.justify-content-center.align-items-center.mb-5(data-aos="fade-right")
      .col-lg-7
        p.mb-4 La exigencia visual de la costura es alta: el operario sigue de cerca la línea de puntada, la coincidencia de bordes y la posición de la aguja respecto de la guía. ISO/CIE 8995-1 establece los requisitos de iluminación para lugares de trabajo interiores en términos de cantidad y calidad de la luz necesarias para el confort visual, el desempeño y la seguridad (ISO/CIE, 2025). En el módulo de confección, la iluminación general del área suele complementarse con iluminación localizada sobre el punto de costura. Esta combinación evita sombras proyectadas por el cabezal de la máquina o por las manos del operario.
        .bg5.p-4.mb-0
          p.mb-0 #[b Límite de interpretación:] los niveles de iluminación aplicables a una tarea concreta se toman del documento normativo vigente y de la evaluación del puesto. No se deducen de la experiencia del operario ni de la iluminación disponible en otra área de la planta. Un puesto con iluminación suficiente para el tejido claro puede resultar insuficiente para costuras en hilo oscuro sobre tejido oscuro.
      .col-lg-5.d-none.d-lg-block
        img(src='@/assets/curso/tema5/14.png')

    .row.g-0.align-items-stretch.mb-5
      .col-auto.foto-pc(data-aos="fade-right")
        img.img-t.d-block(src='@/assets/curso/tema5/15.png')
      .col(data-aos="fade-left")
        .bg22.h-100.d-flex.flex-column.justify-content-center.p-4
          .tit-doble--azul.mb-4.mx-lg-2
            img.tit-doble__ico(:src="require_src('@/assets/curso/tema1/maquinaa.svg')")
            h3.mb-0 La rotación como condición ergonómica
          p.mb-0.mx-lg-2 La rotación entre puestos, propia de la organización modular, tiene un efecto ergonómico además de productivo. Wang et al. (2007) asociaron el uso de una sola máquina con una mayor prevalencia de trastornos musculoesqueléticos y sugirieron rotar a los operarios entre distintos tipos de puesto para aumentar la variedad de tareas. En un módulo, esa variedad es posible porque los operarios dominan varias operaciones. El beneficio depende, sin embargo, de que las operaciones entre las que se rota impliquen exigencias físicas diferentes. Rotar entre dos fileteadoras que realizan movimientos similares no varía la carga sobre los mismos grupos musculares.

    .tit-doble--azul.mb-5(data-aos="fade-left")
      img.tit-doble__ico(:src="require_src('@/assets/curso/tema1/maquina.svg')")
      h3.mb-0 Marco de gestión del riesgo

    .row.justify-content-center.align-items-end.mb-0
      .col-lg-5.mb-lg-0.mb-4
        p.mb-3 En Colombia, el Decreto 1072 de 2015 establece las disposiciones del Sistema de Gestión de la Seguridad y Salud en el Trabajo. Este sistema exige al empleador identificar los peligros, evaluar y valorar los riesgos, y aplicar medidas de prevención y control según un orden jerárquico. Ese orden comienza por la eliminación y la sustitución, continúa con los controles de ingeniería y los controles administrativos, y termina con los elementos de protección personal.
        p.mb-0 Aplicada al puesto de costura, esta jerarquía orienta las decisiones del módulo. Un aditamento que elimina una manipulación repetitiva o una mesa regulable que corrige la postura son controles de ingeniería, preferibles a una instrucción de corregir la postura. La rotación entre puestos y la distribución de tiempos de trabajo y descanso son controles administrativos que complementan, sin reemplazar, las condiciones físicas del puesto.
      .col-lg-3.d-none.d-lg-block
        img(src='@/assets/curso/tema5/16.png')
      .col-lg-4
        .bg1.p-4
          img.img-t.mb-4(src='@/assets/curso/tema5/17.svg')
          p.mb-0.mt-lg-2.mb-lg-2 #[b Error frecuente:] atribuir las molestias musculoesqueléticas exclusivamente a la postura que adopta el operario. Una postura forzada suele ser la respuesta a un puesto mal ajustado: una mesa demasiado baja obliga a flexionar el cuello y un pedal alejado obliga a desplazar el tronco. La corrección empieza por el puesto y no por la persona.


</template>

<script>
export default {
  name: 'Tema5',
  data: () => ({
    // variables de vue
  }),
}
</script>

<style lang="sass"></style>
