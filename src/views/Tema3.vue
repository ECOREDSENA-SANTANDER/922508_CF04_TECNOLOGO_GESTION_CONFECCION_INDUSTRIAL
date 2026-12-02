<template lang="pug">
.curso-main-container.pb-3
  BannerInterno
  .container.tarjeta.tarjeta--blanca.p-4.p-md-5.mb-5
    .titulo-principal.color-acento-contenido
      .titulo-principal__numero
        span 3
      h1 Confección en tejido de punto

    .row.justify-content-center.align-items-center.mb-0(data-aos="fade-right")
      .col-lg-5.d-none.d-lg-block
        img(src='@/assets/curso/tema3/1.png')
      .col-lg-7
        p.mb-3 El tejido de punto se forma por bucles enlazados entre sí. Esa estructura le confiere una extensibilidad y una capacidad de recuperación muy superiores a las del tejido plano, y también una mayor tendencia a deformarse, enrollarse en los bordes y desplazarse durante el arrastre. Cassidy (2017) diferencia cuatro formas de producir prendas de punto: el corte y confección completo, el corte y cosido de piezas tejidas con forma, el tejido completamente menguado y el tejido integral. En las dos primeras, la unión de piezas por costura constituye la parte central del proceso. En las dos últimas, la forma se obtiene durante el tejido y la intervención de la costura se reduce o desaparece.
        p.mb-0 En la confección por corte y costura, la extensibilidad del material desplaza el peso de la maquinaria hacia las puntadas de cadeneta, sobrehilado y recubrimiento. Estas clases de puntada, correspondientes a las series 400, 500 y 600 de la norma ISO 4915, acompañan el alargamiento de la prenda sin romperse con la facilidad del pespunte rígido (Colovic, 2015; Tyler, 2008). Esta condición del material repercute en la forma de configurar las líneas de producción y en el orden en que se arman las prendas.


    separador 
    #t_3_1.titulo-segundo.mb-5
      h2 3.1 Configuración de líneas y módulos

    .row.align-items-center.mb-5
      .col-lg-1.col-md-2.col-5
        img.img-t.mb-lg-0.mb-4(src='@/assets/curso/tema3/2.svg')
      .col-lg-11.col-md-10
        p.mb-0 Una línea de producción es la disposición de puestos, máquinas y personas a través de la cual las piezas cortadas recorren la secuencia de operaciones hasta convertirse en prendas. Su configuración no se reduce a la ubicación física de las máquinas. Comprende también la manera en que el trabajo llega a cada puesto, la cantidad de producto en proceso que se acumula, el número de tareas que asume cada operario y el grado de colaboración entre ellos.

    .row.justify-content-center.align-items-center.mb-0(data-aos="fade-right")
      .col-lg-7
        p.mb-0 Kincade et al. (2013) proponen cinco atributos para distinguir los sistemas de producción de prendas. El primero es el flujo de trabajo, que puede ser de empuje, cuando el producto en proceso impulsa el avance, o de arrastre, cuando la demanda del puesto siguiente determina el movimiento. Los otros cuatro son el método de recuperación del trabajo, el nivel de producto en proceso, el número de tareas por operario y la interacción entre operarios. Con estos atributos, los autores lograron diferenciar empíricamente los sistemas de paquetes, de paquetes progresivos y modular en una muestra de fabricantes estadounidenses. La Tabla 12 aplica esos atributos a las tres configuraciones de línea de uso habitual en la confección de punto.
      .col-lg-5.d-none.d-lg-block
        img(src='@/assets/curso/tema3/3.png')

    .row.justify-content-center.align-items-center.mb-5
      .col-lg-12
        .titulo-sexto.mb-4
          h5 Tabla 12.
          | Control técnico de las puntadas durante el proceso
        .tabla-a.tab12.mb-0
          table
            thead
              tr
                th Atributo
                th Línea en serie
                th Línea por grupos
                th Módulo
            tbody
              tr
                td Disposición de los puestos
                td Puestos ordenados según la secuencia de operaciones.
                td Máquinas afines reunidas por sección o por familia de operaciones.
                td Célula compacta con las máquinas necesarias para completar la prenda o una parte importante de ella.
              tr
                td Flujo de trabajo
                td Empuje, con avance de paquetes de puesto en puesto.
                td Empuje intermitente, con retornos a zonas de almacenamiento o de despacho.
                td Arrastre, con entrega de piezas de mano en mano.
              tr
                td Producto en proceso
                td Moderado a alto, necesario para mantener alimentados los puestos.
                td Alto, con paquetes en espera junto a cada grupo de máquinas.
                td Mínimo, limitado a pocas piezas entre operarios.
              tr
                td Tareas por operario
                td Una o pocas operaciones repetitivas.
                td Varias operaciones afines dentro del mismo grupo de máquinas.
                td Varias operaciones, con rotación entre máquinas.
              tr
                td Interacción entre operarios
                td Baja, con trabajo individual.
                td Baja, con dependencia de quien distribuye los paquetes.
                td Alta, con trabajo en equipo y responsabilidad compartida sobre el resultado.

    .row.justify-content-center.align-items-center.mb-5(data-aos="fade-left")
      .col-lg-8
        AcordionA.press(tipo="b" clase-tarjeta="tarjeta tarjeta--grey")
          .row.align-items-center(titulo="Línea en serie")
            .col-lg-12
              p.mb-4 En la línea en serie, cada puesto ejecuta una o pocas operaciones y entrega el trabajo al siguiente en el orden de la secuencia. Kincade et al. (2013) describen esta lógica en el sistema de paquetes progresivos. Las piezas atadas en paquetes avanzan de un operario a otro mediante carros o transportadores, sin regresar a un almacén central. La especialización permite que cada operario desarrolle alta destreza en su operación. La contrapartida es la acumulación de producto en proceso entre puestos, que sirve de amortiguador frente a diferencias de ritmo y que, al mismo tiempo, prolonga el tiempo que cada prenda permanece dentro de la planta.
              p.mb-0 En la confección de punto, la línea en serie se adapta bien a referencias básicas de alto volumen y de construcción estable, como camisetas o ropa interior de diseño repetitivo. Allí, la especialización en operaciones de fileteado o recubrimiento rinde mientras la referencia se mantiene. Su debilidad aparece cuando el portafolio cambia con frecuencia, porque cada cambio de referencia obliga a reordenar puestos y a reabastecer una cadena larga de paquetes.
          .row.align-items-center(titulo="Línea por grupos")
            .col-lg-12
              p.mb-4 La línea por grupos reúne máquinas del mismo tipo o de operaciones afines en secciones, por ejemplo, una sección de fileteadoras y otra de recubridoras. El trabajo llega a cada sección en paquetes, se procesa y vuelve a un punto de despacho desde el cual se dirige a la sección siguiente. Esta lógica guarda relación con el sistema de paquetes descrito por Kincade et al. (2013), en el cual las piezas se trasladan de manera intermitente entre almacenamiento y operarios, con altos niveles de producto en proceso y escasa interacción entre quienes intervienen.
              p.mb-0 La agrupación facilita el aprovechamiento de máquinas costosas o poco numerosas, como las recubridoras de base cilíndrica, y permite atender varias referencias con un mismo parque de maquinaria. Exige, sin embargo, un control riguroso de los paquetes, ya que el recorrido de ida y vuelta entre secciones multiplica las oportunidades de mezclar tallas, colores o lotes.
      .col-lg-4.d-none.d-lg-block
        img(src='@/assets/curso/tema3/4.png')

    .row.justify-content-center.align-items-center.mb-5
      .col-lg-8
        .cajon.color-acento-contenido.p-4.mb-0(data-aos="fade-left")
          p.mb-0 #[b Error frecuente:] agrupar por tipo de máquina sin controlar la identificación de los paquetes. En prendas de punto, piezas de tallas consecutivas pueden ser difícilmente distinguibles a simple vista. Cuando una pieza de una talla se ensambla con piezas de otra, el defecto solo se detecta en la medición final.

    .row.justify-content-center.align-items-center.mb-5(data-aos="fade-right")
      .col-lg-12
        img(src='@/assets/curso/tema2/3.png')
        .row.justify-content-center.g-0
          .col-lg-12
            .tarjeta.color-primario.p-4.rounded-0.h-100
              .tarjeta.bg-white.p-4.p-lg-5.h-100
                TarjetaAudio.color-acento-botones.mb-0(
                texto="Módulo de confección"
                :audio="require_src('@/assets/actividad/audio/end-game-success.mp3')"
              ).mb-0
                p.mb-0 

    .tit-doble--azul.mb-5(data-aos="fade-left")
      img.tit-doble__ico(:src="require_src('@/assets/curso/tema1/maquina.svg')")
      h3.mb-0 Particularidades de la configuración en tejido de punto

    .row.justify-content-center.align-items-center.mb-5(data-aos="fade-right")
      .col-lg-7
        p.mb-3 La composición del parque de maquinaria cambia cuando la línea atiende prendas de punto. Las fileteadoras de cuatro hilos y las recubridoras concentran buena parte de las uniones y acabados, mientras que la máquina plana de pespunte queda reservada para operaciones puntuales como el pegado de etiquetas o algunos refuerzos. Esta concentración tiene una ventaja para la configuración: una misma fileteadora puede cerrar hombros, pegar mangas y cerrar costados, lo que facilita reasignar operaciones dentro de un módulo sin cambiar de máquina.
        .bg4.p-4
          p.mb-0 El tipo de base y el tipo de transporte también inciden en la configuración. Jana (2015) señala que las bases de cilindro permiten trabajar zonas tubulares, y que la elección del transporte influye en la consistencia de la calidad. En punto, la disponibilidad de una recubridora de base cilíndrica determina si los bajos de manga pueden hacerse después de cerrar la prenda o si deben ejecutarse antes, con la pieza todavía plana. A su vez, el transporte diferencial de fileteadoras y recubridoras compensa la tendencia del material a estirarse o fruncirse durante el arrastre.
      .col-lg-5.d-none.d-lg-block
        img(src='@/assets/curso/tema3/5.png')

    .row.justify-content-center.align-items-center.mb-5
      .col-lg-12
        .titulo-sexto.mb-4
          h5 Tabla 13.
          | Ejemplo de configuración de un módulo para camiseta básica de cuello redondo
        .tabla-a.tab13.mb-0
          table
            thead
              tr
                th Máquina
                th Puntada asociada
                th Operaciones que atiende en el módulo
            tbody
              tr
                td Fileteadora de cuatro hilos
                td Sobrehilado de la clase 500, tipo 514.
                td Cierre de hombros, unión de cuello, pegado de mangas y cierre de costados.
              tr
                td Recubridora de base plana
                td Recubrimiento de la clase 600.
                td Recubrimiento de la costura de cuello o tapacostura.
              tr
                td Recubridora de base cilíndrica
                td Recubrimiento de la clase 600.
                td Bajos de manga y bajo del cuerpo con la prenda cerrada.
              tr
                td Plana de una aguja
                td Pespunte de la clase 300, tipo 301.
                td Pegado de etiqueta y cierre del ribete de cuello en anillo.
    
    p.mb-5 El ejemplo muestra una configuración posible y no una configuración obligatoria. La cantidad de máquinas de cada tipo, el número de operarios y la distribución de operaciones entre ellos dependen de los tiempos de cada operación y de la producción requerida, por lo que no se deducen de la tabla.

    .tit-doble--azul.mb-5(data-aos="fade-left")
      img.tit-doble__ico(:src="require_src('@/assets/curso/tema1/maquina.svg')")
      h3.mb-0 Análisis del flujo en módulos
    
    p.mb-5 El flujo dentro de un módulo se analiza siguiendo el recorrido de la pieza desde la entrada de los cortes hasta la salida de la prenda armada. El análisis observa cinco aspectos:

    .row.justify-content-center.align-items-center.mb-5
      .col-lg-5
        img(src='@/assets/curso/tema3/6.png')
      .col-lg-7
        .ol.lista-ol--cuadro.lista-ol--separador.mb-0
          li.d-flex.mb-2
            .lista-ol--cuadro__vineta
              span a
            p.mb-0 ­La forma en que ingresan los cortes, por paquete completo o por unidad.
          li.d-flex.mb-2
            .lista-ol--cuadro__vineta
              span b
            p.mb-0 Los puntos donde se acumula producto en proceso.
          li.d-flex.mb-2
            .lista-ol--cuadro__vineta
              span c
            p.mb-0 Los cruces o retrocesos del recorrido.
          li.d-flex.mb-2
            .lista-ol--cuadro__vineta
              span d
            p.mb-0 Las devoluciones por reproceso.
          li.d-flex.mb-0
            .lista-ol--cuadro__vineta
              span e
            p.mb-0 La continuidad de la entrega entre operarios.

    p.mb-5 Un módulo que mantiene paquetes completos entre máquinas conserva la apariencia de célula, pero funciona en realidad como una línea en serie compacta, con flujo de empuje y producto en proceso elevado.

    .row.justify-content-center.align-items-center.mb-5(data-aos="fade-right")
      .col-lg-7
        p.mb-4 Los retrocesos merecen atención especial. Cuando la pieza debe volver a una máquina por la que ya pasó, por ejemplo, para recubrir el cuello después de haber pegado las mangas, el flujo se interrumpe y se generan esperas. Este tipo de interrupción suele tener su origen en una secuencia de armado mal ordenada o en una disposición de máquinas que no sigue el recorrido de la prenda.
        .cajon.color-acento-contenido.p-4.mb-0(data-aos="fade-left")
          p.mb-0.mt-lg-2.mb-lg-2 #[b Límite de interpretación:] ninguna configuración resulta superior en todos los casos. Kincade et al. (2013) obtuvieron resultados mixtos al relacionar los sistemas de producción con grupos de líneas de producto, algunos contrarios a supuestos tradicionales del sector. Moin et al. (2013), por su parte, documentaron un sistema híbrido de paquetes y módulos que redujo los costos de instalación y el costo variable por unidad en el caso de una camisa de tejido plano. Esos resultados corresponden a casos estudiados y no constituyen valores de referencia para otras plantas o productos.
      .col-lg-5.d-none.d-lg-block
        img(src='@/assets/curso/tema3/7.png')

    .row.justify-content-center.align-items-center.mb-5(data-aos="fade-right")
      .col-lg-7
        p.mb-3 La secuencia de armado es el orden lógico en que se ejecutan las operaciones necesarias para transformar las piezas cortadas en una prenda terminada. Glock y Kunz (2005) incluyen la descomposición del producto en operaciones como una etapa del análisis del producto cosido. A partir de esa descomposición se decide qué operaciones existen, en qué orden se realizan y con qué recursos. La secuencia no es una lista arbitraria. Cada operación crea las condiciones físicas que la siguiente necesita y, en algunos casos, impide realizar después otras que debieron ejecutarse antes.
        .row.g-0.align-items-center.mb-0
          .col-lg-auto
            img.img-t.d-block(src='@/assets/curso/tema3/9.svg', alt="")
          .col.ps-lg-3
            p.mb-0 En la confección de punto, la secuencia tiene una relación estrecha con la maquinaria disponible. Un mismo producto puede armarse con órdenes diferentes según la planta disponga o no de máquinas de base cilíndrica, recubridoras con aditamentos para ribetes o tejido tubular en el ancho requerido.
      .col-lg-5.d-none.d-lg-block
        img(src='@/assets/curso/tema3/8.png')

    .tit-doble--azul.mb-5(data-aos="fade-left")
      img.tit-doble__ico(:src="require_src('@/assets/curso/tema1/maquina.svg')")
      h3.mb-0 Tipos de secuencia de armado
    
    p.mb-4 Las secuencias pueden clasificarse por la forma en que las operaciones se encadenan y por el método de construcción de la prenda.

    .row.justify-content-center.align-items-center.mb-5
      .col-lg-12
        .titulo-sexto.mb-4
          h5 Tabla 14.
          | Tipos de secuencia de armado en prendas de punto
        .tabla-a.tab14.mb-0
          table
            thead
              tr
                th Tipo
                th Descripción
                th Condición de aplicación
            tbody
              tr
                td Secuencia lineal
                td Las operaciones se ejecutan una tras otra sobre la misma prenda, sin partes preparadas de forma independiente.
                td Prendas sencillas con pocas piezas, como camisetas básicas o #[em leggins].
              tr
                td Secuencia con subensambles
                td Algunas partes se preparan en paralelo y convergen después en el ensamble principal.
                td Prendas con partes que requieren preparación propia, como cuellos de polo, tapetas o bolsillos.
              tr
                td Construcción plana
                td La prenda se mantiene abierta el mayor tiempo posible y se cierra al final con una costura continua de costado y manga.
                td Plantas con predominio de máquinas de base plana, o prendas cuyos bajos se hacen antes del cierre.
              tr
                td Construcción tubular
                td Las partes se cierran primero en forma de tubo y se unen después entre sí, o el cuerpo proviene de tejido tubular sin costados.
                td Plantas con máquinas de base cilíndrica o prendas cortadas en tejido tubular.

    .row.justify-content-center.align-items-center(data-aos="fade-right").mb-5
      .col-lg-12
        .bloque-texto-g.color-terciario.p-3.p-lg-5.p-md-4
          .bloque-texto-g__img(
            :style="{'background-image': `url(${require_src('@/assets/curso/tema3/10.png')})`}"
          )
          .bloque-texto-g__texto.p-lg-5.p-4
            p.mb-0 La elección entre construcción plana y tubular no es solo una preferencia de método. En la construcción plana, los bajos de manga pueden hacerse con la pieza abierta en una recubridora de base plana, pero la costura de costado atraviesa después el bajo ya terminado. En la construcción tubular, el bajo rodea la manga sin interrupción, pero exige una máquina de base cilíndrica (Jana, 2015). Cada alternativa produce un acabado distinto en el bajo, y la ficha técnica debe indicar cuál se acepta.

    .tit-doble--azul.mb-5(data-aos="fade-left")
      img.tit-doble__ico(:src="require_src('@/assets/curso/tema1/maquina.svg')")
      h3.mb-0 Criterios para construir la secuencia

    .row.justify-content-center.align-items-center.mb-5
      .col-lg-5
        .bg5.p-4
          p.mb-0.mt-lg-4.mb-lg-3.mx-lg-2 La construcción de una secuencia se apoya en relaciones de dependencia entre operaciones. Una operación precede a otra cuando la segunda necesita el resultado de la primera, cuando la primera deja de ser posible una vez cerrada la prenda o cuando la primera queda oculta bajo la segunda en la prenda terminada. Junto con estas relaciones obligatorias, intervienen criterios de conveniencia. Entre ellos están mantener la pieza plana mientras sea posible, reducir el número de veces que se voltea o se reorienta la prenda, agrupar operaciones que usan la misma máquina y ubicar puntos de verificación antes de las operaciones que hacen difícil corregir un defecto.
      .col-lg-3
        img(src='@/assets/curso/tema3/11.svg')
      .col-lg-4
        img.img-t.mb-3(src='@/assets/curso/tema3/12.svg')
        p.mb-0 La guía técnica de Wright et al. (2016) sobre la confección de camisetas de punto sigue un orden coherente con esos criterios. Primero se unen y estabilizan los hombros y se termina el escote. Después se pegan las mangas a la sisa, se cierran los costados haciendo coincidir el encuentro de las axilas y, por último, se hacen los bajos de manga y de cuerpo. Los mismos autores recomiendan reforzar la costura de hombro con una cinta o un orillo de tejido plano para limitar su alargamiento. Esa recomendación explica por qué el cierre de hombros encabeza la secuencia: el escote se apoya en una costura de hombro que ya debe estar estabilizada.

    p.mb-5 #[b Ejemplo de secuencia para camiseta básica]

    .row.justify-content-center.align-items-center.mb-5
      .col-lg-10
        .titulo-sexto.mb-4
          h5 Tabla 15.
          | Ejemplo de secuencia de armado de una camiseta básica de cuello redondo
        .tabla-a.tab15.mb-0
          table
            thead
              tr
                th N.°
                th Operación
                th Máquina y puntada
                th Debe estar terminada antes
            tbody
              tr
                td 1
                td Unir hombros con cinta de refuerzo.
                td Fileteadora de cuatro hilos, tipo 514.
                td Ninguna.
              tr
                td 2
                td Cerrar el ribete de cuello en anillo.
                td Plana de una aguja, tipo 301.
                td Ninguna.
              tr
                td 3
                td Pegar el ribete al escote.
                td Fileteadora de cuatro hilos, tipo 514.
                td 1 y 2.
              tr
                td 4
                td Recubrir la costura de cuello.
                td Recubridora, clase 600.
                td 3.
              tr
                td 5
                td Pegar etiqueta en el centro de espalda.
                td Plana de una aguja, tipo 301.
                td 4.
              tr
                td 6
                td Pegar mangas a la sisa.
                td Fileteadora de cuatro hilos, tipo 514.
                td 1.
              tr
                td 7
                td Cerrar costados y mangas en una sola costura.
                td Fileteadora de cuatro hilos, tipo 514.
                td 6.
              tr
                td 8
                td Hacer bajos de manga.
                td Recubridora de base cilíndrica, clase 600.
                td 7.
              tr
                td 9
                td Hacer bajo del cuerpo.
                td Recubridora de base cilíndrica, clase 600.
                td 7.
              tr
                td 10
                td Despitar hilos y revisar la prenda.
                td Puesto manual.
                td 5, 8 y 9.

    .row.justify-content-center.align-items-center.mb-5(data-aos="fade-right")
      .col-lg-8
        p.mb-4 La columna de precedencias muestra que la secuencia no es estrictamente lineal. El cierre del ribete en anillo puede prepararse en paralelo con la unión de hombros, y el pegado de mangas puede comenzar en cuanto los hombros estén unidos, aunque el cuello aún no esté terminado. Los bajos de manga y de cuerpo, en cambio, solo pueden ejecutarse cuando la prenda ya está cerrada, porque la planta del ejemplo los realiza en forma tubular. Si la planta solo dispusiera de recubridoras de base plana, los bajos de manga tendrían que trasladarse antes de la operación 7. El encuentro del bajo con la costura de costado cambiaría entonces de apariencia.
        .bg3.p-4.mb-4
          p.mb-0 La etiqueta se pega después de recubrir el cuello para que la costura de recubrimiento no la atrape ni la desplace. Este orden es una decisión de ejemplo. Algunas especificaciones ubican la etiqueta bajo el recubrimiento o la sustituyen por estampación, y en esos casos la operación cambia de posición o desaparece.
        .row.g-0.align-items-center.mb-0
          .col-lg-auto
            img.img-t.d-block(src='@/assets/curso/tema3/14.svg', alt="")
          .col.ps-lg-3
            p.mb-0 Antes de liberar una secuencia, conviene contrastarla con la ficha técnica en cuatro aspectos: que cada unión se ejecute con la puntada y la máquina especificadas, que ninguna operación quede imposibilitada por una anterior, que los bajos y acabados resulten con la apariencia exigida y que la prenda armada en una muestra coincida con la muestra aprobada.
      .col-lg-4.d-none.d-lg-block
        img(src='@/assets/curso/tema3/13.png')

    .row.justify-content-center.align-items-center.mb-5
      .col-lg-10
        .cajon.color-acento-contenido.p-4.mb-0(data-aos="fade-left")
          p.mb-0 #[b Error frecuente:] programar los bajos de manga después del cierre de costados en una planta que no cuenta con recubridora de base cilíndrica. La operación obliga al operario a forzar la manga cerrada sobre una base plana, lo que produce bajos torcidos, pliegues y variación en el ancho del dobladillo.

    .row.g-0.align-items-stretch.mb-0
      .col-auto.foto-pc(data-aos="fade-right")
        img.img-t.d-block(src='@/assets/curso/tema3/15.png', alt="")
      .col(data-aos="fade-left")
        .bg2.h-100.d-flex.flex-column.justify-content-center.p-4
          .tit-doble--azul.mb-4.mx-lg-2
            img.tit-doble__ico(:src="require_src('@/assets/curso/tema1/maquinaa.svg')", alt="")
            h3.mb-0 Relación entre secuencia y configuración de la línea
          p.mb-0.mx-lg-2 La secuencia de armado y la configuración de la línea se condicionan mutuamente. La secuencia define qué máquinas intervienen y en qué orden, y la configuración determina si ese orden puede seguirse sin retrocesos ni esperas. En un módulo, una secuencia con subensambles paralelos permite que dos operarios trabajen al mismo tiempo sobre partes distintas de la misma prenda. En una línea en serie, la misma secuencia exige prever un punto de encuentro donde las partes preparadas se reúnan con el cuerpo de la prenda sin acumulaciones.



    separador 
    #t_3_2.titulo-segundo.mb-5
      h2 3.2 Secuencias de armado











    .tit-doble--azul.mb-5(data-aos="fade-left")
      img.tit-doble__ico(:src="require_src('@/assets/curso/tema1/maquina.svg')")
      h3.mb-0 


    .tit-doble--azul.mb-5(data-aos="fade-left")
      img.tit-doble__ico(:src="require_src('@/assets/curso/tema1/maquina.svg')")
      h3.mb-0 



</template>

<script>
export default {
  name: 'Tema3',
  data: () => ({
    // variables de vue
  }),
}
</script>

<style lang="sass"></style>
