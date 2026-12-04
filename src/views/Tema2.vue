<template lang="pug">
.curso-main-container.pb-3
  BannerInterno
  .container.tarjeta.tarjeta--blanca.p-4.p-md-5.mb-5
    .titulo-principal.color-acento-contenido
      .titulo-principal__numero
        span 2
      h1 Confección en tejido plano

    .row.justify-content-center.align-items-center.mb-5(data-aos="fade-right")
      .col-lg-5.d-none.d-lg-block
        img(src='@/assets/curso/tema2/1.png')
      .col-lg-7
        p.mb-3 La confección en tejido plano comprende la transformación de piezas cortadas en una prenda estructurada mediante operaciones de preparación, unión, conformación, refuerzo y terminación. Su ejecución depende de la correspondencia entre el diseño, los patrones, las características del material, las especificaciones de costura y la secuencia operacional. Una alteración en cualquiera de estos elementos puede afectar la forma, las dimensiones, la resistencia o la apariencia del producto.
        p.mb-0 Los tejidos planos presentan un entrecruzamiento de hilos de urdimbre y trama que condiciona su comportamiento durante la costura. La estabilidad, el grosor, la densidad, el acabado, la elasticidad incorporada y la tendencia al deslizamiento de los hilos influyen en la selección de la aguja, el hilo, la puntada, la costura y el sistema de alimentación. Por tanto, no existe una configuración única que resulte adecuada para todas las referencias.

    .row.align-items-center.mb-5
      .col-lg-1.d-none.d-lg-block
        img.img-t(src='@/assets/curso/tema2/2.svg')
      .col-lg-11
        p.mb-0 La secuencia de confección debe facilitar el acceso a las zonas de trabajo y conservar la relación geométrica entre las piezas. Las operaciones internas suelen ejecutarse antes de cerrar completamente la prenda; los componentes pequeños se preparan antes de incorporarlos al conjunto, y las verificaciones intermedias se ubican en puntos donde todavía sea posible corregir una desviación sin desmontar una parte extensa del producto (Glock & Kunz, 2005; Nayak & Padhye, 2015).

    .row.justify-content-center.align-items-center.mb-0
      .col-lg-8
        .cajon.color-acento-contenido.p-4.mb-0(data-aos="fade-left")
          p.mb-0 #[b Principio técnico:] una secuencia correctamente estructurada no consiste únicamente en ordenar operaciones. También debe establecer qué pieza ingresa, qué transformación recibe, con qué recurso se procesa, cuál condición debe conservarse y qué verificación se realiza antes de transferirla.


    separador 
    #t_2_1.titulo-segundo.mb-5
      h2 2.1 Preparación, ensamble y terminación
    
    p.mb-4 La confección puede organizarse en tres momentos relacionados: preparación, ensamble y terminación. Esta división facilita la identificación del estado de las piezas, la asignación de recursos y la ubicación de controles intermedios. Sin embargo, sus límites no siempre son rígidos. Algunas operaciones de planchado, inspección o estabilización pueden ejecutarse varias veces durante la fabricación.

    .row.justify-content-center.align-items-center.mb-5
      .col-lg-12
        .titulo-sexto.mb-4
          h5 Tabla 7.
          | Relación entre preparación, ensamble y terminación
        .tabla-a.tab7.mb-0
          table
            thead
              tr
                th Etapa
                th Propósito técnico
                th Operaciones representativas
                th Verificación principal
            tbody
              tr
                td Preparación
                td Acondicionar las piezas antes de las uniones estructurales.
                td Identificación, clasificación, marcado, fusionado, preformado, preparación de bolsillos, elaboración de pasadores y conformación de componentes pequeños.
                td Correspondencia entre piezas, orientación del material, ubicación de marcas y estabilidad dimensional.
              tr
                td Ensamble
                td Integrar piezas y subconjuntos hasta obtener la estructura de la prenda.
                td Unión de delanteros y espalda, montaje de mangas, cierre de costados, unión de hombros, montaje de cuello, pretina, vistas y demás componentes.
                td Coincidencia de piquetes, márgenes, simetría, continuidad de las líneas y conformación del volumen.
              tr
                td Terminación
                td Completar la funcionalidad, presentación y condición de entrega.
                td Ojales, botones, presillas, limpieza de hilos, planchado final, revisión dimensional, etiquetado y acondicionamiento.
                td Apariencia, medidas, funcionamiento de cierres, limpieza, presentación y correspondencia con la ficha técnica.

    .row.justify-content-center.align-items-center.mb-5(data-aos="fade-right")
      .col-lg-12
        img(src='@/assets/curso/tema2/3.png')
        .row.justify-content-center.g-0
          .col-lg-12
            .tarjeta.color-primario.p-4.rounded-0.h-100
              .tarjeta.bg-white.p-4.p-lg-5.h-100
                TarjetaAudio.color-acento-botones.mb-0(
                texto="Preparación de las piezas"
                :audio="require_src('@/assets/actividad/audio/end-game-success.mp3')"
              ).mb-0
                p.mb-0 

    .tit-doble--azul.mb-5(data-aos="fade-left")
      img.tit-doble__ico(:src="require_src('@/assets/curso/tema1/maquina.svg')")
      h3.mb-0 Ensamble de la prenda

    .row.justify-content-center.align-items-center.mb-5(data-aos="fade-right")
      .col-lg-7
        p.mb-lg-3.mb-4 El ensamble integra las piezas preparadas mediante costuras que cumplen funciones estructurales, funcionales o decorativas. La secuencia debe respetar las relaciones entre componentes. Un bolsillo se posiciona mientras el delantero permanece accesible; un cuello se prepara antes de montarlo al escote; una cremallera se instala cuando la abertura todavía permite manipularla, y las costuras internas se ejecutan antes de cerrar las zonas que impedirían el acceso de la máquina.
        .bg4.p-4
          p.mb-0 La precisión depende de que los bordes, marcas y piquetes se utilicen como referencias de correspondencia, sin forzar una pieza para compensar diferencias acumuladas. Cuando dos componentes no coinciden, debe verificarse el corte, la orientación, el margen, la operación precedente y la posible deformación del material. Estirar, embeber o recortar sin autorización puede alterar las dimensiones y la caída de la prenda.
      .col-lg-5.d-none.d-lg-block
        img(src='@/assets/curso/tema2/4.png')

    p.mb-4 Durante la unión deben conservarse el margen de costura, la densidad de puntada, la alineación, la tensión de los hilos y la posición relativa de las piezas. La inspección no debe limitarse al derecho del producto: el reverso puede revelar bucles, tensión desequilibrada, remates incompletos, márgenes irregulares o material atrapado.

    .row.justify-content-center.align-items-center.mb-5
      .col-lg-12
        .titulo-sexto.mb-4
          h5 Tabla 8.
          | Ejemplo de secuencia general para el ensamble de una camisa en tejido plano
        .tabla-a.tab8.mb-0
          table
            thead
              tr
                th Momento
                th Operaciones principales
                th Condición que debe conservarse
            tbody
              tr
                td Preparación de delanteros
                td Conformar vistas, preparar bolsillos y ubicarlos según las marcas.
                td Simetría, orientación y posición especificada de los componentes.
              tr
                td Preparación de espalda
                td Unir piezas de espalda y montar el canesú cuando el diseño lo requiera.
                td Coincidencia de centros, piquetes y líneas estructurales.
              tr
                td Preparación de cuello
                td Fusionar, unir, recortar márgenes, voltear y conformar el cuello.
                td Simetría de puntas, uniformidad del contorno y estabilidad del componente.
              tr
                td Integración del cuerpo
                td Unir hombros y relacionar delanteros con espalda.
                td Correspondencia de tallas, márgenes y líneas de unión.
              tr
                td Montaje de cuello
                td Posicionar y unir el cuello al escote.
                td Coincidencia entre centros, extremos y recorrido del escote.
              tr
                td Preparación y montaje de mangas
                td Preparar aberturas y puños; posteriormente, relacionar la copa con la sisa.
                td Orientación correcta, distribución del recorrido y ausencia de pliegues no especificados.
              tr
                td Cierre estructural
                td Cerrar costados y bajos de manga según la secuencia aprobada.
                td Continuidad de las costuras y coincidencia en puntos de encuentro.
              tr
                td Terminación
                td Elaborar ojales, colocar botones, realizar limpieza y planchado final.
                td Funcionalidad, presentación y correspondencia dimensional.

    p.mb-5 La secuencia presentada no constituye un método universal. Una camisa con manga montada puede exigir un orden distinto al de una construcción con manga pegada en abierto; de igual manera, la presencia de forro, costuras francesas, charreteras, tapetas especiales o acabados internos modifica las relaciones de precedencia.

    .tit-doble--azul.mb-5(data-aos="fade-left")
      img.tit-doble__ico(:src="require_src('@/assets/curso/tema1/maquina.svg')")
      h3.mb-0 Terminación y presentación

    .row.justify-content-center.align-items-center.mb-5(data-aos="fade-right")
      .col-lg-5.d-none.d-lg-block
        img(src='@/assets/curso/tema2/5.png')
      .col-lg-7
        p.mb-3 La terminación reúne las operaciones necesarias para completar la funcionalidad y la apariencia. Incluye la colocación de elementos de cierre, la elaboración de presillas, la limpieza de hilos, el planchado, la revisión dimensional y el acondicionamiento para la entrega. Estas actividades no corrigen automáticamente los errores originados durante el ensamble. Una costura torcida, un componente desplazado o una diferencia dimensional debe tratarse según el procedimiento de control, no ocultarse mediante planchado.
        p.mb-0 El planchado intermedio ayuda a abrir, asentar o direccionar márgenes antes de que otras piezas dificulten su manipulación. El planchado final busca estabilizar la presentación, definir formas y retirar marcas admisibles del proceso. En ambos casos deben controlarse temperatura, presión, tiempo, humedad y contacto, conforme a la composición y al acabado del material. Una condición inadecuada puede producir brillo, cambio de tonalidad, marcas, encogimiento o deformación (Carr & Latham, 2000).

    .row.g-0.align-items-stretch.mb-0
      .col-auto.foto-pc(data-aos="fade-right")
        img.img-t.d-block(src='@/assets/curso/tema2/6.png')
      .col(data-aos="fade-left")
        .bg22.h-100.d-flex.flex-column.justify-content-center.p-4
          p.mb-4.mx-lg-2 #[b Ejemplo de control]
          p.mb-4.mx-lg-2 Antes de elaborar los ojales de una camisa, se comprueba la posición indicada en la ficha técnica, la orientación de cada ojal y su relación con el diámetro del botón. La verificación previa evita que un error de ubicación afecte la alineación del frente cuando la prenda ya se encuentra terminada.
          p.mb-0.mx-lg-2 La liberación de la prenda exige confirmar que los componentes funcionen, las medidas se encuentren dentro de las tolerancias establecidas y la apariencia corresponda con la muestra aprobada. También deben revisarse la limpieza, la correcta colocación de etiquetas y la ausencia de elementos que puedan afectar el uso, como extremos de hilo excesivos, agujas rotas, piezas metálicas sueltas o residuos del proceso.


    separador 
    #t_2_2.titulo-segundo.mb-5
      h2 2.2 Modalidades de organización del ensamble

    .row.justify-content-center.align-items-center.mb-5(data-aos="fade-right")
      .col-lg-7
        .bg5.p-4.mb-4 
          p.mb-0.mt-lg-3.mb-lg-2 La organización del ensamble define cómo se asignan las operaciones, cómo se transfieren las piezas y en qué punto se controla la transformación. Su efecto se observa en el tamaño de los lotes, el nivel de especialización, la cantidad de producto en proceso, la facilidad de seguimiento y la capacidad para responder a cambios de referencia.
        p.mb-0 Las modalidades no deben confundirse con la secuencia constructiva. La secuencia establece qué operación precede a otra; la modalidad determina cómo se distribuye ese trabajo entre los puestos. Una misma prenda puede conservar su secuencia técnica y, al mismo tiempo, procesarse mediante paquetes progresivos, transferencia unitaria o una organización modular.
      .col-lg-5.d-none.d-lg-block
        img(src='@/assets/curso/tema2/7.png')

    .row.justify-content-center.align-items-center.mb-5
      .col-lg-12
        .titulo-sexto.mb-4
          h5 Tabla 9.
          | Modalidades aplicables a la organización del ensamble
        .tabla-a.tab9.mb-0
          table
            thead
              tr
                th Modalidad
                th Asignación del trabajo
                th Forma de transferencia
                th Implicación técnica
            tbody
              tr
                td Paquetes progresivos
                td Cada puesto ejecuta una operación o un grupo reducido de operaciones especializadas.
                td Las piezas avanzan en lotes identificados.
                td Facilita la repetición del método, aunque puede generar espera y acumulación entre puestos con ritmos diferentes.
              tr
                td Transferencia unitaria
                td Cada unidad o conjunto de piezas se desplaza individualmente hacia la operación siguiente.
                td La transferencia puede ser manual, suspendida o asistida por un sistema de transporte.
                td Mejora el seguimiento de la unidad y reduce la manipulación de paquetes, pero exige coordinación entre la secuencia y el transporte.
              tr
                td Modular o celular
                td Un grupo atiende una familia relacionada de operaciones y puede asumir diferentes tareas.
                td Las unidades avanzan individualmente o en lotes pequeños dentro del módulo.
                td Favorece recorridos cortos y flexibilidad, aunque requiere compatibilidad de equipos y capacidad para redistribuir las operaciones.
              tr
                td Organización por secciones
                td El ensamble se divide en subconjuntos, como delanteros, espalda, mangas o componentes pequeños.
                td Cada sección entrega un subconjunto preparado a la etapa de integración.
                td Permite controlar componentes antes de la unión final, pero exige sincronizar las entregas para evitar faltantes.
              tr
                td Configuración combinada
                td Integra dos o más modalidades según la naturaleza de las operaciones.
                td La transferencia cambia entre preparación, subconjuntos y ensamble principal.
                td Permite adaptar el flujo a la referencia, aunque requiere reglas claras de identificación y entrega.

    .row.justify-content-center.align-items-center.mb-5(data-aos="fade-left")
      .col-lg-8
        AcordionA.press(tipo="b" clase-tarjeta="tarjeta tarjeta--grey")
          .row.align-items-center(titulo="Paquetes progresivos")
            .col-lg-12
              p.mb-4 En los paquetes progresivos, las piezas se agrupan por referencia, talla, color u orden. Cada puesto ejecuta una operación y entrega el lote a la siguiente etapa. La identificación debe permanecer asociada con las piezas durante todo el recorrido para evitar mezclas o pérdidas de trazabilidad.
              p.mb-0 La principal dificultad aparece cuando un puesto recibe más unidades de las que puede procesar. En ese caso, los paquetes se acumulan y ocultan la condición real del flujo. Una operación posterior puede permanecer sin trabajo mientras otra conserva una cantidad excesiva en espera. La revisión debe considerar tanto la producción de cada puesto como el avance completo de las prendas.
          .row.align-items-center(titulo="Transferencia unitaria")
            .col-lg-12
              p.mb-0 La transferencia unitaria moviliza una prenda o conjunto individual de piezas. Su aplicación permite reconocer con mayor precisión dónde se encuentra cada unidad y disminuye el tiempo empleado en armar, cerrar y abrir paquetes. No obstante, la transferencia individual no elimina por sí misma las restricciones del proceso. Si una operación requiere más tiempo que las anteriores, las unidades se acumularán en su entrada, aunque el sistema de transporte sea automatizado.
          .row.align-items-center(titulo="Organización modular")
            .col-lg-12
              p.mb-4 La organización modular reúne puestos próximos y recursos compatibles con una secuencia de operaciones. Las tareas pueden redistribuirse de acuerdo con el estado del flujo, siempre que las competencias técnicas, la maquinaria y los métodos aprobados lo permitan. El desempeño no se interpreta únicamente por la cantidad elaborada en cada puesto, sino por la capacidad del conjunto para obtener unidades conformes.
              p.mb-0 La proximidad reduce recorridos, pero exige una disposición que evite cruces, retrocesos y acumulaciones dentro del módulo. También requiere que las piezas mantengan su identificación y que los cambios en la distribución del trabajo no modifiquen el método autorizado.
          .row.align-items-center(titulo="Organización por secciones y configuración combinada")
            .col-lg-12
              p.mb-4 La división por secciones resulta conveniente cuando la prenda contiene subconjuntos que pueden prepararse de forma paralela. Mientras una sección conforma cuellos, otra puede preparar mangas y una tercera desarrollar delanteros. La integración solo puede mantenerse si los subconjuntos llegan completos, identificados y en proporciones compatibles.
              p.mb-0 Una configuración combinada puede utilizar paquetes en la preparación de componentes, lotes pequeños en el ensamble principal y transferencia unitaria en la terminación. Esta modalidad no debe entenderse como una mezcla improvisada. Cada cambio en la unidad de transferencia debe responder a una necesidad técnica y conservar la trazabilidad.
      .col-lg-4.d-none.d-lg-block
        img(src='@/assets/curso/tema2/8.png')

    .row.justify-content-center.align-items-center(data-aos="fade-right").mb-5
      .col-lg-12
        .bloque-texto-g.color-terciario.p-3.p-lg-5.p-md-4
          .bloque-texto-g__img(
            :style="{'background-image': `url(${require_src('@/assets/curso/tema2/9.png')})`}"
          )
          .bloque-texto-g__texto.p-lg-5.p-4
            p.mb-0 #[b Ejemplo de organización]
            br 
            br 
            p.mb-0 En la fabricación de una camisa, los bolsillos, cuellos y puños pueden prepararse en secciones independientes. Posteriormente, los subconjuntos se entregan a la línea principal en cantidades equivalentes a la mezcla de tallas programada. Si se preparan 100 cuellos, pero solo 80 pares de puños, la línea no dispone de 100 juegos completos y la diferencia debe resolverse antes del montaje final.

    .tit-doble--azul.mb-5(data-aos="fade-left")
      img.tit-doble__ico(:src="require_src('@/assets/curso/tema1/maquina.svg')")
      h3.mb-0 Selección de la modalidad

    .row.justify-content-center.align-items-end.mb-0
      .col-lg-3.d-none.d-lg-block
        img(src='@/assets/curso/tema2/10.png')
      .col-lg-9
        p.mb-4 La modalidad debe relacionarse con el volumen, la variedad de referencias, la complejidad constructiva, el tamaño del lote, la disponibilidad de maquinaria y la frecuencia de cambios. También se examinan la distancia entre puestos, el nivel de producto en proceso, la necesidad de trazabilidad y la posibilidad de controlar los subconjuntos antes de su integración.
        .row.g-0.align-items-stretch.mb-0
          .col-lg-auto.foto-pc(data-aos="fade-right")
            img.img-t(src='@/assets/curso/tema2/11.svg')
          .col(data-aos="fade-left")
            .bg6.h-100.d-flex.flex-column.justify-content-center.p-4
              .tit-etiqueta.mb-4
                h4.mb-0 Criterio de decisión
              p.mb-0 Una modalidad resulta técnicamente adecuada cuando mantiene la continuidad del ensamble sin perder identificación, calidad ni correspondencia entre componentes. La velocidad de una operación aislada no compensa un flujo con acumulaciones, faltantes o entregas incompletas.


    separador 
    #t_2_3.titulo-segundo.mb-5
      h2 2.3 Operaciones y control de puntadas

    .row.align-items-center.mb-5
      .col-lg-1.d-none.d-lg-block
        img.img-t(src='@/assets/curso/tema2/12.svg')
      .col-lg-11
        p.mb-0 Una operación de confección describe la transformación ejecutada sobre una pieza o conjunto de piezas. Puede incluir posicionar, doblar, unir, sobrehilar, pespuntar, reforzar, montar o fijar un componente. Para definirla de manera completa se requiere identificar el material de entrada, el método, la máquina, la puntada, la costura, los aditamentos y el criterio de aceptación.

    .row.justify-content-center.align-items-center.mb-5(data-aos="fade-right")
      .col-lg-7
        p.mb-4 La puntada y la costura son conceptos relacionados, pero no equivalentes. La puntada corresponde a la configuración formada por uno o varios hilos; la costura se refiere a la disposición mediante la cual se relacionan las capas o bordes del material. La ISO 4915 clasifica y designa los tipos de puntada, mientras que la ISO 4916 clasifica las costuras según la configuración de los materiales involucrados (ISO, 1991a, 1991b). 
        .bg5.p-4.mb-0
          p.mb-0.mx-lg-3.mt-lg-2 #[b Diferencia esencial]
          p.mb-0.mx-lg-3.mb-lg-2 Dos operaciones pueden utilizar la misma puntada y formar costuras diferentes. Asimismo, una misma configuración de costura puede ejecutarse con puntadas distintas cuando la especificación del producto, el material y el desempeño esperado lo permitan.
      .col-lg-5.d-none.d-lg-block
        img(src='@/assets/curso/tema2/13.png')

    .tit-doble--azul.mb-5(data-aos="fade-left")
      img.tit-doble__ico(:src="require_src('@/assets/curso/tema1/maquina.svg')")
      h3.mb-0 Operaciones de costura

    p.mb-4 Las operaciones deben redactarse mediante una descripción que permita reconocer la acción y su resultado. Expresiones como «coser bolsillo» son insuficientes si no se indican la posición, la puntada, el margen, la orientación, los remates y el criterio dimensional.

    .row.justify-content-center.align-items-center.mb-5
      .col-lg-12
        .titulo-sexto.mb-4
          h5 Tabla 10.
          | Relación entre operaciones de confección y variables de control
        .tabla-a.tab10.mb-0
          table
            thead
              tr
                th Tipo de operación
                th Finalidad
                th Variables de control
                th Desviaciones posibles
            tbody
              tr
                td Unión estructural
                td Integrar piezas que forman el cuerpo de la prenda.
                td Tipo de costura, puntada, margen, alineación, densidad y remate.
                td Costura abierta, margen irregular, desplazamiento o fruncimiento.
              tr
                td Sobrehilado de bordes
                td Controlar el deshilachado y estabilizar el borde cortado.
                td Ancho de corte, cobertura del borde, tensión y posición de la cuchilla.
                td Borde expuesto, corte excesivo, ondulación o bucles sueltos.
              tr
                td Pespunte
                td Fijar márgenes, estabilizar bordes o aportar un acabado visible.
                td Distancia al borde, paralelismo, densidad, color del hilo y continuidad.
                td Línea desviada, distancia variable, empalmes visibles o tensión irregular.
              tr
                td Montaje de componentes
                td Incorporar mangas, cuellos, pretinas, vistas u otros elementos.
                td Piquetes, centros, distribución del recorrido, simetría y orientación.
                td Pliegues no previstos, torsión, asimetría o desajuste dimensional.
              tr
                td Refuerzo
                td Aumentar la estabilidad en puntos sometidos a esfuerzo.
                td Longitud, ubicación, densidad y cobertura del área crítica.
                td Refuerzo desplazado, insuficiente o concentrado fuera del punto de carga.
              tr
                td Fijación de insumos
                td Incorporar cierres, elásticos, etiquetas, botones u otros elementos.
                td Posición, orientación, funcionalidad y seguridad de la fijación.
                td Desplazamiento, interferencia funcional, desprendimiento o deformación.

    .tit-doble--azul.mb-5(data-aos="fade-left")
      img.tit-doble__ico(:src="require_src('@/assets/curso/tema1/maquina.svg')")
      h3.mb-0 Selección de la puntada

    .row.align-items-center.mb-5
      .col-lg-1.d-none.d-lg-block
        img.img-t(src='@/assets/curso/tema2/14.svg')
      .col-lg-11
        p.mb-0 La puntada debe elegirse según la función de la unión y el comportamiento del tejido. En materiales estables puede priorizarse una formación con baja movilidad; en tejidos planos con componente elastomérico puede requerirse mayor capacidad de extensión. También se consideran la resistencia, la apariencia, el consumo de hilo, la posibilidad de deshacer la unión y la compatibilidad con la maquinaria.
    
    p.mb-5 Entre las puntadas empleadas en prendas de tejido plano se encuentran:

    .row.justify-content-center.align-items-stretch.mb-lg-5.mb-4(data-aos="fade-left")
      .col-lg-3.col-md-6.mb-lg-0.mb-4
        .h-100.bg7.p-4
          .caja-img.mb-4
            img(src='@/assets/curso/tema2/15.svg')
          h4.mb-4.text-center Puntada 301
          p.mb-0 Forma una puntada de cierre con hilo de aguja y bobina. Se utiliza en uniones, pespuntes y operaciones que requieren una apariencia definida en ambas caras.
      .col-lg-3.col-md-6.mb-lg-0.mb-4
        .h-100.bg7.p-4
          .caja-img.mb-4
            img(src='@/assets/curso/tema2/15.svg')
          h4.mb-4.text-center Puntada 401
          p.mb-0 Corresponde a una puntada de cadeneta formada con hilo de aguja y enlazador. Puede aportar mayor capacidad de extensión que la puntada 301, aunque su aplicación depende de la construcción y del riesgo de descosido.
      .col-lg-3.col-md-6.mb-lg-0.mb-4
        .h-100.bg7.p-4
          .caja-img.mb-4
            img(src='@/assets/curso/tema2/15.svg')
          h4.mb-4.text-center Puntada 504
          p.mb-0 Forma un sobrehilado de tres hilos utilizado para cubrir bordes y controlar el deshilachado.
      .col-lg-3.col-md-6.mb-lg-0.mb-4
        .h-100.bg7.p-4
          .caja-img.mb-4
            img(src='@/assets/curso/tema2/15.svg')
          h4.mb-4.text-center Puntada 516
          p.mb-0 Combina una línea de unión con el cubrimiento del borde y puede utilizarse cuando la operación exige cerrar y sobrehilar simultáneamente.
    
    p.mb-5 Estas designaciones permiten comunicar técnicamente el tipo de puntada sin depender de denominaciones locales. Sin embargo, el código por sí solo no define la costura completa: también deben especificarse la configuración de los materiales, la densidad, el margen y los parámetros asociados con la operación (ISO, 1991a, 1991b).

    .tit-doble--azul.mb-5(data-aos="fade-left")
      img.tit-doble__ico(:src="require_src('@/assets/curso/tema1/maquina.svg')")
      h3.mb-0 Densidad de puntada

    .row.justify-content-center.align-items-center.mb-5
      .col-lg-7
        p.mb-4 La densidad expresa el número de puntadas contenidas en una longitud determinada. Puede registrarse en puntadas por centímetro o por pulgada, pero la unidad debe declararse para evitar interpretaciones erróneas.
        .titulo-sexto.mb-3
          h5 Figura 1.
          | Fórmula  de densidad de puntada
        img(src='@/assets/curso/tema2/17.svg', alt='Ecuación para calcular la densidad de puntada, expresada como D igual a N dividido entre L, donde D representa la densidad de puntada, N el número de puntadas contadas y L la longitud evaluada.')
      .col-lg-5.d-none.d-lg-block
        img(src='@/assets/curso/tema2/16.png')

    .row.g-0.align-items-stretch.mb-5
      .col-auto.foto-pc(data-aos="fade-right")
        img.img-t.d-block(src='@/assets/curso/tema2/18.png')
      .col(data-aos="fade-left")
        .bg22.h-100.d-flex.flex-column.justify-content-center.p-4
          p.mb-4.mx-lg-2 #[b Ejemplo de verificación]
          p.mb-4.mx-lg-2 La ficha técnica establece una densidad de 4,0 ± 0,5 puntadas por centímetro. En una longitud de 10 centímetros se cuentan 39 puntadas:
          .titulo-sexto.mb-3
            h5 Figura 2.
            | Ejemplo de  aplicación de la fórmula
          img.mb-4(src='@/assets/curso/tema2/19.svg', alt='Aplicación de la fórmula de densidad de puntada con 39 puntadas contadas en una longitud de 10 centímetros, cuyo resultado es una densidad de 3,9 puntadas por centímetro.')
          p.mb-0 El resultado se encuentra dentro del intervalo permitido, comprendido entre 3,5 y 4,5 puntadas por centímetro. 

    p.mb-5 Una densidad elevada no garantiza por sí sola una costura resistente. El exceso de perforaciones puede deteriorar determinados tejidos, mientras que una densidad insuficiente puede reducir la estabilidad o permitir aberturas entre puntadas. El valor debe establecerse mediante pruebas compatibles con el material, el hilo, la aguja, la puntada y el uso previsto de la prenda (Carr & Latham, 2000).

    .tit-doble--azul.mb-5(data-aos="fade-left")
      img.tit-doble__ico(:src="require_src('@/assets/curso/tema1/maquina.svg')")
      h3.mb-0 Balance y tensión de los hilos

    .row.justify-content-center.align-items-center.mb-5(data-aos="fade-right")
      .col-lg-7
        .bg5.p-4.mb-4 
          p.mb-0.mt-lg-2.mb-lg-2.mx-lg-3 La tensión regula la entrega de los hilos durante la formación de la puntada. En una puntada 301, el entrelazamiento debe ubicarse dentro del espesor de los materiales. Cuando el hilo inferior aparece sobre la superficie o el superior se desplaza hacia el reverso, existe un desequilibrio que debe corregirse mediante el ajuste técnico correspondiente.
        p.mb-0 No todas las irregularidades se solucionan aumentando o reduciendo la tensión. La causa también puede encontrarse en un enhebrado incorrecto, una aguja deteriorada, un hilo incompatible, una bobina mal instalada, acumulación de residuos, presión inadecuada del prensatelas o alimentación irregular. Modificar un parámetro sin revisar las demás condiciones puede ocultar temporalmente el defecto y generar otro problema.
      .col-lg-5.d-none.d-lg-block
        img(src='@/assets/curso/tema2/20.png')

    .tit-doble--azul.mb-5(data-aos="fade-left")
      img.tit-doble__ico(:src="require_src('@/assets/curso/tema1/maquina.svg')")
      h3.mb-0 Aguja, hilo y material

    .row.justify-content-center.align-items-end.mb-5
      .col-lg-4
        .bg1.p-4.mb-lg-0.mb-4
          p.mb-0.mt-lg-3.mb-lg-2.mx-lg-2 La aguja debe corresponder con el grosor y la estructura del tejido, el título del hilo y la máquina. Una aguja excesivamente gruesa aumenta el tamaño de las perforaciones; una demasiado fina puede flexionarse, romperse o formar puntadas irregulares. El estado de la punta también influye en la integridad del tejido.
      .col-lg-4.d-none.d-lg-block
        img(src='@/assets/curso/tema2/21.png')
      .col-lg-4
        img.img-t.mb-4.d-none.d-lg-block(src='@/assets/curso/tema2/22.svg')
        p.mb-0 El hilo debe satisfacer las exigencias de resistencia, flexibilidad, apariencia y comportamiento durante la costura. Su selección no se limita al color: también intervienen la composición, el título, la torsión, el acabado y la compatibilidad con la aguja. La combinación debe comprobarse sobre el material real, incluida la cantidad de capas prevista para la operación (Glock & Kunz, 2005).

    .tit-doble--azul.mb-5(data-aos="fade-left")
      img.tit-doble__ico(:src="require_src('@/assets/curso/tema1/maquina.svg')")
      h3.mb-0 Control durante el proceso

    p.mb-4 El control de puntadas se realiza antes, durante y después de la operación. Una muestra inicial permite verificar la configuración antes de liberar la producción; las revisiones periódicas detectan variaciones derivadas del uso, y la inspección posterior confirma el cumplimiento del resultado.

    .row.justify-content-center.align-items-center.mb-5
      .col-lg-12
        .titulo-sexto.mb-4
          h5 Tabla 11.
          | Control técnico de las puntadas durante el proceso
        .tabla-a.tab11.mb-0
          table
            thead
              tr
                th Momento
                th Aspectos por revisar
                th Decisión técnica
            tbody
              tr
                td Antes de iniciar
                td Enhebrado, aguja, hilo, puntada programada, densidad, guías, margen y muestra inicial.
                td Autorizar el inicio únicamente cuando la muestra coincida con la especificación.
              tr
                td Durante la operación
                td Formación de la puntada, alimentación, alineación, tensión, roturas de hilo y estabilidad del material.
                td Detener y ajustar cuando la variación comprometa la costura o pueda reproducirse en el lote.
              tr
                td En el cambio de paquete
                td Correspondencia de referencia, talla, color, insumos y configuración de la máquina.
                td Confirmar que el ajuste continúa siendo válido para el nuevo conjunto.
              tr
                td Después de la operación
                td Continuidad, remates, densidad, margen, apariencia del derecho y condición del reverso.
                td Transferir únicamente las unidades que cumplan el criterio establecido.
              tr
                td Ante una irregularidad
                td Alcance del defecto, unidades posiblemente afectadas y momento del último control conforme.
                td Segregar, identificar y revisar las unidades comprendidas desde la última verificación aceptada.

    .tit-doble--azul.mb-5(data-aos="fade-left")
      img.tit-doble__ico(:src="require_src('@/assets/curso/tema1/maquina.svg')")
      h3.mb-0 Irregularidades asociadas con la puntada


    .row.justify-content-center.align-items-end.mb-5
      .col-lg-7
        p.mb-3 Las irregularidades deben describirse por su manifestación y no únicamente mediante expresiones generales como «costura defectuosa». Entre las condiciones observables se encuentran puntadas saltadas, roturas de hilo, bucles, tensión desequilibrada, densidad variable, fruncimiento, alimentación desigual, remates incompletos y perforación visible del material.
        p.mb-0 La evaluación debe identificar si el origen probable se relaciona con la máquina, el método, la aguja, el hilo, la manipulación o el material. Por ejemplo, el fruncimiento puede asociarse con tensión excesiva, alimentación diferencial entre capas, encogimiento del hilo o incompatibilidad entre la construcción del tejido y la costura. Por esta razón, una corrección no debe definirse sin comprobar primero las condiciones que producen la irregularidad.
      .col-lg-5.d-none.d-lg-block
        img(src='@/assets/curso/tema2/23.png')

    .row.g-0.align-items-stretch.mb-5
      .col-lg-auto.foto-pc(data-aos="fade-right")
        img.img-t(src='@/assets/curso/tema2/24.svg')
      .col(data-aos="fade-left")
        .bg6.h-100.d-flex.flex-column.justify-content-center.p-4
          .tit-etiqueta.mb-4
            h4.mb-0 Ruta breve de análisis
          ol.lista-ol--cuadro.lista-ol--separador.mb-0
            li.d-flex.mb-2
              .lista-ol--cuadro__vineta
                span a
              p.mb-0 #[b Manifestación:] la costura presenta ondulación.
            li.d-flex.mb-2
              .lista-ol--cuadro__vineta
                span b
              p.mb-0 #[b Comprobación:] se revisan la tensión, el sistema de alimentación, la presión del prensatelas, la densidad y el comportamiento del material.
            li.d-flex.mb-2
              .lista-ol--cuadro__vineta
                span c
              p.mb-0 #[b Ajuste:] se modifica una condición controlada y se elabora una nueva muestra.
            li.d-flex.mb-0
              .lista-ol--cuadro__vineta
                span d
              p.mb-0 #[b Validación:] se compara la muestra con la ficha técnica antes de continuar la producción.

    .tit-doble--azul.mb-5(data-aos="fade-left")
      img.tit-doble__ico(:src="require_src('@/assets/curso/tema1/maquina.svg')")
      h3.mb-0 Irregularidades asociadas con la puntada

    .row.justify-content-center.align-items-center.mb-0(data-aos="fade-right")
      .col-lg-9
        p.mb-4 La inspección visual no reemplaza la evaluación funcional. Una costura puede tener apariencia uniforme y, aun así, presentar resistencia insuficiente o deslizamiento de los hilos del tejido. La resistencia debe analizarse como el resultado conjunto del material, la configuración de la costura, la puntada, el hilo, la densidad y la calidad de ejecución.
        .row.g-0.align-items-center.mb-lg-3.mb-4
          .col-lg-auto.d-none.d-lg-block
            img.img-t.d-block(src='@/assets/curso/tema2/25.svg')
          .col.ps-lg-3
            .bg5.p-4.mb-0
              p.mb-0.mt-lg-2.mb-lg-2 La ISO 13935-1 establece un procedimiento de tira para determinar la fuerza máxima de rotura de costuras rectas cuando la fuerza se aplica perpendicularmente a la unión. La ISO 13935-2:2026 establece el método de agarre para evaluar esa misma propiedad. Ambos procedimientos se aplican principalmente a tejidos planos y requieren condiciones de ensayo controladas (ISO, 2014, 2026). 
        p.mb-0 El deslizamiento de los hilos en la costura constituye una condición diferente de la rotura. Se presenta cuando los sistemas de hilos del tejido se desplazan y generan una abertura visible junto a la unión. Las partes 1 y 2 de la ISO 13936 establecen métodos para determinar la resistencia al deslizamiento en tejidos planos, respectivamente mediante abertura fija y carga fija (ISO, 2004a, 2004b). 
      .col-lg-3.d-none.d-lg-block
        img(src='@/assets/curso/tema2/26.png')


</template>

<script>
export default {
  name: 'Tema2',
  data: () => ({
    // variables de vue
  }),
}
</script>

<style lang="sass"></style>
