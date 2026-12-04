<template lang="pug">
.curso-main-container.pb-3
  BannerInterno
  .container.tarjeta.tarjeta--blanca.p-4.p-md-5.mb-5
    .titulo-principal.color-acento-contenido
      .titulo-principal__numero
        span 1
      h1 Requerimientos técnicos del ensamble
      
    .row.justify-content-center.align-items-center.mb-0(data-aos="fade-right")
      .col-lg-5.d-none.d-lg-block
        img(src='@/assets/curso/tema1/1.png')
      .col-lg-7
        p.mb-4 El ensamble industrial convierte un conjunto de piezas cortadas en una prenda con forma, resistencia y apariencia definidas. Para lograrlo, cada unión debe ejecutarse con una puntada, un tipo de costura, un hilo, una aguja y una máquina compatibles entre sí y con el material. Tyler (2008) ubica la costura en el centro del proceso de fabricación de prendas. Allí convergen las propiedades del material, la capacidad de la maquinaria y la destreza del operario, de modo que una falla en cualquiera de esos factores se refleja en el producto. Colovic (2015) añade que la costura es el elemento estructural básico de la prenda y que su selección condiciona tanto el aspecto como el desempeño durante el uso.
        .bg1.p-4.mb-0 
          p.mb-0.mt-lg-3.mb-lg-2 Antes de iniciar la producción, el área de confección necesita resolver cuatro condiciones previas. La primera es compartir un vocabulario técnico sin ambigüedades. La segunda es disponer de documentos que establezcan qué se construye y con qué exigencias. La tercera es contar con materiales e insumos acordes con esas exigencias, y la cuarta, tener máquinas y aditamentos preparados para reproducir la especificación desde la primera unidad. Estas condiciones sustentan los dos resultados de aprendizaje vinculados: el desarrollo de prendas en tejido plano según la ficha técnica y la estructuración del ensamble en tejido de punto según especificaciones y parámetros de calidad.


    separador 
    #t_1_1.titulo-segundo.mb-5
      h2 1.1 Terminología y documentación de confección
    
    p.mb-lg-5.mb-4 una planta de confección, la instrucción «pegar el bolsillo con doble pespunte» moviliza decisiones sobre máquina, aguja, distancia entre hileras, densidad de puntada y posición. Si quien emite la instrucción y quien la ejecuta interpretan los términos de manera distinta, el error se reproduce en todo el lote. Por esa razón, la terminología técnica funciona como un instrumento de control y no como un repertorio de palabras.

    .row.justify-content-center.align-items-center.mb-5
      .col-lg-5
        p.mb-lg-0.mb-4 Dos conceptos se confunden con frecuencia: puntada y costura. La norma ISO 4915 define la puntada como la unidad de conformación que resulta de uno o más hilos que se entrelazan, se enlazan entre sí o atraviesan el material (International Organization for Standardization [ISO], 1991a). La costura, en cambio, es la unión o el acabado obtenido mediante una sucesión de puntadas aplicada sobre una o varias capas de material. Su configuración se describe por la manera en que se disponen las piezas en la sección transversal (ISO, 1991b). En términos prácticos, la puntada describe cómo se forma el hilo, y la costura describe cómo quedan dispuestas las telas. Una misma puntada de seguridad puede producir costuras distintas, y una misma costura sobrepuesta puede ejecutarse con diferentes clases de puntada.
      .col-lg-3.d-none.d-lg-block
        img(src='@/assets/curso/tema1/2.svg')
      .col-lg-4
        img.img-t.mb-2.d-none.d-lg-block(src='@/assets/curso/tema1/3.svg')
        p.mb-0 Colovic (2015) explica que la puntada se forma por tres mecanismos de interacción del hilo: el entrelazado entre hilos distintos, el enlazado de un bucle a través de otro bucle de un hilo diferente y el autoenlazado, en el que el bucle pasa a través de otro formado por el mismo hilo. Esta distinción tiene consecuencias productivas. Las puntadas de pespunte, formadas por entrelazado, son estables y difíciles de destejer, mientras que las cadenetas, basadas en bucles, ofrecen mayor extensibilidad, pero pueden deshacerse si un extremo queda sin asegurar (Tyler, 2008).

    .row.justify-content-center.align-items-center.mb-5(data-aos="fade-left")
      .col-lg-12
        .titulo-sexto.mb-4
          h5 Tabla 1.
          | Términos técnicos de uso frecuente en las instrucciones de ensamble
        .tabla-a.tab1.mb-0
          table
            thead
              tr
                th Término
                th Significado técnico
                th Manifestación en la prenda
            tbody
              tr
                td Puntada
                td Unidad de conformación del hilo que se repite a lo largo de la costura.
                td Cada pasada visible del hilo en la superficie del material.
              tr
                td Costura
                td Unión o acabado de una o varias capas de material mediante una sucesión de puntadas.
                td Unión de costados, cierre de entrepierna o dobladillo de bajo.
              tr
                td Pespunte
                td Costura de puntada de pespunte visible en el derecho, usada con función de unión, fijación o decoración.
                td Pespunte de canesú o de pinza.
              tr
                td Sobrepespunte
                td Hilera adicional de pespunte que fija márgenes o refuerza visualmente una costura previa.
                td Doble línea paralela en la entrepierna de un pantalón de dril.
              tr
                td Sobrehilado o fileteado
                td Puntada que envuelve el borde del material para impedir el deshilachado o para unir y rematar en una sola operación.
                td Borde interno de costados en camisas o costura de unión en camisetas.
              tr
                td Recubrimiento
                td Puntada que cubre el borde o la superficie con hilos que actúan en ambas caras del material.
                td Bajo de camiseta o unión plana en ropa interior.
              tr
                td Margen de costura
                td Distancia entre el borde cortado de la pieza y la línea de puntada.
                td Distancia indicada en el patrón para cerrar los costados.
              tr
                td Piquete o aplomo
                td Marca de corte que señala puntos de coincidencia entre piezas.
                td Encuentro de la manga con la sisa.
              tr
                td Presilla
                td Grupo concentrado de puntadas que refuerza un punto sometido a esfuerzo.
                td Extremos de bolsillos y pasadores.
              tr
                td Operación
                td Trabajo definido que se ejecuta sobre una o varias piezas en una máquina o puesto y que produce un cambio verificable en el producto.
                td Pegar etiqueta, cerrar hombros o hacer ojales.

    .row.justify-content-center.align-items-center.mb-5
      .col-lg-8
        .cajon.color-acento-contenido.p-4.mb-0(data-aos="fade-left")
          p.mb-0 #[b Límite de interpretación:] términos como pespunte, sobrepespunte, fileteado o collarín tienen variaciones regionales y empresariales. La equivalencia entre un término y una puntada concreta debe confirmarse con la designación normalizada o con la descripción de la ficha técnica. El nombre comercial de una máquina no es suficiente.

    .tit-doble--azul.mb-5(data-aos="fade-left")
      img.tit-doble__ico(:src="require_src('@/assets/curso/tema1/maquina.svg')")
      h3.mb-0 Procedimiento por operación
    
    .row.justify-content-center.align-items-center.mb-5(data-aos="fade-right")
      .col-lg-8
        .bg1.p-4.mb-4
          p.mb-0.mt-lg-2.mb-lg-1.mx-lg-3 La terminología adquiere utilidad productiva cuando se organiza en la descripción de cada operación. Un procedimiento por operación identifica qué piezas intervienen y en qué estado llegan, qué máquina, aguja, hilo y aditamento se emplean, qué puntada y qué costura se forman, cuáles son el margen, la posición y la densidad exigidos, y qué condición debe cumplir la pieza al salir del puesto. Glock y Kunz (2005) sostienen que el análisis del producto cosido exige describir con precisión los materiales, los métodos de construcción y las dimensiones del producto terminado, porque esa descripción hace evaluable la calidad.
        p.mb-0 Conviene diferenciar el procedimiento por operación de la secuencia de armado. El primero responde a cómo se ejecuta cada unión. La segunda establece el orden lógico en que las operaciones se encadenan para construir la prenda. Una descripción de operación correcta puede fracasar dentro de una secuencia mal ordenada, por ejemplo, cuando se sobrepespuntea un margen que una operación posterior debe abrir. Del mismo modo, una secuencia bien concebida no compensa operaciones descritas de forma ambigua.
      .col-lg-4.d-none.d-lg-block
        img(src='@/assets/curso/tema1/4.png')

    .tit-doble--azul.mb-5(data-aos="fade-left")
      img.tit-doble__ico(:src="require_src('@/assets/curso/tema1/maquina.svg')")
      h3.mb-0 Documentación técnica para el ensamble

    .row.justify-content-center.align-items-center(data-aos="fade-right").mb-5
      .col-lg-12
        .bloque-texto-g.color-terciario.p-3.p-lg-5.p-md-4
          .bloque-texto-g__img(
            :style="{'background-image': `url(${require_src('@/assets/curso/tema1/5.png')})`}"
          )
          .bloque-texto-g__texto.p-lg-5.p-4
            p.mb-0 La información que rige el ensamble no proviene de un único documento. Senanayake (2015) describe el paquete técnico del producto como el conjunto organizado de dibujos, especificaciones de materiales, detalles de construcción y medidas. Este paquete permite trasladar el diseño a la producción y comunicarlo a proveedores y plantas externas. Dentro de ese conjunto, Glock y Kunz (2005) diferencian los estándares de las especificaciones. Los estándares fijan niveles de calidad o desempeño aplicables a un grupo de productos. Las especificaciones traducen esos niveles en requisitos concretos y medibles para un producto determinado.

    .row.justify-content-center.align-items-center.mb-5(data-aos="fade-left")
      .col-lg-12
        .titulo-sexto.mb-4
          h5 Tabla 2.
          | Documentos que soportan la preparación del ensamble y su aporte técnico
        .tabla-a.tab2.mb-0
          table
            thead
              tr
                th Documento
                th Información relevante para el ensamble
                th Uso en la preparación
            tbody
              tr
                td Ficha técnica del producto
                td Dibujo plano, materiales e insumos, especificaciones de construcción, medidas y tolerancias.
                td Define qué puntada, costura, hilo y densidad corresponden a cada unión.
              tr
                td Orden de producción
                td Referencia, cantidades por talla y color, fecha de entrega y lote.
                td Determina volúmenes de insumos y combinaciones de color de hilo por lote.
              tr
                td Especificación de costura o de construcción
                td Designación de puntada y costura, margen, ancho, densidad y posición de cada unión.
                td Sirve de patrón de comparación durante la prueba de costura.
              tr
                td Muestra aprobada o de referencia
                td Resultado físico aceptado por el cliente o por el área de desarrollo.
                td Permite contrastar apariencia, ubicación de detalles y acabado.
              tr
                td Estándares de calidad de la empresa
                td Criterios generales de aceptación aplicables a familias de productos.
                td Orienta decisiones cuando la ficha no detalla un aspecto.
      
    .row.justify-content-center.align-items-center.mb-0(data-aos="fade-right")
      .col-lg-5.d-none.d-lg-block
        img(src='@/assets/curso/tema1/6.png')
      .col-lg-7
        p.mb-4 Cuando la muestra física y la ficha técnica discrepan, la empresa debe tener definido cuál documento prevalece y quién resuelve la diferencia. La práctica más segura consiste en no iniciar el ensamble hasta que la discrepancia quede aclarada y registrada. La muestra puede corresponder a una versión anterior del diseño, y la ficha puede contener errores de transcripción.
        .cajon.color-acento-contenido.p-4.mb-0(data-aos="fade-left")
          p.mb-0.mt-lg-3.mb-lg-2 #[b Error frecuente:] preparar la producción con base en la muestra física sin contrastarla con la versión vigente de la ficha técnica. Los cambios de última hora en insumos, densidad de puntada o tipo de costura suelen registrarse en el documento y no en la muestra, por lo que el lote completo puede quedar fuera de especificación.
    

    separador 
    #t_1_2.titulo-segundo.mb-5
      h2 1.2 Materiales, insumos y especificaciones de costura

    .row.justify-content-center.align-items-center.mb-5(data-aos="fade-right")
      .col-lg-7
        p.mb-3 El material principal condiciona casi todas las decisiones de ensamble. Tyler (2008) y Colovic (2015) coinciden en que la costura debe acompañar el comportamiento mecánico de la tela. Una unión que no puede extenderse en la misma medida que el material termina por romperse cuando la prenda se estira durante el uso. Por esta razón, el tejido plano, de baja extensibilidad en la dirección de los hilos, admite con regularidad puntadas de pespunte. El tejido de punto, en cambio, exige con frecuencia puntadas de cadeneta, sobrehilado o recubrimiento, que permiten mayor alargamiento de la costura.
        p.mb-0 El análisis detallado de fibras, estructuras de tejido y propiedades físicas de las telas corresponde al control de calidad de materiales. En el ensamble interesa una lectura operativa de esas propiedades: cuánto se estira el material, qué tan grueso resulta al superponer capas, si se deforma o se desliza durante el arrastre y si la aguja puede dañarlo al penetrar.
      .col-lg-5.d-none.d-lg-block
        img(src='@/assets/curso/tema1/7.png')

    .tit-doble--azul.mb-5(data-aos="fade-left")
      img.tit-doble__ico(:src="require_src('@/assets/curso/tema1/maquina.svg')")
      h3.mb-0 Hilo de coser

    .row.justify-content-center.align-items-center.mb-5(data-aos="fade-right")
      .col-lg-8
        p.mb-4 El hilo es el insumo que materializa la puntada. Jana (2015) lo trata junto con la aguja como un factor determinante del desempeño de costura, porque ambos deben ser compatibles con la máquina y con el material. Tyler (2008) distingue, entre otras, cuatro construcciones de hilo. Los hilos de fibra cortada se obtienen por hilatura de fibras discontinuas. Los de filamento continuo son lisos y de alta resistencia. Los de núcleo o core-spun combinan un alma de filamento con un recubrimiento de fibra. Los texturizados, por último, tienen un volumen que favorece la cobertura en puntadas de sobrehilado y recubrimiento.
        .bg3.p-4.mb-4
          p.mb-4 El grosor del hilo se expresa mediante su densidad lineal. El sistema tex, establecido en ISO 1144, es el sistema universal recomendado para expresar esta magnitud (ISO, 2016), y su unidad básica es el tex:
          p.mb-0 #[b Tex = (1000 × m) / L]
        .row.g-0.align-items-center.mb-0
          .col-lg-auto.d-none.d-lg-block
            img.img-t.d-block(src='@/assets/curso/tema1/8.svg')
          .col.ps-lg-3
            p.mb-0 En la fórmula, m es la masa de una muestra de hilo expresada en gramos y #[b L], su longitud en metros. El resultado se expresa en tex, equivalente a gramos por cada 1000 metros. Un valor más alto indica un hilo más grueso. La fórmula se aplica a muestras de longitud conocida medidas en condiciones de laboratorio controladas, porque la humedad modifica la masa.
      .col-lg-4.d-none.d-lg-block
        img(src='@/assets/curso/tema1/9.png')

    .row.justify-content-center.align-items-center.mb-5(data-aos="fade-right")
      .col-lg-5.d-none.d-lg-block
        img(src='@/assets/curso/tema1/10.png')
      .col-lg-7
        p.mb-3 #[b Ejemplo:] si 50 m de un hilo pesan 1,35 g, su densidad lineal es (1000 × 1,35) / 50 = 27 tex. Es decir, 1000 m de ese hilo pesarían 27 g. El dato permite comparar hilos de distintos proveedores sobre una base común. No informa, sin embargo, sobre resistencia, elongación ni comportamiento en la máquina, que dependen de la fibra y de la construcción.
        p.mb-0 En la práctica comercial, muchos hilos se identifican mediante números de referencia propios de cada fabricante. Esos números no siempre equivalen de forma directa entre marcas. Por ello, la equivalencia debe comprobarse en la ficha técnica del proveedor antes de sustituir un hilo especificado.

    .tit-doble--azul.mb-5(data-aos="fade-left")
      img.tit-doble__ico(:src="require_src('@/assets/curso/tema1/maquina.svg')")
      h3.mb-0 Insumos de soporte, cierre y acabado

    .row.justify-content-center.align-items-center.mb-5(data-aos="fade-left")
      .col-lg-12
        .bloque-texto-g.bloque-texto-g--inverso.color-secundario.p-4.p-lg-5.mb-0
          .bloque-texto-g__img(
            :style="{'background-image': `url(${require_src('@/assets/curso/tema1/11.png')})`}"
          )
          .bloque-texto-g__texto.p-lg-5.p-4
            p.mb-0 Chatterjee et al. (2015) clasifican los insumos de la prenda en tres grupos. Los materiales de soporte incluyen entretelas, forros y refuerzos. Los cierres comprenden cremalleras, botones, broches y sistemas de gancho y bucle. El tercer grupo reúne los adornos y elementos de identificación, como etiquetas, cintas y apliques. Los mismos autores señalan que estos componentes deben evaluarse en su calidad con el mismo rigor que la tela, porque su falla compromete la prenda completa, aunque represente una fracción menor del costo. 

    .row.justify-content-center.align-items-center.mb-5(data-aos="fade-left")
      .col-lg-12
        .titulo-sexto.mb-4
          h5 Tabla 3.
          | Criterios de selección y verificación de insumos previos al ensamble
        .tabla-a.tab3.mb-0
          table
            thead
              tr
                th Insumo
                th Función en la prenda
                th Variables de selección
                th Verificación previa al ensamble
            tbody
              tr
                td Hilo de coser
                td Formar la puntada y transmitir esfuerzos en la costura.
                td Construcción, fibra, densidad lineal, color y compatibilidad con la aguja.
                td Confirmar referencia, color por lote y paso suave por el ojo de la aguja.
              tr
                td Entretela
                td Dar estabilidad, cuerpo o soporte a zonas específicas.
                td Fusionable o cosida, peso, compatibilidad con la tela y condiciones de fijado.
                td Comprobar adherencia y apariencia en una muestra del mismo material.
              tr
                td Cremallera
                td Permitir apertura y cierre de la prenda.
                td Tipo de diente, longitud, tipo de deslizador y peso del material.
                td Revisar longitud frente a la especificación y funcionamiento del deslizador.
              tr
                td Botones y broches
                td Cerrar o sujetar partes de la prenda.
                td Tamaño, número de agujeros o tipo de fijación, material y seguridad de sujeción.
                td Comparar tamaño con el ojal especificado y verificar la referencia de color.
              tr
                td Elástico
                td Ajustar zonas de la prenda manteniendo recuperación.
                td Ancho, construcción y capacidad de recuperación.
                td Confirmar ancho frente al aditamento o guía disponible.

    .row.justify-content-center.align-items-center.mb-5
      .col-lg-8
        .cajon.color-acento-contenido.p-4.mb-0(data-aos="fade-left")
          p.mb-0 #[b Criterio técnico:] la compatibilidad de un insumo se valida en conjunto y no de forma aislada. Una cremallera correcta en longitud puede resultar inadecuada si su cinta no admite la puntada especificada. Un hilo correcto en color puede fallar si su grosor no corresponde a la aguja asignada. Por esa razón, la prueba de costura con los insumos reales precede a la liberación del lote.

    .row.g-0.align-items-stretch.mb-5
      .col-auto.foto-pc(data-aos="fade-right")
        img.img-t.d-block(src='@/assets/curso/tema1/12.png')
      .col(data-aos="fade-left")
        .bg2.h-100.d-flex.flex-column.justify-content-center.p-4
          .tit-doble--azul.mb-5.mx-lg-2
            img.tit-doble__ico(:src="require_src('@/assets/curso/tema1/maquinaa.svg')")
            h3.mb-0 Especificaciones de costura
          p.mb-0.mx-lg-2 Una especificación de costura reúne los parámetros que definen cómo debe quedar cada unión. Incluye la clase y el tipo de puntada, la clase y el tipo de costura, la densidad de puntada, el hilo y la aguja, el margen, el ancho o la distancia entre hileras y, cuando corresponde, la tolerancia admitida. La norma ASTM D6193 identifica la categoría, la formación y el propósito general de los tipos de puntada y de costura. También incorpora recomendaciones de ensamble y señala que la densidad de puntada influye en la resistencia, la elasticidad, la durabilidad y la seguridad de la costura (ASTM International, 2025).

    .row.justify-content-center.align-items-center.mb-5(data-aos="fade-left")
      .col-lg-12
        AcordionA.activ(tipo="a" clase-tarjeta="tarjeta tarjeta--azull").mb-0
          .row.justify-content-center.align-items-center(titulo="Clases de puntada")
            .col-lg-11
              .row.justify-content-center.align-items-center.mb-0
                .col-lg-12
                  p.mb-4 La ISO 4915 clasifica e ilustra las puntadas empleadas en costuras a mano y a máquina, y les asigna una designación numérica de tres cifras (ISO, 1991a). La primera cifra indica la clase. Colovic (2015) agrupa estas puntadas en seis clases, que la Tabla 4 relaciona con su comportamiento y su aplicación habitual.
                  .titulo-sexto.mb-4
                    h5 Tabla 4.
                    | Clases de puntada según ISO 4915 y su relación con el ensamble
                  .tabla-a.tab4.mb-4
                    table
                      thead
                        tr
                          th Clase
                          th Denominación
                          th Comportamiento técnico
                          th Aplicación habitual
                      tbody.bgw
                        tr
                          td 100
                          td Puntadas de cadeneta simple.
                          td Se forman con un solo hilo autoenlazado y se deshacen con facilidad desde el extremo final.
                          td Hilvanes y uniones temporales.
                        tr
                          td 200
                          td Puntadas originadas como puntadas a mano.
                          td Imitan el trabajo manual con un hilo que atraviesa el material.
                          td Acabados de alta gama y pespuntes decorativos.
                        tr
                          td 300
                          td Puntadas de pespunte.
                          td Se forman por entrelazado de hilo de aguja e hilo de bobina, con apariencia igual en ambas caras en el tipo 301.
                          td Uniones, pespuntes y sobrepespuntes en tejido plano.
                        tr
                          td 400
                          td Puntadas de cadeneta de varios hilos.
                          td Combinan hilos de aguja e hilos de áncora o looper y ofrecen mayor extensibilidad que el pespunte.
                          td Cierres largos como entrepiernas y costados de pantalón.
                        tr
                          td 500
                          td Puntadas de sobrehilado.
                          td Envuelven el borde del material y combinan unión y acabado en algunos tipos.
                          td Fileteado de bordes y unión de costuras en tejido de punto.
                        tr
                          td 600
                          td Puntadas de recubrimiento.
                          td Cubren el material por ambas caras con hilos de aguja, de áncora y de recubrimiento.
                          td Bajos de camisetas y uniones planas en prendas de punto.
                  p.mb-0 La designación completa permite diferenciar variantes dentro de una misma clase. Por ejemplo, el tipo 301 corresponde al pespunte recto de una aguja. El 401 es la cadeneta de dos hilos, y el 504 y el 514 son sobrehilados de tres y de cuatro hilos. La combinación 401 más 504 se conoce como puntada de seguridad y se identifica en la industria como 516 (Tyler, 2008).
          .row.justify-content-center.align-items-center(titulo="Clases de costura")
            .col-lg-11
              .row.justify-content-center.align-items-center.mb-0
                .col-lg-12
                  p.mb-4 La ISO 4916 clasifica las costuras según la disposición de los materiales en su sección transversal y debe utilizarse junto con la ISO 4915 (ISO, 1991b). Su designación consta de cinco cifras, escritas habitualmente en la forma 1.01.01. La primera cifra indica la clase. La segunda y la tercera describen la disposición de los materiales, y las dos últimas, la ubicación de las penetraciones de la aguja. La norma ASTM D6193 emplea un sistema propio de códigos alfabéticos para clasificar las costuras (ASTM International, 2025). La Tabla 5 presenta las ocho clases de la ISO 4916.
                  .titulo-sexto.mb-4
                    h5 Tabla 5.
                    | Clases de costura según ISO 4916
                  .tabla-a.tab5.mb-4
                    table
                      thead
                        tr
                          th Clase
                          th Denominación
                          th Disposición de los materiales
                          th Ejemplo de uso
                      tbody.bgw
                        tr
                          td 1
                          td Costuras sobrepuestas
                          td Dos o más piezas superpuestas con sus bordes del mismo lado.
                          td Cierre de costados y hombros.
                        tr
                          td 2
                          td Costuras solapadas.
                          td Piezas superpuestas con los bordes en lados opuestos.
                          td Costuras cargadas en prendas de dril.
                        tr
                          td 3
                          td Costuras ribeteadas.
                          td Un material envuelve el borde de otro.
                          td Ribete de escote o sisa.
                        tr
                          td 4
                          td Costuras planas.
                          td Bordes enfrentados sin superposición y unidos con puntadas que los cubren.
                          td Uniones planas en ropa interior y deportiva.
                        tr
                          td 5
                          td Pespuntes decorativos.
                          td Puntadas aplicadas sobre una o varias capas sin unir bordes.
                          td Pespuntes ornamentales y alforzas.
                        tr
                          td 6
                          td Acabado de bordes.
                          td Tratamiento del borde de una sola pieza.
                          td Dobladillos y fileteado de bordes.
                        tr
                          td 7
                          td Fijación de elementos.
                          td Unión de componentes independientes al borde de una pieza.
                          td Pegado de elástico o de cinta en un borde.
                        tr
                          td 8
                          td Construcciones de una sola pieza.
                          td Una pieza de material que se dobla y se cose sobre sí misma.
                          td Pasadores y tirillas.
                  p.mb-0 #[b Límite de interpretación:] la clase de costura no determina por sí sola la máquina ni la puntada. Una costura sobrepuesta de clase 1 puede ejecutarse con pespunte 301, con cadeneta 401 o con sobrehilado 514. La decisión depende del material, de la función de la unión y de la especificación del cliente.

    .tit-doble--azul.mb-5(data-aos="fade-left")
      img.tit-doble__ico(:src="require_src('@/assets/curso/tema1/maquina.svg')")
      h3.mb-0 Densidad de puntada
    
    .row.justify-content-center.align-items-center.mb-4(data-aos="fade-right")
      .col-lg-8
        p.mb-4 La densidad de puntada expresa cuántas puntadas se forman en una longitud determinada de costura. En el sector se expresa con frecuencia en puntadas por pulgada (PPP). Milosavljevic et al. (2025) encontraron que la resistencia de la costura aumentó con la densidad de puntada en las telas de algodón evaluadas, junto con la densidad y el grosor de los hilos de trama. Ese resultado no autoriza a elevar la densidad sin límite. ASTM International (2025) advierte que este parámetro debe determinarse cuidadosamente según el material, porque también interviene en la elasticidad y la durabilidad de la costura. El control operativo de la densidad durante la producción se desarrolla en el apartado 2.3. Aquí interesa su lectura como parte de la especificación.
        .bg3.p-3.mb-lg-3.mb-4
          p.mb-4 Muchas máquinas electrónicas se programan en milímetros de longitud de puntada, mientras que la ficha técnica puede expresar la exigencia en PPP. La conversión se realiza así:
          p.mb-0 #[b L = 25,4 / PPP]
          p.mb-0 #[b ppc = PPP / 2,54]
        .row.g-0.align-items-center.mb-0
          .col-lg-auto.d-none.d-lg-block
            img.img-t(src='@/assets/curso/tema1/13.svg')
          .col.ps-lg-3
            p.mb-0 En las fórmulas, #[b L] es la longitud nominal de puntada en milímetros, #[b PPP] el número de puntadas por pulgada, #[b ppc] el número de puntadas por centímetro, 25,4 el número de milímetros de una pulgada y 2,54 el número de centímetros de una pulgada.
      .col-lg-4.d-none.d-lg-block
        img(src='@/assets/curso/tema1/14.png')
    
    p.mb-5 #[b Ejemplo:] una ficha que especifica 12 PPP corresponde a una longitud nominal de 25,4 / 12 ≈ 2,12 mm y a unas 12 / 2,54 ≈ 4,7 puntadas por centímetro. En una máquina cuyo regulador avanza en fracciones de milímetro, el ajuste inicial se ubicaría en el valor más próximo a 2,1 mm. Ese ajuste se confirma luego sobre una muestra cosida con el material real.

    .row.justify-content-center.align-items-center.mb-0(data-aos="fade-right")
      .col-lg-5.d-none.d-lg-block
        img(src='@/assets/curso/tema1/15.png')
      .col-lg-7
        p.mb-4 La conversión ofrece un valor nominal y no un resultado garantizado. La longitud efectiva de la puntada puede diferir del ajuste por varias razones: el encogimiento o la extensión del material durante el arrastre, el número de capas, el grosor de las costuras que se cruzan y el tipo de transporte de la máquina. Por esa razón, la verificación se realiza contando puntadas en la costura terminada y no leyendo el regulador. Tampoco debe confundirse el valor convertido con una tolerancia. Si la ficha no indica un rango aceptable, el rango corresponde al cliente o a los estándares de la empresa y no puede deducirse de la fórmula.
        .cajon.color-acento-contenido.p-4.mb-0(data-aos="fade-left")
          p.mb-0 #[b Diferencia entre requisito y recomendación:] un requisito es lo que la ficha técnica o el cliente exige y se verifica en la prenda, por ejemplo 12 PPP en el cierre de costados. Una recomendación es una orientación técnica general que ayuda a decidir cuando el documento no establece el dato, como las recomendaciones de ensamble de ASTM D6193. Ninguna recomendación sustituye un requisito explícito del documento técnico.


    separador 
    #t_1_3.titulo-segundo.mb-5
      h2 1.3 Maquinaria, aditamentos y alistamiento

    .row.align-items-center.mb-5
      .col-lg-1.d-none.d-lg-block
        img.img-t(src='@/assets/curso/tema1/16.svg')
      .col-lg-11
        p.mb-0 La maquinaria de confección se clasifica de manera útil a partir de la puntada que forma, porque esa puntada es la que exige la especificación. Tyler (2008) organiza la maquinaria de costura alrededor de los tipos de puntada y de las operaciones que resuelven. Jana (2015) complementa esa organización con dos variables de diseño que inciden en la selección: el tipo de base y el tipo de transporte. A las máquinas de puntada continua se suman las de ciclo, que ejecutan automáticamente un patrón de puntadas de longitud y forma definidas, como los ojales, la fijación de botones o las presillas (Jana, 2015).
    
    .row.justify-content-center.align-items-center.mb-5
      .col-lg-12
        .titulo-sexto.mb-4
          h5 Tabla 6.
          | Familias de máquinas de confección, puntadas asociadas y operaciones frecuentes
        .tabla-a.tab6.mb-0
          table
            thead
              tr
                th Máquina
                th Puntada que produce
                th Operaciones frecuentes
            tbody
              tr
                td Plana de una aguja
                td Pespunte de clase 300, habitualmente tipo 301.
                td Uniones, pespuntes, pegado de cuellos, puños y bolsillos en tejido plano.
              tr
                td Plana de dos agujas
                td Dos hileras paralelas de pespunte.
                td Sobrepespuntes paralelos y pegado de cintas.
              tr
                td Fileteadora
                td Sobrehilado de clase 500 en sus variantes de tres, cuatro o cinco hilos.
                td Acabado de bordes en tejido plano y unión de piezas en tejido de punto.
              tr
                td Recubridora o collarín
                td Recubrimiento de clase 600.
                td Bajos, ribetes y uniones planas en prendas de punto.
              tr
                td Cerradora de codo
                td Cadeneta de clase 400 sobre una base de brazo.
                td Cierre de costuras tubulares como entrepiernas y costados de pantalón.
              tr
                td Pretinadora
                td Cadeneta de varias agujas con aditamento envolvente.
                td Pegado de pretinas y elásticos en cintura.
              tr
                td Ojaladora, botonadora y presilladora
                td Patrones de ciclo de longitud y forma definidas.
                td Ojales, fijación de botones y refuerzos en puntos de esfuerzo.

    .tit-doble--azul.mb-5(data-aos="fade-left")
      img.tit-doble__ico(:src="require_src('@/assets/curso/tema1/maquina.svg')")
      h3.mb-0 Tipo de base y tipo de transporte como criterios de selección

    .row.justify-content-center.align-items-end.mb-5
      .col-lg-4
        .bg1.p-4.mb-lg-0.mb-4
          p.mb-0.mt-lg-3.mb-lg-2 La base de la máquina determina cómo puede manipularse la pieza durante la costura. Jana (2015) describe varias configuraciones. La base plana se emplea en la mayoría de las uniones, la de cilindro facilita el trabajo en zonas tubulares como puños y bocamangas, y la de columna permite acceder a piezas con relieve. La de brazo con alimentación hacia afuera, propia de la cerradora de codo, permite cerrar costuras de piezas ya tubulares sin desarmarlas. Cuando la operación se asigna a una máquina con base inadecuada, el operario debe compensar con manipulaciones adicionales que afectan la regularidad de la costura y el tiempo de la operación.
      .col-lg-3.d-none.d-lg-block
        img(src='@/assets/curso/tema1/17.png')
      .col-lg-5
        img.img-t.mb-4.d-none.d-lg-block(src='@/assets/curso/tema1/18.svg')
        p.mb-0 El tipo de transporte también es un criterio de selección. Jana (2015) diferencia el transporte por dientes inferiores, el transporte diferencial, el transporte con aguja y los sistemas de transporte superior e inferior combinados, y señala que la elección del transporte influye en la consistencia de la calidad. La relación es directa en tejido de punto: el transporte diferencial permite compensar la tendencia del material a estirarse o fruncirse durante el arrastre. En tejido plano de varias capas, los sistemas de transporte combinado reducen el desplazamiento relativo entre capas. El funcionamiento interno de estos mecanismos y su calibración son objeto de procedimientos técnicos de mantenimiento. En el ensamble interesa reconocer qué transporte exige la operación.

    .tit-doble--azul.mb-5(data-aos="fade-left")
      img.tit-doble__ico(:src="require_src('@/assets/curso/tema1/maquina.svg')")
      h3.mb-0 Aditamentos

    p.mb-5 Los aditamentos son dispositivos que se instalan en la máquina para guiar, doblar, posicionar o alimentar el material de forma controlada. Jana (2015) informa que el operario de costura dedica solo cerca de una cuarta parte de su tiempo a coser. El resto se destina a manipular, alinear, doblar y marcar un material flexible. Los aditamentos actúan precisamente sobre ese tiempo de manipulación: lo reducen y disminuyen la dependencia de la habilidad individual para lograr resultados uniformes.

    .row.justify-content-center.align-items-center.mb-5(data-aos="fade-right")
      .col-lg-5.d-none.d-lg-block
        img(src='@/assets/curso/tema1/19.png')
      .col-lg-7
        p.mb-4 Entre los aditamentos de uso frecuente se encuentran los dobladilladores, que forman el doblez del borde antes de la puntada, y los ribeteadores, que doblan y envuelven una cinta alrededor del borde. También se emplean las guías de borde, que mantienen constante la distancia entre la puntada y el filo, y los prensatelas especiales, adaptados a operaciones como pegar cremalleras o pespuntear a una distancia fija (Jana, 2015; Tyler, 2008). Su selección depende del ancho especificado para el dobladillo o el ribete, del grosor y del número de capas del material, y de la compatibilidad de montaje con la máquina asignada.
        .cajon.color-acento-b.p-4.mb-0(data-aos="fade-left")
          p.mb-0.mt-lg-2.mb-lg-2 #[b Criterio técnico:] el ancho de un aditamento debe corresponder al ancho terminado que exige la especificación y no al ancho de la cinta o del borde sin doblar. Un ribeteador concebido para un ribete terminado de cierto ancho no produce el mismo resultado con una cinta de ancho distinto, aunque la diferencia parezca menor.


    .tit-doble--azul.mb-5(data-aos="fade-left")
      img.tit-doble__ico(:src="require_src('@/assets/curso/tema1/maquina.svg')")
      h3.mb-0 Selección de la aguja

    .row.justify-content-center.align-items-center.mb-5(data-aos="fade-right")
      .col-lg-8
        p.mb-4 La aguja es el elemento que más directamente vincula la máquina, el hilo y el material. Groz-Beckert (2015), fabricante de agujas industriales, propone seleccionarla a partir de tres criterios. El primero es el sistema, determinado por la máquina y la operación. El segundo es el grosor, para el cual recomienda utilizar la aguja más delgada que todavía resulte suficientemente robusta para la tarea. El tercero es la forma de la punta, elegida según el tipo de material y de costura. El mismo fabricante describe una prueba de costura para confirmar el grosor. Si al someter la muestra a una ligera tracción y cizalla aparecen pequeños daños junto a la costura, se prueba el grosor inmediatamente inferior hasta que el daño desaparezca. Indica, además, que el hilo debe deslizarse sin dificultad por el ojo de la aguja. Un hilo demasiado grueso para la aguja favorece la rotura del hilo y las puntadas saltadas.
        .bg4.p-4
          p.mb-0 En tejido de punto, las puntas de bola desplazan los hilos del tejido en lugar de cortarlos. Así reducen el riesgo de perforaciones en los bucles, mientras que las puntas redondas se emplean en costuras rectas de pespunte sobre tejido plano (Groz-Beckert, 2015). La designación exacta de cada punta y su correspondencia con un material concreto deben consultarse en la información técnica del fabricante de la aguja utilizada, ya que las denominaciones no son uniformes entre marcas.
      .col-lg-4.d-none.d-lg-block
        img(src='@/assets/curso/tema1/20.png')

    .tit-doble--azul.mb-5(data-aos="fade-left")
      img.tit-doble__ico(:src="require_src('@/assets/curso/tema1/maquina.svg')")
      h3.mb-0 Alistamiento de la maquinaria para el ensamble

    p.mb-4 El alistamiento de la maquinaria comprende el conjunto de acciones que dejan una máquina en condición de producir la operación asignada conforme a la especificación. 

    .row.fd1.fon.mb-5(data-aos="fade-down")
      .col-lg-12
        .row.justify-content-center.align-items-center.mb-0
          .col-lg-4.d-none.d-lg-block
            img(src='@/assets/curso/tema1/21.png')
          .col-lg-8
            p.mb-4.text-white La siguiente secuencia ordena las acciones de alistamiento:
            SlyderF(columnas="col-md-6 col-xl-4")
              .tarjeta.tarjeta--slyder.b2.p-4.p-lg-3
                h3.mb-3 a-
                p.mb-0 Confirmar en la ficha técnica y en la orden de producción la operación, el material, la puntada, la costura, la densidad y el color de hilo del lote.
              .tarjeta.tarjeta--slyder.b2.p-4.p-lg-3
                h3.mb-3 b-
                p.mb-0 Asignar una máquina cuya puntada, tipo de base y tipo de transporte correspondan a la operación especificada.
              .tarjeta.tarjeta--slyder.b2.p-4.p-lg-3
                h3.mb-3 c-
                p.mb-0 Montar la aguja del sistema que exige la máquina, con el grosor y la punta adecuados para el material y el hilo.
              .tarjeta.tarjeta--slyder.b2.p-4.p-lg-3
                h3.mb-3 d-
                p.mb-0 Enhebrar con el hilo especificado siguiendo el recorrido indicado por el fabricante de la máquina, incluidos los hilos de áncora o de recubrimiento cuando existan.
              .tarjeta.tarjeta--slyder.b2.p-4.p-lg-3
                h3.mb-3 e-
                p.mb-0 Instalar y alinear el aditamento o la guía requeridos por la operación.
              .tarjeta.tarjeta--slyder.b2.p-4.p-lg-3
                h3.mb-3 f-
                p.mb-0 Ajustar la longitud de puntada al valor nominal que corresponde a la densidad especificada.
              .tarjeta.tarjeta--slyder.b2.p-4.p-lg-3
                h3.mb-3 g-
                p.mb-0 Coser una muestra con el material real del lote, con el mismo número de capas y en la misma dirección de la operación.
              .tarjeta.tarjeta--slyder.b2.p-4.p-lg-3
                h3.mb-3 h-
                p.mb-0 Contrastar la muestra con la especificación de costura y con la muestra aprobada antes de autorizar la producción.

    p.mb-5 La prueba de costura cumple una función que ningún otro paso sustituye. Permite comprobar en el material real que la combinación de aguja, hilo, aditamento y ajuste produce la puntada, la costura, el ancho y la densidad exigidos. Si la muestra no cumple, la corrección se dirige al paso que originó la desviación y la prueba se repite. No es válido compensar la desviación en la producción mediante la manipulación del operario.

    .tit-doble--azul.mb-5(data-aos="fade-left")
      img.tit-doble__ico(:src="require_src('@/assets/curso/tema1/maquina.svg')")
      h3.mb-0 Errores frecuentes en el alistamiento

    .row.justify-content-center.align-items-center.mb-5(data-aos="fade-right")
      .col-lg-7
        p.mb-lg-3.mb-4 Varias fallas del área de costura tienen su origen en un alistamiento incompleto. Carvalho et al. (2015) identifican como problemas habituales del área de costura el fruncido de la costura y otras deformaciones superficiales. También señalan los daños causados por la aguja, los problemas en el arrastre del material, las fallas en la formación de la puntada y la rotura del hilo. Desde la perspectiva del alistamiento, estos problemas pueden relacionarse con decisiones previas al ensamble. Una aguja de grosor o punta inadecuados puede dañar el material, y un hilo incompatible con el ojo de la aguja puede provocar puntadas saltadas o roturas (Groz-Beckert, 2015). Un transporte que no corresponde al material, por su parte, puede desplazar o deformar las capas. 
        .cajon.color-acento-b.p-4.mb-0(data-aos="fade-left")
          p.mb-0 #[b Error frecuente:] mantener en una máquina la aguja de la referencia anterior cuando cambia el material del lote. Una aguja que funcionaba sin daño en un tejido plano grueso puede perforar los bucles de un tejido de punto fino. El defecto suele aparecer solo después del lavado o del uso, cuando el lote ya ha sido entregado.
      .col-lg-5.d-none.d-lg-block
        img(src='@/assets/curso/tema1/22.png')
    
    p.mb-0 El alistamiento correcto de la maquinaria cierra el ciclo de los requerimientos técnicos del ensamble. Los términos y documentos definen qué debe producirse, los materiales y especificaciones establecen con qué y bajo qué parámetros, y la máquina preparada y verificada convierte esa información en una costura que puede reproducirse en todo el lote.
    

</template>

<script>
export default {
  name: 'Tema1',
  data: () => ({
    // variables de vue
  }),
}
</script>

<style lang="sass"></style>
