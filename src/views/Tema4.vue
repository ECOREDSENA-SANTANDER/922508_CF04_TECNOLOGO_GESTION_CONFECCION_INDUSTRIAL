<template lang="pug">
.curso-main-container.pb-3
  BannerInterno
  .container.tarjeta.tarjeta--blanca.p-4.p-md-5.mb-5
    .titulo-principal.color-acento-contenido
      .titulo-principal__numero
        span 4
      h1 Control técnico del ensamble

    .row.justify-content-center.align-items-center.mb-0(data-aos="fade-right")
      .col-lg-7
        p.mb-4 El control técnico del ensamble reúne las acciones que permiten reconocer, corregir y prevenir desviaciones mientras la prenda se construye, y comprobar que el producto armado corresponde a lo especificado. Su lógica es preventiva antes que correctiva. Un defecto detectado en el puesto donde se origina cuesta una operación. El mismo defecto detectado en la prenda terminada puede exigir deshacer varias costuras, y si llega al cliente compromete el lote completo.
        .bg1.p-4
          p.mb-0.mt-lg-2.mb-lg-1 Choudhary et al. (2018) señalan que los daños y defectos de costura resultan de la interacción entre fibra, hilo, estructura del tejido, hilo de coser, aguja y parámetros de la máquina. Por esa razón, ninguna solución aislada los elimina por completo. Esta condición orienta el enfoque del control técnico: más que buscar una causa única, se trata de identificar la combinación de factores que produce cada irregularidad.
      .col-lg-5.d-none.d-lg-block
        img(src='@/assets/curso/tema4/1.png')


    separador 
    #t_4_1.titulo-segundo.mb-5
      h2 4.1 Irregularidades y defectos

    .row.justify-content-center.align-items-center(data-aos="fade-right").mb-5
      .col-lg-12
        .bloque-texto-g.color-terciario.p-3.p-lg-5.p-md-4
          .bloque-texto-g__img(
            :style="{'background-image': `url(${require_src('@/assets/curso/tema4/2.png')})`}"
          )
          .bloque-texto-g__texto.p-lg-5.p-4
            p.mb-0 En el área de confección conviene distinguir entre irregularidad y defecto. Una irregularidad es una variación en el comportamiento de la operación que todavía no ha producido una prenda fuera de especificación. Son ejemplos una puntada que empieza a alargarse, un hilo que se rompe con mayor frecuencia de la habitual o un borde que se desplaza respecto de la guía. Un defecto es el resultado en el producto: una costura fruncida, una puntada saltada o una perforación junto a la costura. La irregularidad anticipa el defecto. Detectarla a tiempo permite intervenir antes de que el lote acumule unidades afectadas.

    .tit-doble--azul.mb-5(data-aos="fade-left")
      img.tit-doble__ico(:src="require_src('@/assets/curso/tema1/maquina.svg')")
      h3.mb-0 Defectos frecuentes del ensamble

    .row.justify-content-center.align-items-center.mb-5
      .col-lg-7
        p.mb-0 Carvalho et al. (2015) agrupan los problemas habituales del área de costura en cinco categorías: el fruncido de la costura y otras deformaciones superficiales, los defectos ocasionados por la aguja, los problemas de alimentación del material, las fallas en la formación de la puntada y la rotura del hilo. Gurarda (2019) añade, entre los factores que afectan el desempeño de la costura, el deslizamiento de los hilos del tejido en la costura y la apertura de la unión bajo carga transversal, conocida como sonrisa de la costura. La Tabla 16 relaciona estos defectos con su manifestación, sus causas probables y las acciones de intervención y prevención.
      .col-lg-5.d-none.d-lg-block
        img(src='@/assets/curso/tema4/3.png')

    .row.justify-content-center.align-items-center.mb-5
      .col-lg-12
        .titulo-sexto.mb-4
          h5 Tabla 16.
          | Defectos frecuentes del ensamble, causas probables y acciones de intervención
        .tabla-a.tab16.mb-0
          table
            thead
              tr
                th Defecto
                th Manifestación en la prenda
                th Causas probables
                th Intervención y prevención
            tbody
              tr
                td Fruncido de la costura
                td Ondulación o arrugas a lo largo de la costura.
                td Tensión excesiva del hilo, desplazamiento de los hilos del tejido por la penetración de la aguja, alimentación desigual de las capas o encogimiento diferencial de hilo y tela.
                td Revisar la tensión y el transporte, emplear una aguja de menor grosor y comprobar la compatibilidad de encogimiento entre hilo y tela.
              tr
                td Puntada saltada
                td Tramos donde la puntada no se forma y el hilo queda suelto.
                td Aguja mal montada o de sistema incorrecto, hilo demasiado grueso para el ojo de la aguja o desajuste en la formación del bucle.
                td Verificar sistema, grosor y orientación de la aguja, y comprobar el paso libre del hilo por el ojo.
              tr
                td Daño por aguja
                td Perforaciones, hilos cortados o carreras junto a la costura, a veces visibles solo después del lavado.
                td Aguja demasiado gruesa, punta inadecuada para el material o aguja desgastada.
                td Seleccionar la aguja más delgada adecuada, usar punta de bola en tejido de punto y sustituir agujas con la punta dañada.
              tr
                td Rotura del hilo
                td Interrupciones de la costura y empalmes visibles.
                td Tensión excesiva, recorrido de enhebrado incorrecto, calentamiento de la aguja o pérdida de resistencia del hilo durante la formación de la puntada.
                td Revisar enhebrado y tensiones, ajustar la velocidad y confirmar la resistencia del hilo especificado.
              tr
                td Deslizamiento en la costura
                td Los hilos del tejido se desplazan y se separan del borde cosido.
                td Tejidos de construcción abierta o hilos lisos, margen de costura insuficiente o densidad de puntada baja.
                td Respetar el margen especificado, evaluar la clase de costura y la densidad de puntada para el material.
              tr
                td Sonrisa de la costura
                td Separación visible entre las piezas cuando la costura se somete a tracción transversal.
                td Densidad de puntada baja, hilo muy extensible o tejido rígido.
                td Ajustar la densidad dentro de la especificación y revisar la combinación de hilo y tela.
              tr
                td Alimentación desigual
                td Desfase entre capas al final de la costura, piezas que no coinciden en los piquetes.
                td Transporte inadecuado para el material o el número de capas, o manipulación incorrecta del operario.
                td Seleccionar el transporte adecuado y verificar la coincidencia de piquetes durante la operación.

    .tit-doble--azul.mb-5(data-aos="fade-left")
      img.tit-doble__ico(:src="require_src('@/assets/curso/tema1/maquina.svg')")
      h3.mb-0 Mecanismos de algunos defectos

    .row.justify-content-center.align-items-center.mb-5        
      .col-lg-12
        figure
          .video
            iframe(width="560" height="315" src="https://www.youtube.com/embed/vdPrCjWJSHo?si=X4NxENRo3LLXAua_" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope;  picture-in-picture" allowfullscreen)
        figcaption Video.

    .tit-doble--azul.mb-5(data-aos="fade-left")
      img.tit-doble__ico(:src="require_src('@/assets/curso/tema1/maquina.svg')")
      h3.mb-0 Intervención ante una irregularidad

    p.mb-5 La intervención busca restablecer la condición especificada sin trasladar el problema a operaciones posteriores. 

    .row.fd1.fon.mb-5(data-aos="fade-down")
      .col-lg-12
        .row.justify-content-center.align-items-center.mb-0
          .col-lg-4.d-none.d-lg-block
            img(src='@/assets/curso/tema4/4.png')
          .col-lg-8
            p.mb-4.text-white La siguiente secuencia ordena las acciones que corresponden cuando se detecta una irregularidad o un defecto durante el ensamble.
            SlyderF(columnas="col-md-6 col-xl-4")
              .tarjeta.tarjeta--slyder.b2.p-4.p-lg-3
                h3.mb-3 a-
                p.mb-0 Detener la operación afectada para evitar que el defecto se multiplique.
              .tarjeta.tarjeta--slyder.b2.p-4.p-lg-3
                h3.mb-3 b-
                p.mb-0 Separar e identificar las unidades producidas desde la última verificación conforme.
              .tarjeta.tarjeta--slyder.b2.p-4.p-lg-3
                h3.mb-3 c-
                p.mb-0 Determinar el origen de la desviación, revisando máquina, aguja, hilo, material, aditamento y método de trabajo.
              .tarjeta.tarjeta--slyder.b2.p-4.p-lg-3
                h3.mb-3 d-
                p.mb-0 Corregir la causa en la máquina o en el método, sin compensarla con manipulaciones del operario.
              .tarjeta.tarjeta--slyder.b2.p-4.p-lg-3
                h3.mb-3 e-
                p.mb-0 Coser una muestra con el material real y compararla con la especificación.
              .tarjeta.tarjeta--slyder.b2.p-4.p-lg-3
                h3.mb-3 f-
                p.mb-0 Reanudar la producción solo cuando la muestra cumpla.
              .tarjeta.tarjeta--slyder.b2.p-4.p-lg-3
                h3.mb-3 g-
                p.mb-0 Decidir el tratamiento de las unidades separadas según los criterios de la empresa y registrar la novedad.

    .row.justify-content-center.align-items-center.mb-5
      .col-lg-8
        .cajon.color-acento-contenido.p-4.mb-0(data-aos="fade-left")
          p.mb-0 #[b Advertencia:] ajustar la tensión del hilo sin haber descartado antes la aguja, el enhebrado y el transporte es una intervención frecuente que puede ocultar la causa real. Una tensión reducida para eliminar el fruncido puede producir puntadas flojas, lazadas en el revés o una costura con menor resistencia.

    .row.g-0.align-items-stretch.mb-0
      .col-auto.foto-pc(data-aos="fade-right")
        img.img-t.d-block(src='@/assets/curso/tema4/5.png')
      .col(data-aos="fade-left")
        .bg2.h-100.d-flex.flex-column.justify-content-center.p-4
          .tit-doble--azul.mb-4.mx-lg-2
            img.tit-doble__ico(:src="require_src('@/assets/curso/tema1/maquinaa.svg')")
            h3.mb-0 Prevención
          p.mb-0.mx-lg-2 La prevención actúa sobre las condiciones que originan los defectos antes de que aparezcan. Comprende el alistamiento verificado de la máquina antes de iniciar el lote y la sustitución periódica de agujas. También incluye la verificación de los insumos frente a la especificación y la revisión de las primeras unidades de cada lote o de cada cambio de referencia. Choudhary et al. (2018) insisten en que las medidas preventivas deben considerar simultáneamente el diseño de la máquina, los parámetros del tejido y el hilo de coser, ya que actuar sobre un solo factor rara vez elimina el problema.


    separador 
    #t_4_2.titulo-segundo.mb-5
      h2 4.2 Parámetros de calidad del producto

    .row.justify-content-center.align-items-center.mb-5(data-aos="fade-right")
      .col-lg-7
        p.mb-4 Un parámetro de calidad es una característica del producto que puede describirse, medirse o compararse frente a un valor o un referente establecido. Glock y Kunz (2005) diferencian los estándares, que fijan niveles generales de calidad o desempeño, de las especificaciones, que convierten esos niveles en requisitos concretos para un producto. En el ensamble, los parámetros de calidad se expresan en la ficha técnica y en la especificación de construcción. Senanayake (2015) señala que el paquete técnico del producto reúne las especificaciones de materiales, de construcción y de medidas que permiten evaluar la conformidad.
        .bg5.p-4
          p.mb-0.mt-lg-2.mb-lg-1 Los parámetros que intervienen en la calidad de la prenda ensamblada pueden agruparse en cuatro conjuntos: dimensionales, de construcción, de desempeño de la costura y de apariencia. La Tabla 17 los organiza e indica cómo suele expresarse cada uno en los documentos técnicos.
      .col-lg-5.d-none.d-lg-block
        img(src='@/assets/curso/tema4/6.png')

    .row.justify-content-center.align-items-center.mb-5
      .col-lg-12
        .titulo-sexto.mb-4
          h5 Tabla 17.
          | Parámetros de calidad de la prenda ensamblada
        .tabla-a.tab17.mb-0
          table
            thead
              tr
                th Grupo
                th Parámetro
                th Forma habitual de expresión
            tbody
              tr
                td Dimensionales
                td Medidas de la prenda en puntos definidos.
                td Valor especificado por talla y tolerancia admitida en centímetros.
              tr
                td Dimensionales
                td Simetría entre lados de la prenda.
                td Diferencia máxima admitida entre medidas homólogas.
              tr
                td De construcción
                td Clase y tipo de puntada y de costura.
                td Designación normalizada indicada en la especificación.
              tr
                td De construcción
                td Densidad de puntada.
                td Puntadas por pulgada o por centímetro, con rango admitido.
              tr
                td De construcción
                td Margen, ancho de costura y distancia entre hileras.
                td Valor en milímetros o en fracciones de pulgada.
              tr
                td De construcción
                td Ubicación de etiquetas, bolsillos, ojales y otros detalles.
                td Distancia a un punto de referencia de la prenda.
              tr
                td De desempeño de la costura
                td Resistencia de la costura.
                td Fuerza máxima a la rotura determinada con un método normalizado.
              tr
                td De desempeño de la costura
                td Extensibilidad de la costura.
                td Capacidad de alargamiento de la costura en relación con la del material.
              tr
                td De apariencia
                td Fruncido, alineación, regularidad y limpieza de la costura.
                td Comparación con muestra aprobada o con escalas de referencia.

    .row.justify-content-center.align-items-center.mb-0(data-aos="fade-left")
      .col-lg-8
        AcordionA.press(tipo="b" clase-tarjeta="tarjeta tarjeta--grey")
          .row.align-items-center(titulo="Parámetros dimensionales")
            .col-lg-12
              p.mb-0 Las medidas de la prenda se especifican en puntos de medida definidos, como el ancho de pecho, el largo total o el largo de manga, y se acompañan de una tolerancia. La tolerancia expresa la variación admitida respecto del valor especificado. No es un margen de error del operario, sino un rango de aceptación definido por el cliente o por los estándares de la empresa. El ensamble influye directamente en estas medidas. Un margen de costura mayor que el especificado reduce el ancho de la prenda, y en tejido de punto una costura que estira el material durante la operación puede alargar la pieza más allá de lo previsto.
          .row.align-items-center(titulo="Parámetros de construcción")
            .col-lg-12
              p.mb-0 Los parámetros de construcción describen cómo está hecha la prenda: la puntada y la costura de cada unión, la densidad de puntada, los márgenes, los anchos y la ubicación de los detalles. ASTM International (2025) señala que la densidad de puntada incide en la resistencia, la elasticidad, la durabilidad y la seguridad de la costura, y que debe determinarse según el material. En consecuencia, la densidad no es solo un rasgo de apariencia, sino un parámetro con efecto directo sobre el desempeño de la prenda durante el uso.
          .row.align-items-center(titulo="Parámetros de desempeño de la costura")
            .col-lg-12
              p.mb-4 Gurarda (2019) describe el desempeño de la costura a partir de su resistencia, extensibilidad, seguridad, durabilidad, apariencia y eficiencia. La resistencia de la costura se determina en laboratorio mediante métodos normalizados. La norma ISO 13935-2 establece el procedimiento para medir la fuerza máxima que soporta una costura recta cuando se aplica una carga perpendicular a ella mediante el método de agarre (ISO, 2026). En prendas de punto adquiere mayor peso la extensibilidad, porque la costura debe acompañar el alargamiento del material sin romperse. Gurarda (2019) indica que la costura debería poder estirarse algo más que el tejido que une.
              p.mb-4 La eficiencia de la costura relaciona la resistencia del material cosido con la del material sin costura (Gurarda, 2019):
              .bg5.p-lg-5.p-4.mb-4
                h3.mb-0.text-center Eficiencia de la costura (%) = (Fc / Fm) × 100
              p.mb-4 En la fórmula, #[b Fc] es la fuerza de rotura del material con costura y #[b Fm] la fuerza de rotura del mismo material sin costura, ambas en newtons (N) y obtenidas con el mismo método de ensayo y en la misma dirección del tejido. El indicador muestra qué proporción de la resistencia del material conserva la unión. Gurarda (2019) informa que en la literatura son frecuentes eficiencias entre el 60 % y el 80 %, y que valores inferiores al 80 % pueden indicar que el proceso de costura ha dañado el material.
              p.mb-4 #[b Ejemplo:] una probeta de tejido plano sin costura rompe a 400 N y una probeta del mismo tejido con costura rompe a 300 N. La eficiencia es (300 / 400) × 100 = 75 %. La unión conserva tres cuartas partes de la resistencia del material. El dato no indica por sí solo si la costura es aceptable, porque el límite de aceptación depende de la especificación del producto y del uso previsto. Si el valor resulta bajo, la revisión se dirige a la aguja, la densidad de puntada, el hilo y el tipo de costura. Los resultados no son comparables si las probetas se cortan en direcciones distintas del tejido o se ensayan con métodos diferentes.
              .cajon.color-acento-contenido.p-4.mb-0
                p.mb-0 #[b Límite de interpretación:] una eficiencia de costura alta no garantiza una prenda adecuada. Una costura muy resistente pero poco extensible puede romperse en una prenda de punto sometida a estiramiento. Una costura correcta en resistencia puede ser rechazada por fruncido o por apariencia. Los parámetros se interpretan en conjunto y frente a la función de cada unión.
          .row.align-items-center(titulo="Parámetros de apariencia")
            .col-lg-12
              p.mb-0 La apariencia comprende la regularidad de la puntada, la alineación de las costuras, la ausencia de fruncido, la limpieza de hilos y la coincidencia de piezas en encuentros visibles, como hombros, costados y bolsillos. Su evaluación suele realizarse por comparación con la muestra aprobada o con escalas de referencia. Gurarda (2019) menciona el uso de escalas fotográficas de cinco grados para calificar el fruncido. Como la apreciación visual depende del observador, conviene que la empresa establezca condiciones de evaluación constantes de iluminación, distancia y posición de la prenda.
      .col-lg-4.d-none.d-lg-block
        img(src='@/assets/curso/tema4/7.png')


    separador 
    #t_4_3.titulo-segundo.mb-5
      h2 4.3 Verificación frente a la ficha técnica

    .row.justify-content-center.align-items-center(data-aos="fade-right").mb-5
      .col-lg-12
        .bloque-texto-g.color-terciario.p-3.p-lg-5.p-md-4
          .bloque-texto-g__img(
            :style="{'background-image': `url(${require_src('@/assets/curso/tema4/8.png')})`}"
          )
          .bloque-texto-g__texto.p-lg-5.p-4
            p.mb-0 Verificar la prenda frente a la ficha técnica consiste en comparar, punto por punto, lo producido con lo especificado y decidir si cada característica está conforme. La verificación no reemplaza el control durante las operaciones. Constituye la comprobación de que la suma de operaciones dio como resultado el producto descrito en el documento. Senanayake (2015) destaca que el paquete técnico permite la comunicación entre diseño y producción. Esa función solo se cumple si la producción contrasta sus resultados con lo que el paquete establece.

    .tit-doble--azul.mb-5(data-aos="fade-left")
      img.tit-doble__ico(:src="require_src('@/assets/curso/tema1/maquina.svg')")
      h3.mb-0 Aspectos que se verifican
    
    p.mb-4 La verificación abarca las medidas, la construcción, los materiales e insumos y la apariencia. La Tabla 18 relaciona cada aspecto con el elemento de comparación, el instrumento o método y la evidencia que deja.

    .row.justify-content-center.align-items-center.mb-5
      .col-lg-12
        .titulo-sexto.mb-4
          h5 Tabla 18.
          | Aspectos de verificación de la prenda ensamblada frente a la ficha técnica
        .tabla-a.tab18.mb-0
          table
            thead
              tr
                th Aspecto
                th Elemento de comparación
                th Instrumento o método
                th Evidencia
            tbody
              tr
                td Medidas
                td Valor especificado y tolerancia por talla y punto de medida.
                td Cinta métrica sobre la prenda extendida sin tensión.
                td Registro de medidas por talla con indicación de conformidad.
              tr
                td Construcción
                td Puntada, costura, densidad, márgenes y anchos especificados.
                td Observación de la costura, conteo de puntadas y medición con regla.
                td Registro de cada unión verificada.
              tr
                td Materiales e insumos
                td Referencias de tela, hilo, entretela, cierres y etiquetas.
                td Comparación con la ficha y con las muestras de insumos aprobadas.
                td Confirmación de referencias y colores por lote.
              tr
                td Ubicación de detalles
                td Distancias de bolsillos, etiquetas, ojales y estampados a puntos de referencia.
                td Medición desde el punto de referencia indicado en la ficha.
                td Registro de ubicaciones medidas.
              tr
                td Apariencia
                td Muestra aprobada y criterios de apariencia de la empresa.
                td Comparación visual en condiciones constantes de evaluación.
                td Observaciones registradas sobre la prenda.

    .tit-doble--azul.mb-5(data-aos="fade-left")
      img.tit-doble__ico(:src="require_src('@/assets/curso/tema1/maquina.svg')")
      h3.mb-0 Verificación dimensional

    p.mb-4 La verificación de medidas compara cada medida real con su valor especificado y establece si la diferencia se encuentra dentro de la tolerancia:

    .row.align-items-start.mb-4.mb-lg-5
      .col-lg-7.mb-4.mb-lg-0
        .cuadro-formula.mb-3(data-aos="fade-right")
          .cuadro-formula__eq
            p.mb-0 #[i D] = #[i Mr] - #[i me]
          .cuadro-formula__cond
            p.mb-0 #[b Condición de conformidad: |D| ≤ T]
        p.mb-0 En las expresiones, #[b D] es la desviación en centímetros, #[b Mr] la medida real tomada sobre la prenda, #[b Me] la medida especificada en la ficha técnica para esa talla y ese punto de medida, y #[b T] la tolerancia admitida en centímetros. El signo de #[b D] indica si la prenda resultó mayor o menor de lo especificado. Su valor absoluto se compara con la tolerancia. Si la ficha establece tolerancias distintas por exceso y por defecto, la comparación se hace con el límite que corresponda al signo de la desviación.
      .col-lg-5(data-aos="fade-left").d-none.d-lg-block
        img.img-fluid.d-block(src='@/assets/curso/tema4/9.png')

    .row.justify-content-center.align-items-center.mb-5
      .col-lg-12
        .titulo-sexto.mb-4
          h5 Tabla 19.
          | Ejemplo de verificación dimensional de una camiseta talla M
        .tabla-a.tab19.mb-0
          table
            thead
              tr
                th Punto de medida
                th Medida especificada (cm)
                th Tolerancia (cm)
                th Medida real (cm)
                th Desviación (cm)
                th Resultado
            tbody
              tr
                td Ancho de pecho
                td 52,0 cm
                td ± 1,0 cm
                td 51,5 cm
                td - 0,5 cm
                td Conforme
              tr
                td Largo total
                td 70,0 cm
                td ± 1,0 cm
                td 71,4 cm
                td + 1,4 cm
                td No conforme
              tr
                td Largo de manga
                td 20,0 cm
                td ± 0,5 cm
                td 20,3 cm
                td + 0,3 cm
                td Conforme
              tr
                td Ancho de cuello
                td 18,0 cm
                td ± 0,5 cm
                td 18,4 cm
                td + 0,4 cm
                td Conforme

    .row.justify-content-center.align-items-center.mb-5(data-aos="fade-right")
      .col-lg-5.d-none.d-lg-block
        img(src='@/assets/curso/tema4/10.png')
      .col-lg-7
        p.mb-4 En el ejemplo, el largo total excede la tolerancia en 0,4 cm, mientras que las demás medidas están conformes. La desviación no indica por sí sola su origen. Puede provenir del patrón, del corte, de un dobladillo de bajo más angosto que el especificado o, en tejido de punto, del estiramiento del material durante el ensamble. La investigación de la causa empieza por la operación que define esa medida. En este caso, la primera revisión corresponde a la operación de bajo, porque su ancho determina el largo final.
        .cajon.color-acento-cont.p-4.mb-0
          p.mb-0.mt-lg-2.mb-lg-2.mx-lg-2 #[b Error frecuente:] medir la prenda de punto mientras se sostiene o se estira para ubicarla sobre la mesa. El material se alarga con facilidad y la medida resulta mayor que la real. La prenda se extiende sin tensión sobre una superficie plana y se deja reposar antes de medir.

    .tit-doble--azul.mb-5(data-aos="fade-left")
      img.tit-doble__ico(:src="require_src('@/assets/curso/tema1/maquina.svg')")
      h3.mb-0 Verificación de la construcción y de los insumos

    .row.justify-content-center.align-items-center.mb-5
      .col-lg-9
        p.mb-4 La verificación de la construcción recorre cada unión indicada en la ficha técnica. Para cada una, comprueba la puntada y la costura empleadas, la densidad de puntada, el margen y el ancho. La verificación de insumos, por su parte, confirma que las referencias y los colores de hilo, entretela, cierres y etiquetas corresponden a los especificados para el lote. En prendas con variantes de color, esta comprobación evita errores frecuentes como el uso de hilo de un color distinto en una costura visible o de etiquetas de talla que no corresponden a la prenda.
        .tit-doble--azul.mb-5(data-aos="fade-left")
          img.tit-doble__ico(:src="require_src('@/assets/curso/tema1/maquina.svg')")
          h3.mb-0 Tratamiento de las diferencias
        p.mb-0 Cuando la verificación encuentra una característica no conforme, la diferencia se registra con precisión: punto de medida o unión afectada, valor especificado, valor encontrado y cantidad de unidades involucradas. El registro permite remitir el hallazgo a la operación que lo origina y comprobar después que la corrección fue eficaz. Si la diferencia proviene de una ambigüedad o de un error de la propia ficha técnica, la decisión no corresponde al área de confección. Se consulta con el responsable del producto y el documento se actualiza, para que las prendas siguientes se verifiquen frente a una especificación correcta.
      .col-lg-3.d-none.d-lg-block
        img(src='@/assets/curso/tema4/11.png')

    .row.justify-content-center.align-items-start.mb-0(data-aos="fade-right")
      .col-lg-5.d-none.d-lg-block
        img(src='@/assets/curso/tema4/12.png')
      .col-lg-7
        .cajon.color-acento-b.p-4.mb-0
          p.mb-0.mt-lg-2.mb-lg-2.mx-lg-2 #[b Verificación necesaria:] antes de comparar la prenda con la ficha técnica, se confirma que la ficha utilizada sea la versión vigente para la referencia y el lote. Una verificación rigurosa frente a un documento desactualizado conduce a aceptar prendas que no cumplen o a rechazar prendas conformes.


</template>

<script>
export default {
  name: 'Tema4',
  data: () => ({
    // variables de vue
  }),
}
</script>

<style lang="sass"></style>
