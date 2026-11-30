<template lang="pug">
  .curso-main-container.pb-3
    BannerInterno(icono="far fa-question-circle" titulo="Actividad didáctica")
    .container.tarjeta.tarjeta--blanca.p-4.p-md-5
      // Para cuestionario usar: <ActividadController :cuestionario="cuestionario"/>
      // Para parrafo usar: <ActividadController :parrafo="parrafo"/>
      #Actividad                
      <ActividadController :cuestionario="cuestionario"/>
  
  </template>

<script>
import ActividadController from '@ecored-sena/boulder-kit/plugin/components/actividad/ActividadController.vue'
export default {
  name: 'ActividadDidactica',
  components: {
    ActividadController,
  },
  data: () => ({
    cuestionario: {
      tema: 'Ensamble industrial de prendas en tejido plano y de punto',
      titulo: 'Cuestionario',
      introduccion:
        '<b> Objetivo:</b> verificar conocimientos sobre preparación, ensamble, terminación y control técnico de prendas en tejido plano y de punto.',
      barajarPreguntas: true,
      titulo_aprobado: '¡BUEN TRABAJO!',
      titulo_reprobado: 'VUELVA A INTENTARLO',
      preguntas: [
        {
          id: 1,
          texto:
            '¿Qué debe verificarse antes de autorizar el ensamble de una nueva referencia?',
          imagen: '@/assets/actividad/imagen1.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto: 'La cantidad de prendas exhibidas en el punto comercial.',
              esCorrecta: false,
            },
            {
              id: 'b',
              texto:
                'La ficha técnica vigente y la muestra de costura aprobada.',
              esCorrecta: true,
            },
            {
              id: 'c',
              texto: 'La ubicación de las prendas dentro del almacén final.',
              esCorrecta: false,
            },
            {
              id: 'd',
              texto:
                'La preferencia estética individual del personal del módulo.',
              esCorrecta: false,
            },
          ],
          mensaje_correcto:
            'Se comprende que la documentación vigente y la muestra conforme autorizan el inicio del ensamble.',
          mensaje_incorrecto:
            'Se recomienda revisar nuevamente los contenidos del componente formativo para fortalecer la comprensión de los conceptos técnicos abordados.',
        },
        {
          id: 2,
          texto:
            '¿Qué diferencia técnica existe entre una puntada y una costura?',
          imagen: '@/assets/actividad/imagen2.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto: 'La puntada define el ancho y la costura define el color.',
              esCorrecta: false,
            },
            {
              id: 'b',
              texto:
                'La puntada identifica la tela y la costura identifica el hilo.',
              esCorrecta: false,
            },
            {
              id: 'c',
              texto:
                'La puntada identifica la máquina y la costura su velocidad.',
              esCorrecta: false,
            },
            {
              id: 'd',
              texto:
                'La puntada forma enlaces de hilo y la costura dispone materiales.',
              esCorrecta: true,
            },
          ],
          mensaje_correcto:
            'Se distinguen la formación de los hilos y la disposición de las piezas en la unión.',
          mensaje_incorrecto:
            'Se recomienda revisar nuevamente los contenidos del componente formativo para fortalecer la comprensión de los conceptos técnicos abordados.',
        },
        {
          id: 3,
          texto:
            '¿Qué decisión corresponde ante una discrepancia entre la ficha técnica y la muestra física?',
          imagen: '@/assets/actividad/imagen3.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto:
                'Detener el inicio y solicitar aclaración documentada de la diferencia.',
              esCorrecta: true,
            },
            {
              id: 'b',
              texto:
                'Aplicar la muestra sin revisar la versión técnica del producto.',
              esCorrecta: false,
            },
            {
              id: 'c',
              texto: 'Elegir el método de costura que reduzca más el tiempo.',
              esCorrecta: false,
            },
            {
              id: 'd',
              texto:
                'Autorizar la producción y registrar la diferencia al terminar.',
              esCorrecta: false,
            },
          ],
          mensaje_correcto:
            'Se reconoce la necesidad de resolver y registrar discrepancias antes de producir el lote.',
          mensaje_incorrecto:
            'Se recomienda revisar nuevamente los contenidos del componente formativo para fortalecer la comprensión de los conceptos técnicos abordados.',
        },
        {
          id: 4,
          texto:
            '¿Qué verifica la prueba de costura realizada con material real del lote?',
          imagen: '@/assets/actividad/imagen4.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto: 'Solamente la velocidad máxima registrada por la máquina.',
              esCorrecta: false,
            },
            {
              id: 'b',
              texto: 'Únicamente la apariencia externa del hilo de costura.',
              esCorrecta: false,
            },
            {
              id: 'c',
              texto:
                'La compatibilidad de aguja, hilo, puntada y parámetros definidos.',
              esCorrecta: true,
            },
            {
              id: 'd',
              texto:
                'La disponibilidad comercial de los insumos del proveedor.',
              esCorrecta: false,
            },
          ],
          mensaje_correcto:
            'Se identifica la prueba real como comprobación conjunta de materiales, equipos y especificaciones.',
          mensaje_incorrecto:
            'Se recomienda revisar nuevamente los contenidos del componente formativo para fortalecer la comprensión de los conceptos técnicos abordados.',
        },
        {
          id: 5,
          texto:
            '¿Qué tipo de puntada corresponde habitualmente a la máquina plana de una aguja?',
          imagen: '@/assets/actividad/imagen5.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto: 'El pespunte de clase 300 identificado como tipo 301.',
              esCorrecta: true,
            },
            {
              id: 'b',
              texto: 'El recubrimiento de clase 600 destinado a bajos.',
              esCorrecta: false,
            },
            {
              id: 'c',
              texto: 'El sobrehilado de clase 500 para cubrir bordes.',
              esCorrecta: false,
            },
            {
              id: 'd',
              texto: 'La cadeneta simple de clase 100 para hilvanar.',
              esCorrecta: false,
            },
          ],
          mensaje_correcto:
            'Se identifica el pespunte 301 como configuración habitual de la máquina plana de una aguja.',
          mensaje_incorrecto:
            'Se recomienda revisar nuevamente los contenidos del componente formativo para fortalecer la comprensión de los conceptos técnicos abordados.',
        },
        {
          id: 6,
          texto:
            '¿Qué función cumple el transporte diferencial al coser tejido de punto?',
          imagen: '@/assets/actividad/imagen6.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto: 'Modificar automáticamente el color asignado a cada hilo.',
              esCorrecta: false,
            },
            {
              id: 'b',
              texto:
                'Aumentar el tamaño del patrón antes del corte industrial.',
              esCorrecta: false,
            },
            {
              id: 'c',
              texto: 'Sustituir la inspección de calidad al final del módulo.',
              esCorrecta: false,
            },
            {
              id: 'd',
              texto:
                'Compensar el estiramiento o fruncimiento durante el arrastre.',
              esCorrecta: true,
            },
          ],
          mensaje_correcto:
            'Se comprende que el transporte diferencial ayuda a estabilizar el avance del tejido de punto.',
          mensaje_incorrecto:
            'Se recomienda revisar nuevamente los contenidos del componente formativo para fortalecer la comprensión de los conceptos técnicos abordados.',
        },
        {
          id: 7,
          texto:
            '¿Qué condición debe respetar un aditamento para elaborar ribetes?',
          imagen: '@/assets/actividad/imagen7.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto: 'La distancia prevista entre los puestos de producción.',
              esCorrecta: false,
            },
            {
              id: 'b',
              texto:
                'El ancho terminado definido en la especificación de costura.',
              esCorrecta: true,
            },
            {
              id: 'c',
              texto:
                'La cantidad total de máquinas disponibles por cada sección.',
              esCorrecta: false,
            },
            {
              id: 'd',
              texto: 'El número de operarios asignados a la jornada diaria.',
              esCorrecta: false,
            },
          ],
          mensaje_correcto:
            'Se relaciona la selección del ribeteador con la dimensión terminada exigida.',
          mensaje_incorrecto:
            'Se recomienda revisar nuevamente los contenidos del componente formativo para fortalecer la comprensión de los conceptos técnicos abordados.',
        },
        {
          id: 8,
          texto:
            '¿Qué aguja resulta adecuada para reducir daños en los bucles del tejido de punto?',
          imagen: '@/assets/actividad/imagen8.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto:
                'Una aguja gruesa con punta cortante para atravesar fibras.',
              esCorrecta: false,
            },
            {
              id: 'b',
              texto: 'Una aguja recta con punta afilada para perforar bucles.',
              esCorrecta: false,
            },
            {
              id: 'c',
              texto:
                'Una aguja compatible con punta de bola según el material.',
              esCorrecta: true,
            },
            {
              id: 'd',
              texto:
                'Una aguja de cualquier sistema si conserva el mismo grosor.',
              esCorrecta: false,
            },
          ],
          mensaje_correcto:
            'Se reconoce la función de la punta de bola para desplazar los hilos sin cortarlos.',
          mensaje_incorrecto:
            'Se recomienda revisar nuevamente los contenidos del componente formativo para fortalecer la comprensión de los conceptos técnicos abordados.',
        },
        {
          id: 9,
          texto:
            '¿Cuál es una operación propia de la etapa de preparación de prendas en tejido plano?',
          imagen: '@/assets/actividad/imagen9.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto:
                'Comprobar el cierre funcional de todos los botones terminados.',
              esCorrecta: false,
            },
            {
              id: 'b',
              texto:
                'Realizar el empaque final del producto completamente revisado.',
              esCorrecta: false,
            },
            {
              id: 'c',
              texto:
                'Efectuar la inspección dimensional de la prenda entregada.',
              esCorrecta: false,
            },
            {
              id: 'd',
              texto:
                'Fusionar vistas y preparar bolsillos antes del ensamble principal.',
              esCorrecta: true,
            },
          ],
          mensaje_correcto:
            'Se identifica la preparación de componentes como actividad previa a las uniones estructurales.',
          mensaje_incorrecto:
            'Se recomienda revisar nuevamente los contenidos del componente formativo para fortalecer la comprensión de los conceptos técnicos abordados.',
        },
        {
          id: 10,
          texto:
            '¿Qué aspecto debe controlarse durante el montaje de una manga en la sisa?',
          imagen: '@/assets/actividad/imagen10.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto:
                'La coincidencia de piquetes y ausencia de pliegues no previstos.',
              esCorrecta: true,
            },
            {
              id: 'b',
              texto: 'La cantidad de etiquetas impresas para el empaque final.',
              esCorrecta: false,
            },
            {
              id: 'c',
              texto: 'El número de paquetes acumulados en la bodega general.',
              esCorrecta: false,
            },
            {
              id: 'd',
              texto: 'La altura de almacenamiento de los lotes ya terminados.',
              esCorrecta: false,
            },
          ],
          mensaje_correcto:
            'Se evidencia comprensión del control de aplomos y distribución del recorrido en el montaje.',
          mensaje_incorrecto:
            'Se recomienda revisar nuevamente los contenidos del componente formativo para fortalecer la comprensión de los conceptos técnicos abordados.',
        },
        {
          id: 11,
          texto:
            '¿Qué modalidad de ensamble favorece la redistribución de tareas entre operarios polivalentes?',
          imagen: '@/assets/actividad/imagen1.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto:
                'La organización por paquetes con operaciones totalmente aisladas.',
              esCorrecta: false,
            },
            {
              id: 'b',
              texto:
                'La transferencia masiva sin identificación individual de piezas.',
              esCorrecta: false,
            },
            {
              id: 'c',
              texto:
                'La organización modular con puestos próximos y recursos compatibles.',
              esCorrecta: true,
            },
            {
              id: 'd',
              texto:
                'La distribución por bodega con recorridos de ida y vuelta.',
              esCorrecta: false,
            },
          ],
          mensaje_correcto:
            'Se reconoce la flexibilidad del módulo basada en polivalencia y proximidad de equipos.',
          mensaje_incorrecto:
            'Se recomienda revisar nuevamente los contenidos del componente formativo para fortalecer la comprensión de los conceptos técnicos abordados.',
        },
        {
          id: 12,
          texto:
            '¿Qué debe realizarse cuando una costura presenta una densidad distinta de la especificada?',
          imagen: '@/assets/actividad/imagen2.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto:
                'Modificar el diseño sin consultar la documentación del producto.',
              esCorrecta: false,
            },
            {
              id: 'b',
              texto:
                'Contar puntadas en la costura real y ajustar previa validación.',
              esCorrecta: true,
            },
            {
              id: 'c',
              texto:
                'Aceptar toda diferencia si el regulador mantiene su posición.',
              esCorrecta: false,
            },
            {
              id: 'd',
              texto:
                'Cambiar el tipo de tejido sin repetir la prueba de costura.',
              esCorrecta: false,
            },
          ],
          mensaje_correcto:
            'Se comprende que la densidad debe medirse sobre la costura obtenida y verificarse nuevamente.',
          mensaje_incorrecto:
            'Se recomienda revisar nuevamente los contenidos del componente formativo para fortalecer la comprensión de los conceptos técnicos abordados.',
        },
        {
          id: 13,
          texto:
            '¿Qué familia de puntadas se utiliza frecuentemente para el acabado de bajos en camisetas?',
          imagen: '@/assets/actividad/imagen3.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto:
                'Las puntadas de recubrimiento correspondientes a la clase 600.',
              esCorrecta: true,
            },
            {
              id: 'b',
              texto: 'Las puntadas manuales que corresponden a la clase 200.',
              esCorrecta: false,
            },
            {
              id: 'c',
              texto:
                'Las puntadas simples de hilván pertenecientes a la clase 100.',
              esCorrecta: false,
            },
            {
              id: 'd',
              texto:
                'Las puntadas decorativas que sustituyen toda unión estructural.',
              esCorrecta: false,
            },
          ],
          mensaje_correcto:
            'Se identifica la clase 600 como recurso habitual para recubrir bajos en prendas de punto.',
          mensaje_incorrecto:
            'Se recomienda revisar nuevamente los contenidos del componente formativo para fortalecer la comprensión de los conceptos técnicos abordados.',
        },
        {
          id: 14,
          texto:
            '¿Qué caracteriza la construcción plana de una camiseta de tejido de punto?',
          imagen: '@/assets/actividad/imagen4.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto:
                'Cerrar el cuerpo en tubo antes de preparar todos los componentes.',
              esCorrecta: false,
            },
            {
              id: 'b',
              texto:
                'Aplicar las costuras finales sin definir la secuencia de armado.',
              esCorrecta: false,
            },
            {
              id: 'c',
              texto:
                'Utilizar solamente máquinas cilíndricas para todas las operaciones.',
              esCorrecta: false,
            },
            {
              id: 'd',
              texto:
                'Conservar piezas abiertas y efectuar ciertos bajos antes del cierre.',
              esCorrecta: true,
            },
          ],
          mensaje_correcto:
            'Se distingue la construcción plana por mantener accesibles las piezas antes del cierre estructural.',
          mensaje_incorrecto:
            'Se recomienda revisar nuevamente los contenidos del componente formativo para fortalecer la comprensión de los conceptos técnicos abordados.',
        },
        {
          id: 15,
          texto:
            '¿Qué operación debe preceder al pegado del ribete de cuello en el ejemplo de camiseta básica?',
          imagen: '@/assets/actividad/imagen5.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto: 'El cierre definitivo de costados y el bajo del cuerpo.',
              esCorrecta: false,
            },
            {
              id: 'b',
              texto:
                'La unión de hombros y la preparación del ribete en anillo.',
              esCorrecta: true,
            },
            {
              id: 'c',
              texto:
                'El planchado final y la colocación del empaque individual.',
              esCorrecta: false,
            },
            {
              id: 'd',
              texto:
                'La inspección final después de todas las operaciones de costura.',
              esCorrecta: false,
            },
          ],
          mensaje_correcto:
            'Se comprende la relación de precedencia entre unión de hombros, ribete y montaje al escote.',
          mensaje_incorrecto:
            'Se recomienda revisar nuevamente los contenidos del componente formativo para fortalecer la comprensión de los conceptos técnicos abordados.',
        },
        {
          id: 16,
          texto:
            '¿Qué efecto produce una línea de confección con paquetes acumulados entre estaciones?',
          imagen: '@/assets/actividad/imagen6.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto:
                'La eliminación automática de restricciones en las máquinas siguientes.',
              esCorrecta: false,
            },
            {
              id: 'b',
              texto:
                'La mejora garantizada de la calidad de todos los productos.',
              esCorrecta: false,
            },
            {
              id: 'c',
              texto:
                'Un aumento del producto en proceso y de las esperas operativas.',
              esCorrecta: true,
            },
            {
              id: 'd',
              texto:
                'La reducción obligatoria del tiempo total de cada referencia.',
              esCorrecta: false,
            },
          ],
          mensaje_correcto:
            'Se reconoce la acumulación como señal de desequilibrio y mayor producto en proceso.',
          mensaje_incorrecto:
            'Se recomienda revisar nuevamente los contenidos del componente formativo para fortalecer la comprensión de los conceptos técnicos abordados.',
        },
        {
          id: 17,
          texto:
            '¿Qué actuación corresponde cuando aparecen puntadas saltadas de manera repetida?',
          imagen: '@/assets/actividad/imagen7.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto:
                'Continuar el lote y corregir las unidades durante el empaque.',
              esCorrecta: false,
            },
            {
              id: 'b',
              texto: 'Cambiar el diseño de la prenda sin comprobar la máquina.',
              esCorrecta: false,
            },
            {
              id: 'c',
              texto:
                'Disminuir la inspección para recuperar el ritmo del módulo.',
              esCorrecta: false,
            },
            {
              id: 'd',
              texto:
                'Detener, revisar aguja y enhebrado, y validar otra muestra.',
              esCorrecta: true,
            },
          ],
          mensaje_correcto:
            'Se identifica la intervención controlada antes de reanudar una operación con defectos repetidos.',
          mensaje_incorrecto:
            'Se recomienda revisar nuevamente los contenidos del componente formativo para fortalecer la comprensión de los conceptos técnicos abordados.',
        },
        {
          id: 18,
          texto:
            '¿Cómo se calcula la densidad de puntada sobre un tramo de costura?',
          imagen: '@/assets/actividad/imagen8.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto:
                'Dividiendo el número de puntadas entre la longitud examinada.',
              esCorrecta: true,
            },
            {
              id: 'b',
              texto:
                'Multiplicando el grosor del hilo por el ancho de la tela.',
              esCorrecta: false,
            },
            {
              id: 'c',
              texto: 'Restando el margen de costura a la longitud del patrón.',
              esCorrecta: false,
            },
            {
              id: 'd',
              texto: 'Sumando la velocidad de máquina con el número de agujas.',
              esCorrecta: false,
            },
          ],
          mensaje_correcto:
            'Se demuestra comprensión de la relación entre puntadas contadas y longitud evaluada.',
          mensaje_incorrecto:
            'Se recomienda revisar nuevamente los contenidos del componente formativo para fortalecer la comprensión de los conceptos técnicos abordados.',
        },
        {
          id: 19,
          texto:
            '¿Qué indica una prenda cuya medida queda fuera de la tolerancia de la ficha técnica?',
          imagen: '@/assets/actividad/imagen9.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto:
                'Que puede aprobarse sin revisión cuando la costura está limpia.',
              esCorrecta: false,
            },
            {
              id: 'b',
              texto:
                'Que cumple automáticamente por conservar la referencia comercial.',
              esCorrecta: false,
            },
            {
              id: 'c',
              texto:
                'Que presenta una desviación dimensional que exige tratamiento técnico.',
              esCorrecta: true,
            },
            {
              id: 'd',
              texto:
                'Que debe aceptarse siempre que conserve el color especificado.',
              esCorrecta: false,
            },
          ],
          mensaje_correcto:
            'Se identifica la tolerancia dimensional como criterio verificable de conformidad del producto.',
          mensaje_incorrecto:
            'Se recomienda revisar nuevamente los contenidos del componente formativo para fortalecer la comprensión de los conceptos técnicos abordados.',
        },
        {
          id: 20,
          texto:
            '¿Qué criterio debe orientar la organización ergonómica de un puesto de ensamble?',
          imagen: '@/assets/actividad/imagen10.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto:
                'Mantener herramientas alejadas para ampliar los desplazamientos manuales.',
              esCorrecta: false,
            },
            {
              id: 'b',
              texto:
                'Ubicar recursos al alcance y evitar posturas y movimientos innecesarios.',
              esCorrecta: true,
            },
            {
              id: 'c',
              texto:
                'Elevar continuamente los hombros durante la operación repetitiva.',
              esCorrecta: false,
            },
            {
              id: 'd',
              texto:
                'Acumular piezas en cualquier ubicación disponible sobre la mesa.',
              esCorrecta: false,
            },
          ],
          mensaje_correcto:
            'Se comprende la importancia de disponer recursos de forma accesible y reducir exigencias posturales.',
          mensaje_incorrecto:
            'Se recomienda revisar nuevamente los contenidos del componente formativo para fortalecer la comprensión de los conceptos técnicos abordados.',
        },
      ],
      mensaje_final_aprobado:
        'Ha superado la actividad y demuestra apropiación de los contenidos relacionados con el ensamble industrial de prendas en tejido plano y de punto.',
      mensaje_final_reprobado:
        'No se ha superado la actividad. Se recomienda revisar nuevamente el componente formativo e intentar otra vez la actividad.',
    },
  }),
}
</script>
