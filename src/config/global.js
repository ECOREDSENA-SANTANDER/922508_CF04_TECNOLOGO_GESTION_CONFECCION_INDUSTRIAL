export default {
  global: {
    Name: 'Ensamble industrial de prendas en tejido plano y de punto',
    Description:
      'El componente aborda los requerimientos técnicos necesarios para organizar y ejecutar el ensamble industrial de prendas en tejido plano y tejido de punto. Comprende la interpretación de documentación técnica, materiales e insumos, selección y alistamiento de maquinaria y aditamentos, etapas de preparación, ensamble y terminación, modalidades de organización del proceso, secuencias de armado y parámetros técnicos de costura. Incluye además la identificación y control de irregularidades y defectos, la verificación del producto frente a la ficha técnica y la organización técnica y ergonómica del puesto de trabajo.',
    //imagenBannerPrincipal: '@/assets/curso/portada/banner-principal.svg',
    fondoBannerPrincipal: '@/assets/curso/portada/fondo-banner-principal.png',
    imagenesDecorativasBanner: [
      {
        clases: ['banner-principal-decorativo-1', 'd-none', 'd-lg-block'],
        imagen: '@/assets/curso/portada/banner-principal-decorativo-1.svg',
      },
      {
        clases: ['banner-principal-decorativo-2', 'd-none', 'd-lg-block'],
        imagen: '@/assets/curso/portada/banner-principal-decorativo-2.svg',
      },
    ],
  },
  menuPrincipal: {
    menu: [
      {
        nombreRuta: 'inicio',
        icono: 'fas fa-home',
        titulo: 'Volver al inicio',
      },
      {
        nombreRuta: 'introduccion',
        icono: 'fas fa-info-circle',
        titulo: 'Introducción',
        desarrolloContenidos: true,
      },
      {
        nombreRuta: 'tema1',
        numero: '1',
        titulo: 'Requerimientos técnicos del ensamble',
        desarrolloContenidos: true,
        subMenu: [
          {
            numero: '1.1',
            titulo: 'Terminología y documentación de confección',
            hash: 't_1_1',
          },
          {
            numero: '1.2',
            titulo: 'Materiales, insumos y especificaciones de costura',
            hash: 't_1_2',
          },
          {
            numero: '1.3',
            titulo: 'Maquinaria, aditamentos y alistamiento',
            hash: 't_1_3',
          },
        ],
      },
      {
        nombreRuta: 'tema2',
        numero: '2',
        titulo: 'Confección en tejido plano',
        desarrolloContenidos: true,
        subMenu: [
          {
            numero: '2.1',
            titulo: 'Preparación, ensamble y terminación',
            hash: 't_2_1',
          },
          {
            numero: '2.2',
            titulo: 'Modalidades de organización del ensamble',
            hash: 't_2_2',
          },
          {
            numero: '2.3',
            titulo: 'Operaciones y control de puntadas',
            hash: 't_2_3',
          },
        ],
      },
      {
        nombreRuta: 'tema3',
        numero: '3',
        titulo: 'Confección en tejido de punto',
        desarrolloContenidos: true,
        subMenu: [
          {
            numero: '3.1',
            titulo: 'Configuración de líneas y módulos',
            hash: 't_3_1',
          },
          {
            numero: '3.2',
            titulo: 'Secuencias de armado',
            hash: 't_3_2',
          },
        ],
      },
      {
        nombreRuta: 'tema4',
        numero: '4',
        titulo: 'Control técnico del ensamble',
        desarrolloContenidos: true,
        subMenu: [
          {
            numero: '4.1',
            titulo: 'Irregularidades y defectos',
            hash: 't_4_1',
          },
          {
            numero: '4.2',
            titulo: 'Parámetros de calidad del producto',
            hash: 't_4_2',
          },
          {
            numero: '4.3',
            titulo: 'Verificación frente a la ficha técnica',
            hash: 't_4_3',
          },
        ],
      },
      {
        nombreRuta: 'tema5',
        numero: '5',
        titulo: 'Organización del puesto',
        desarrolloContenidos: true,
        subMenu: [
          {
            numero: '5.1',
            titulo: 'Alistamiento técnico',
            hash: 't_5_1',
          },
          {
            numero: '5.2',
            titulo: 'Condiciones ergonómicas del módulo',
            hash: 't_5_2',
          },
        ],
      },
    ],
    subMenu: [
      {
        icono: 'fas fa-sitemap',
        titulo: 'Síntesis',
        nombreRuta: 'sintesis',
        desarrolloContenidos: true,
      },
      {
        nombreRuta: 'actividad',
        icono: 'far fa-question-circle',
        titulo: 'Actividad didáctica',
        desarrolloContenidos: true,
      },
      {
        nombreRuta: 'glosario',
        icono: 'fas fa-sort-alpha-down',
        titulo: 'Glosario',
      },
      {
        icono: 'fas fa-book',
        titulo: 'Referencias bibliográficas',
        nombreRuta: 'referencias',
      },
      {
        icono: 'fas fa-file-pdf',
        titulo: 'Descargar PDF',
        download: 'downloads/dist.pdf',
      },
      {
        icono: 'fas fa-download',
        titulo: 'Descargar material',
        download: 'downloads/material.zip',
      },
      {
        icono: 'far fa-registered',
        titulo: 'Créditos',
        nombreRuta: 'creditos',
      },
    ],
  },
  glosario: [
    {
      termino: 'Aditamento',
      significado:
        'dispositivo incorporado a una máquina para guiar, doblar, posicionar o alimentar material durante una operación.',
    },
    {
      termino: 'Alistamiento técnico',
      significado:
        'preparación de máquina, materiales, herramientas y parámetros antes de iniciar una operación.',
    },
    {
      termino: 'Costura',
      significado:
        'unión de dos o más materiales mediante puntadas u otro método de fijación definido para el producto.',
    },
    {
      termino: 'Defecto',
      significado:
        'característica no conforme que afecta la apariencia, resistencia, funcionalidad o especificación del producto.',
    },
    {
      termino: 'Densidad de puntada',
      significado:
        'cantidad de puntadas contenidas en una longitud determinada, frecuentemente expresada en puntadas por pulgada.',
    },
    {
      termino: 'Ensamble',
      significado:
        'proceso de integración progresiva de piezas y componentes hasta conformar una prenda.',
    },
    {
      termino: 'Fileteadora',
      significado:
        'máquina de confección que puede unir y cubrir bordes mediante puntadas formadas con varios hilos.',
    },
    {
      termino: 'Margen de costura',
      significado:
        'distancia entre el borde de corte y la línea de unión definida para la operación.',
    },
    {
      termino: 'Módulo de confección',
      significado:
        'grupo de puestos y operarios organizados para ejecutar un conjunto relacionado de operaciones.',
    },
    {
      termino: 'Operación',
      significado:
        'actividad específica realizada sobre una o varias piezas para avanzar en la construcción de la prenda.',
    },
    {
      termino: 'Recubridora',
      significado:
        'máquina empleada en acabados y costuras que requieren cobertura y capacidad de elongación, frecuente en tejido de punto.',
    },
    {
      termino: 'Secuencia de armado',
      significado:
        'orden técnico en que se realizan las operaciones necesarias para construir una prenda.',
    },
    {
      termino: 'Tejido plano',
      significado:
        'estructura textil formada por el entrecruzamiento de hilos de urdimbre y trama.',
    },
    {
      termino: 'Tolerancia',
      significado:
        'rango de variación permitido respecto a una medida o parámetro nominal.',
    },
    {
      termino: 'Trazabilidad',
      significado:
        'capacidad de relacionar una pieza, operación o producto con su referencia, lote, talla, versión y registros asociados.',
    },
  ],
  referencias: [
    {
      referencia:
        'ASTM International. (2025). Standard practice for stitches and seams (ASTM D6193-16:2025).',
      link: '',
    },
    {
      referencia:
        'Carr, H., & Latham, B. (2000). Carr and Latham’s technology of clothing manufacture (D. J. Tyler, Rev.; 3.ª ed.). Blackwell Science.',
      link: '',
    },
    {
      referencia:
        'Carvalho, M., Carvalho, H., Silva, L. F., & Ferreira, F. (2015). Sewing-room problems and solutions. En R. Nayak & R. Padhye (Eds.), Garment manufacturing technology (pp. 317–336). Woodhead Publishing.',
      link: '',
    },
    {
      referencia:
        'Cassidy, T. (2017). Knitwear design technology. En T. Cassidy & P. Goswami (Eds.), Textile and clothing design technology (pp. 441–461). CRC Press.',
      link: '',
    },
    {
      referencia:
        'Chatterjee, K. N., Jhanji, Y., Grover, T., Bansal, N., & Bhattacharyya, S. (2015). Selecting garment accessories, trims, and closures. En R. Nayak & R. Padhye (Eds.), Garment manufacturing technology (pp. 129–184). Woodhead Publishing.',
      link: '',
    },
    {
      referencia:
        'Choudhary, A. K., Sikka, M. P., & Bansal, P. (2018). The study of sewing damage and defects in garments. Research Journal of Textile and Apparel, 22(2), 109–125.',
      link: '',
    },
    {
      referencia:
        'Colovic, G. (2015). Sewing, stitches and seams. En R. Nayak & R. Padhye (Eds.), Garment manufacturing technology (pp. 247–273). Woodhead Publishing.',
      link: '',
    },
    {
      referencia:
        'Das, S., & Patnaik, A. (2015). Production planning in the apparel industry. En R. Nayak & R. Padhye (Eds.), Garment manufacturing technology (pp. 81–108). Woodhead Publishing.',
      link: '',
    },
    {
      referencia:
        'Decreto 1072 de 2015. (26 de mayo de 2015). Por medio del cual se expide el Decreto Único Reglamentario del Sector Trabajo. Diario Oficial No. 49.523.',
      link: '',
    },
    {
      referencia:
        'Delleman, N. J., & Dul, J. (2002). Sewing machine operation: Workstation adjustment, working posture, and workers’ perceptions. International Journal of Industrial Ergonomics, 30(6), 341–353.',
      link: '',
    },
    {
      referencia:
        'Glock, R. E., & Kunz, G. I. (2005). Apparel manufacturing: Sewn product analysis (4.ª ed.). Pearson/Prentice Hall.',
      link: '',
    },
    {
      referencia:
        'Groz-Beckert. (2015). Selecting the right needle: For the processing of knitted and woven fabrics.',
      link: '',
    },
    {
      referencia:
        'Gurarda, A. (2019). Seam performance of garments. En F. Uddin (Ed.), Textile manufacturing processes. IntechOpen.',
      link: '',
    },
    {
      referencia:
        'International Organization for Standardization. (1991a). Textiles - Seam types - Classification and terminology (ISO 4916:1991).',
      link: '',
    },
    {
      referencia:
        'International Organization for Standardization. (1991b). Textiles - Stitch types - Classification and terminology (ISO 4915:1991).',
      link: '',
    },
    {
      referencia:
        'International Organization for Standardization. (2004a). Textiles - Determination of the slippage resistance of yarns at a seam in woven fabrics - Part 1: Fixed seam opening method (ISO 13936-1:2004).',
      link: '',
    },
    {
      referencia:
        'International Organization for Standardization. (2004b). Textiles - Determination of the slippage resistance of yarns at a seam in woven fabrics - Part 2: Fixed load method (ISO 13936-2:2004).',
      link: '',
    },
    {
      referencia:
        'International Organization for Standardization. (2005). Industrial sewing machines - Safety requirements for sewing machines, units and systems (ISO 10821:2005).',
      link: '',
    },
    {
      referencia:
        'International Organization for Standardization. (2014). Textiles - Seam tensile properties of fabrics and made-up textile articles - Part 1: Determination of maximum force to seam rupture using the strip method (ISO 13935-1:2014).',
      link: '',
    },
    {
      referencia:
        'International Organization for Standardization. (2016). Textiles - Universal system for designating linear density (Tex System) (ISO 1144:2016).',
      link: '',
    },
    {
      referencia:
        'International Organization for Standardization. (2026). Textiles - Seam tensile properties of fabrics and made-up textile articles—Part 2: Determination of maximum force to seam rupture using the grab method (ISO 13935-2:2026).',
      link: '',
    },
    {
      referencia:
        'International Organization for Standardization & Commission Internationale de l’Éclairage. (2025). Light and lighting - Lighting of work places - Part 1: Indoor (ISO/CIE 8995-1:2025).',
      link: '',
    },
    {
      referencia:
        'Jana, P. (2015). Sewing equipment and work aids. En R. Nayak & R. Padhye (Eds.), Garment manufacturing technology (pp. 275–315). Woodhead Publishing.',
      link: '',
    },
    {
      referencia:
        'Kalaoğlu, F., & Sarıçam, C. (2007). Analysis of modular manufacturing system in clothing industry by using simulation. Fibres & Textiles in Eastern Europe, 15(3), 93–96.',
      link: '',
    },
    {
      referencia:
        'Kechi, A. (2014). Effects of dynamic loading of sewing process and viscoelastic property of threads on seam puckering. Journal of Textile and Apparel, Technology and Management, 8(4).',
      link: '',
    },
    {
      referencia:
        'Kincade, D. H., Kim, J., & Kanakadurga, K. S. (2013). An empirical investigation of apparel production systems and product line groups through the use of collar designs. Journal of Textile and Apparel, Technology and Management, 8(1).',
      link: '',
    },
    {
      referencia:
        'Milosavljevic, A., Petrovic, V., Jordeva, S., Djordjic, D., & Novakovic, M. (2025). Influence of stitch density on seam strength in cotton fabrics. AATCC Journal of Research, 12(3).',
      link: '',
    },
    {
      referencia:
        'Moin, C. J., Sarwar, F., & Doulah, A. B. M. S. (2013). Investigation of a hybrid production system for mass-customization apparel manufacturing. Journal of Textile and Apparel, Technology and Management, 8(3).',
      link: '',
    },
    {
      referencia:
        'Nayak, R., & Padhye, R. (Eds.). (2015). Garment manufacturing technology. Woodhead Publishing.',
      link: '',
    },
    {
      referencia:
        'Sarache Castro, W. A., Cespón Castro, R., Ibarra Mirón, S., & Alonso Martínez, P. U. (2004). Modular manufacturing: An alternative to improve the competitiveness in the clothing industry. International Journal of Clothing Science and Technology, 16(3), 301–309.',
      link: '',
    },
    {
      referencia:
        'Senanayake, M. (2015). Product development in the apparel industry. En R. Nayak & R. Padhye (Eds.), Garment manufacturing technology (pp. 21–57). Woodhead Publishing.',
      link: '',
    },
    {
      referencia:
        'Tyler, D. J. (2008). Carr and Latham’s technology of clothing manufacture (4.ª ed.). Wiley-Blackwell.',
      link: '',
    },
    {
      referencia:
        'Wang, P.-C., Rempel, D. M., Harrison, R. J., Chan, J., & Ritz, B. R. (2007). Work-organisational and personal factors associated with upper body musculoskeletal disorders among sewing machine operators. Occupational and Environmental Medicine, 64(12), 806–813.',
      link: '',
    },
    {
      referencia:
        'Wright, S., Dickson, D., & McKinley, J. (2016). T is for T-shirts (Guía C-210). New Mexico State University, College of Agricultural, Consumer and Environmental Sciences.',
      link: '',
    },
  ],
  creditos: [
    {
      titulo: 'ECOSISTEMA DE RECURSOS EDUCATIVOS DIGITALES',
      autores: [
        {
          nombre: 'Claudia Johanna Gómez Pérez',
          cargo:
            'Profesional G06. Responsable Ecosistema Virtual de Recursos Educativos Digitales',
          centro: 'Centro Agroturístico - Regional Santander',
        },
        {
          nombre: 'Edison Eduardo Mantilla Cuadros',
          cargo: 'Responsable de línea de producción',
          centro: 'Centro Agroturístico - Regional Santander',
        },
      ],
    },
    {
      titulo: 'CONTENIDO INSTRUCCIONAL',
      autores: [
        {
          nombre: 'Paola Angélica Castro Salazar',
          cargo: 'Experta temática',
          centro: 'Centro Agroturístico - Regional Santander',
        },
        {
          nombre: 'Erika Fernanda Mejía Pinzón',
          cargo: 'Evaluadora instruccional',
          centro: 'Centro Agroturístico - Regional Santander',
        },
      ],
    },
    {
      titulo: 'DISEÑO Y DESARROLLO DE RECURSOS EDUCATIVOS DIGITALES',
      autores: [
        {
          nombre: 'Marcos Yamid Rubiano Avellaneda',
          cargo: 'Diseñador de contenidos',
          centro: 'Centro Agroturístico - Regional Santander',
        },
        {
          nombre: 'Pedro Alonso Bolivar González',
          cargo: 'Desarrollador <em>full stack</em>',
          centro: 'Centro Agroturístico - Regional Santander',
        },
        {
          nombre: 'johann teran carvajal',
          cargo: 'Animador y productor audiovisual',
          centro: 'Centro Agroturístico - Regional Santander',
        },
      ],
    },
    {
      titulo: 'VALIDACIÓN RECURSO EDUCATIVO DIGITAL',
      autores: [
        {
          nombre: '',
          cargo: 'Validadora de recursos educativos digitales',
          centro: 'Centro Agroturístico - Regional Santander',
        },
        {
          nombre: '',
          cargo: 'Evaluadora de contenidos inclusivos y accesibles',
          centro: 'Centro Agroturístico - Regional Santander',
        },
      ],
    },
  ],
  creditosAdicionales: {
    imagenes:
      'Fotografías y vectores tomados de <a href="https://www.freepik.es/" target="_blank">www.freepik.es</a>, <a href="https://www.shutterstock.com/" target="_blank">www.shutterstock.com</a>, <a href="https://unsplash.com/" target="_blank">unsplash.com </a>y <a href="https://www.flaticon.com/" target="_blank">www.flaticon.com</a>',
    creativeCommons:
      'Licencia creative commons CC BY-NC-SA<br><a href="https://creativecommons.org/licenses/by-nc-sa/2.0/" target="_blank">ver licencia</a>',
  },
}
