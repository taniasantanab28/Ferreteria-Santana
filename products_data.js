(function () {
  "use strict";

  // Catálogo unificado con tus 23 productos iniciales + las familias restantes del inventario.
  window.__PRODUCTS__ = [
  {
    "id": "p-0001",
    "name": "Cruz dúctil",
    "category": "fittings",
    "icon": "tee",
    "price": "",
    "unit": "",
    "desc": "Accesorio de hierro dúctil en forma de cruz con cuatro salidas, diseñado para ramificar y distribuir el flujo en tuberías de agua a alta presión."
  },
  {
    "id": "p-0002",
    "name": "Abrazadera toma domiciliaria",
    "category": "reparacion",
    "icon": "wrench",
    "price": "",
    "unit": "",
    "desc": "Abrazadera diseñada para realizar derivaciones o tomas de agua potable directamente desde la tubería principal hacia el servicio domiciliario de forma rápida y segura."
  },
  {
    "id": "p-0003",
    "name": "Reducción dúctil",
    "category": "fittings",
    "icon": "tee",
    "price": "",
    "unit": "",
    "desc": "Accesorio de hierro dúctil diseñado para conectar tuberías de diferente diámetro, permitiendo la transición suave del flujo y la adaptación de presiones en la red."
  },
  {
    "id": "p-0004",
    "name": "Válvula resistente AWWAC515",
    "category": "valvulas",
    "icon": "valve",
    "price": "",
    "unit": "",
    "desc": "Válvula de compuerta con asiento elástico fabricada bajo norma AWWA C515, diseñada en hierro dúctil para un sellado hermético y control eficiente de flujo a alta presión en redes de agua potable."
  },
  {
    "id": "p-0005",
    "name": "Codo dúctil",
    "category": "fittings",
    "icon": "elbow",
    "price": "",
    "unit": "",
    "desc": "Accesorio de hierro dúctil que permite cambiar la dirección o el ángulo en un trazado de tuberías, ofreciendo alta resistencia a la presión y a los impactos."
  },
  {
    "id": "p-0006",
    "name": "Válvula mariposa sigma flow",
    "category": "valvulas",
    "icon": "valve",
    "price": "",
    "unit": "",
    "desc": "Válvula de corte y regulación de disco giratorio (tipo mariposa), diseñada para ofrecer un control preciso del caudal con baja pérdida de carga y excelente hermeticidad en redes hidráulicas."
  },
  {
    "id": "p-0007",
    "name": "Válvula vastago saliente AWWAC515",
    "category": "valvulas",
    "icon": "valve",
    "price": "",
    "unit": "",
    "desc": "Válvula de compuerta con indicador visual de apertura (vástago ascendente/saliente) bajo norma AWWA C515, ideal para sistemas contra incendio y plantas donde se requiere verificar el estado de la válvula a simple vista."
  },
  {
    "id": "p-0008",
    "name": "Válvula check resiliente",
    "category": "valvulas",
    "icon": "valve",
    "price": "",
    "unit": "",
    "desc": "Válvula de retención con obturador o disco recubierto de elastómero (asiento elástico), diseñada para permitir el flujo en una sola dirección y prevenir el retorno o golpe de ariete con un cierre silencioso y 100% hermético."
  },
  {
    "id": "p-0009",
    "name": "Abrazadera para toma hierro dúctil",
    "category": "reparacion",
    "icon": "bolt",
    "price": "",
    "unit": "",
    "desc": "Abrazadera de alta resistencia fabricada en hierro dúctil, diseñada para realizar derivaciones y tomas domiciliarias directas en redes de agua potable, garantizando una excelente sujeción y sellado sobre la tubería."
  },
  {
    "id": "p-0010",
    "name": "Válvula asiento de bronce AWWAC500",
    "category": "valvulas",
    "icon": "valve",
    "price": "",
    "unit": "",
    "desc": "Válvula de compuerta de cuerpo metálico con asientos de bronce bajo norma AWWA C500, diseñada para ofrecer alta resistencia a la corrosión y larga vida útil en el corte de flujo de líneas hidráulicas principales."
  },
  {
    "id": "p-0011",
    "name": "Válvula mariposa AWWAC504",
    "category": "valvulas",
    "icon": "valve",
    "price": "",
    "unit": "",
    "desc": "Válvula de mariposa de servicio pesado fabricada bajo norma AWWA C504, diseñada para el cierre y regulación eficiente de grandes caudales de agua potable y sistemas de tratamiento."
  },
  {
    "id": "p-0012",
    "name": "Cople acerrojado",
    "category": "fittings",
    "icon": "bolt",
    "price": "",
    "unit": "",
    "desc": "Cople de unión mecánica con sistema de traba o acerrojamiento que evita el desacoplamiento de las tuberías por fuerzas de empuje o presión, garantizando una junta hermética y rígida."
  },
  {
    "id": "p-0013",
    "name": "Filtro Y",
    "category": "valvulas",
    "icon": "valve",
    "price": "",
    "unit": "",
    "desc": "Dispositivo de filtrado con malla interna retenedora, diseñado en forma de \"Y\" para capturar sólidos y partículas en suspensión, protegiendo las válvulas y equipos de la red contra obstrucciones y desgaste."
  },
  {
    "id": "p-0014",
    "name": "Adaptador acerrojado",
    "category": "fittings",
    "icon": "bolt",
    "price": "",
    "unit": "",
    "desc": "Conector mecánico que permite acoplar tuberías de distintos materiales asegurando la junta contra desplazamientos por presión mediante su sistema de sujeción acerrojado."
  },
  {
    "id": "p-0015",
    "name": "Válvula dúo check",
    "category": "valvulas",
    "icon": "valve",
    "price": "",
    "unit": "",
    "desc": "Válvula de retención de doble plato (tipo Wafer) accionada por resorte, diseñada para prevenir el reflujo con un cierre rápido e instantáneo que minimiza el golpe de ariete en espacios reducidos."
  },
  {
    "id": "p-0016",
    "name": "Cople universal",
    "category": "fittings",
    "icon": "bolt",
    "price": "",
    "unit": "",
    "desc": "Cople de acoplamiento flexible con amplio rango de tolerancia, diseñado para unir tuberías de diferentes materiales (como PVC, hierro dúctil, acero o asbesto-cemento) de forma rápida y hermética."
  },
  {
    "id": "p-0017",
    "name": "Adaptador bridado universal",
    "category": "fittings",
    "icon": "bolt",
    "price": "",
    "unit": "",
    "desc": "Accesorio mecánico de amplio rango diseñado para conectar tuberías de diversos materiales (PVC, hierro dúctil, acero) directamente a bridas o componentes bridados, garantizando una unión firme y hermética."
  },
  {
    "id": "p-0018",
    "name": "Tee dúctil",
    "category": "fittings",
    "icon": "tee",
    "price": "",
    "unit": "",
    "desc": "Accesorio de hierro dúctil en forma de \"T\" diseñado para realizar ramificaciones a 90 grados en líneas de conducción de agua, ofreciendo alta resistencia a la presión hidráulica."
  },
  {
    "id": "p-0019",
    "name": "Tee partida",
    "category": "reparacion",
    "icon": "tee",
    "price": "",
    "unit": "",
    "desc": "Accesorio dividido en dos secciones que se ensambla directamente sobre una tubería existente para realizar una derivación o conexión en caliente sin interrumpar el flujo de la red."
  },
  {
    "id": "p-0020",
    "name": "Abrazadera de reparación",
    "category": "reparacion",
    "icon": "bolt",
    "price": "",
    "unit": "",
    "desc": "Abrazadera metálica con empaque elastomérico interno, diseñada para sellar rápidamente fisuras, grietas o roturas en tuberías de diversos materiales sin necesidad de reemplazar el tramo dañado."
  },
  {
    "id": "p-0021",
    "name": "Marco con tapa",
    "category": "reparacion",
    "icon": "wrench",
    "price": "",
    "unit": "",
    "desc": "Conjunto de estructura y cubierta hermética o de alta resistencia (en hierro dúctil o polimérico), diseñado para resguardar cajas de válvulas, medidores o registros de inspección frente al tráfico y la intemperie."
  },
  {
    "id": "p-0022",
    "name": "Cople unión mixto",
    "category": "fittings",
    "icon": "bolt",
    "price": "",
    "unit": "",
    "desc": "Cople de acoplamiento mecánico diseñado para unir tuberías de diferente material o diámetro exterior, absorbiendo desalineaciones y garantizando una junta hermética y flexible."
  },
  {
    "id": "p-0024",
    "name": "Brocal dúctil",
    "category": "reparacion",
    "icon": "wrench",
    "price": "",
    "unit": "",
    "desc": "Conjunto de marco y tapa fabricado en hierro dúctil de alta resistencia, diseñado para instalarse en pozo de visita o registros de alcantarillado y drenaje, soportando cargas de tráfico pesado y previniendo accesos no autorizados."
  },
  {
    "id": "p-0025",
    "name": "ABRAZADERA DE ACERO AL CARBON DE 510MM",
    "category": "reparacion",
    "icon": "wrench",
    "price": "",
    "unit": "",
    "desc": "Familia de productos ABRAZADERA DE ACERO AL CARBON DE 510MM. Medidas disponibles: (20\" X 1/2\")."
  },
  {
    "id": "p-0026",
    "name": "ABRAZADERA DE ACERO AL CARBON EN 405MM SALIDA 2\"",
    "category": "reparacion",
    "icon": "wrench",
    "price": "",
    "unit": "",
    "desc": "Familia de productos ABRAZADERA DE ACERO AL CARBON EN 405MM SALIDA 2\". Medidas disponibles: (16\")."
  },
  {
    "id": "p-0027",
    "name": "ABRAZADERA DE ACERO AL CARBON EN 455MM SALIDA 3/4\"",
    "category": "reparacion",
    "icon": "wrench",
    "price": "",
    "unit": "",
    "desc": "Familia de productos ABRAZADERA DE ACERO AL CARBON EN 455MM SALIDA 3/4\". Medidas disponibles: (18\")."
  },
  {
    "id": "p-0028",
    "name": "ABRAZADERA DE ACERO INOX. AMPLIO RANGO",
    "category": "reparacion",
    "icon": "wrench",
    "price": "",
    "unit": "",
    "desc": "Familia de productos ABRAZADERA DE ACERO INOX. AMPLIO RANGO. Medidas disponibles: 6\"."
  },
  {
    "id": "p-0029",
    "name": "ABRAZADERA DE BORNCE \"F\" NPT",
    "category": "reparacion",
    "icon": "wrench",
    "price": "",
    "unit": "",
    "desc": "Familia de productos ABRAZADERA DE BORNCE \"F\" NPT. Medidas disponibles: (3\"X 1/2\"), (3\"X 3/4\")."
  },
  {
    "id": "p-0030",
    "name": "ABRAZADERA DE BRONCE \"F\" NPT",
    "category": "reparacion",
    "icon": "wrench",
    "price": "",
    "unit": "",
    "desc": "Familia de productos ABRAZADERA DE BRONCE \"F\" NPT. Medidas disponibles: ( 2\"X 1/2\" ), 2\" X 3/4\", 6\" X 1/2\", 6\" X 3/4\", 8\" X 3/4\"."
  },
  {
    "id": "p-0031",
    "name": "ABRAZADERA DE BRONCE F NPT",
    "category": "reparacion",
    "icon": "wrench",
    "price": "",
    "unit": "",
    "desc": "Familia de productos ABRAZADERA DE BRONCE F NPT. Medidas disponibles: (4 X 1\"), (4 X 3/4\")."
  },
  {
    "id": "p-0032",
    "name": "ABRAZADERA DE BRONCE F\"NPT",
    "category": "reparacion",
    "icon": "wrench",
    "price": "",
    "unit": "",
    "desc": "Familia de productos ABRAZADERA DE BRONCE F\"NPT. Medidas disponibles: (4\" X 1/2)."
  },
  {
    "id": "p-0033",
    "name": "ABRAZADERA DE REPARACION. SIGMA FLOW DOBLE PANEL DE 16\"X12\"",
    "category": "reparacion",
    "icon": "wrench",
    "price": "",
    "unit": "",
    "desc": "Familia de productos ABRAZADERA DE REPARACION. SIGMA FLOW DOBLE PANEL DE 16\"X12\". Medidas disponibles: (437mm a 462mm)."
  },
  {
    "id": "p-0034",
    "name": "ABRAZADERA EN ACERO",
    "category": "reparacion",
    "icon": "wrench",
    "price": "",
    "unit": "",
    "desc": "Familia de productos ABRAZADERA EN ACERO. Medidas disponibles: (405mm x 1\")."
  },
  {
    "id": "p-0035",
    "name": "ABRAZADERA EN ACERO DE 16\"",
    "category": "reparacion",
    "icon": "wrench",
    "price": "",
    "unit": "",
    "desc": "Familia de productos ABRAZADERA EN ACERO DE 16\". Medidas disponibles: (460mm X 1\"), (460mm X 1/2\")."
  },
  {
    "id": "p-0036",
    "name": "ABRAZADERA EN FO.FO",
    "category": "reparacion",
    "icon": "wrench",
    "price": "",
    "unit": "",
    "desc": "Familia de productos ABRAZADERA EN FO.FO. Medidas disponibles: ( 105mm x 1\" ), ( 105mm x 1/2\" ), ( 105mm x 3/4\" ), ( 120mm x 1\" ), ( 120mm x 1/2\" ), ( 120mm x 11/4\" ), ( 120mm x 3/4\" ), ( 130mm x 1\" ), ( 130mm x 3/4\" ), ( 165mm x 1\" ), ( 165mm x 1/2\" ), ( 165mm x 3/4\" ), ( 175mm x 1\" ), ( 175mm x 1/2\" ), ( 175mm x 3/4\" ), ( 180mm x 1/2\"  ), ( 185mm x 1\"  ), ( 185mm x 1/2\" ), ( 185mm x 3/4\" ), ( 205mm x 1\" ), ( 205mm x 1/2\" ), ( 205mm x 3/4\" ), ( 225mm x 1\" ), ( 225mm x 1/2\" ), ( 225mm x 3/4\" ), ( 240mm x 1\" ), ( 240mm x 1/2\" ), ( 240mm x 3/4\" ), ( 255mm x 1\" ), ( 255mm x 1/2\" ), ( 255mm x 3/4\" ), ( 285mm x 1/2\" ), ( 290mm x 1/2\" ), ( 295mm x 1\" ), ( 295mm x 1/2\" ), ( 295mm x 3/4\" ), ( 320mm x 1\" ), ( 320mm x 1/2\" ), ( 320mm x 3/4\" ), ( 340mm x 1\" ), ( 340mm x 3/4\" ), ( 355mm x 1\" ), ( 355mm x 1/2\" ), ( 355mm x 3/4\" ), ( 360mm x 1\" ), ( 360mm x 1/2\" ), ( 510mm x 1/2\" ), ( 65mm x 1\" ), ( 65mm x 1/2\" ), ( 65mm x 3/4\" ), ( 75mm x 1\" ), ( 75mm x 1/2\" ), ( 75mm x 3/4\" ), ( 90mm x 1\" ), ( 90mm x 1/2\" ), ( 90mm x 3/4\" ), (135mm X 1\"), (275mm x 1\"), (275mm x 1/2\"), (275mm x 3/4\")."
  },
  {
    "id": "p-0037",
    "name": "ABRAZADERA EN FO.FO. 12\" P/PVC ING",
    "category": "reparacion",
    "icon": "wrench",
    "price": "",
    "unit": "",
    "desc": "Familia de productos ABRAZADERA EN FO.FO. 12\" P/PVC ING. Medidas disponibles: ( 345mm x 1/2\" )."
  },
  {
    "id": "p-0038",
    "name": "ABRAZADERA EN FO.FO. P/A.C. 12\"",
    "category": "reparacion",
    "icon": "wrench",
    "price": "",
    "unit": "",
    "desc": "Familia de productos ABRAZADERA EN FO.FO. P/A.C. 12\". Medidas disponibles: ( 340mm x 1/2\" )."
  },
  {
    "id": "p-0039",
    "name": "ABRAZADERA EN FO.FO. P/A.C. 4\"",
    "category": "reparacion",
    "icon": "wrench",
    "price": "",
    "unit": "",
    "desc": "Familia de productos ABRAZADERA EN FO.FO. P/A.C. 4\". Medidas disponibles: ( 130mm x 1/2\" )."
  },
  {
    "id": "p-0040",
    "name": "ABRAZADERA EN FOFO",
    "category": "reparacion",
    "icon": "wrench",
    "price": "",
    "unit": "",
    "desc": "Familia de productos ABRAZADERA EN FOFO. Medidas disponibles: (85mm X 1/2)."
  },
  {
    "id": "p-0041",
    "name": "ABRAZADERA EN P.V.C. DE ( 11/2\" x 3/4\" S/INGLES",
    "category": "reparacion",
    "icon": "wrench",
    "price": "",
    "unit": "",
    "desc": "Familia de productos ABRAZADERA EN P.V.C. DE ( 11/2\" x 3/4\" S/INGLES."
  },
  {
    "id": "p-0042",
    "name": "ABRAZADERA EN P.V.C. S/INGLES",
    "category": "reparacion",
    "icon": "wrench",
    "price": "",
    "unit": "",
    "desc": "Familia de productos ABRAZADERA EN P.V.C. S/INGLES. Medidas disponibles: ( 11/2\" x 1/2\" ), ( 2\" x 1\" ), ( 2\" x 1/2\" ), ( 2\" x 3/4\" ), ( 21/2\" x 1\" ), ( 21/2\" x 1/2\" ), ( 21/2\" x 3/4\" ), ( 3\" X 3/4\" ), ( 3\" x 1\" ), ( 3\" x 1/2\" ), ( 4\" X 3/4\"  ), ( 4\" x 1\" ), ( 4\" x 1/2\" ), ( 6\" x 1\" ), ( 6\" x 1/2\" ), ( 6\" x 3/4\" ), ( 8\" x 1\" ), ( 8\" x 1/2\" ), ( 8\" x 3/4\" )."
  },
  {
    "id": "p-0043",
    "name": "ABRAZADERA EN P.V.C. S/METRICO",
    "category": "reparacion",
    "icon": "wrench",
    "price": "",
    "unit": "",
    "desc": "Familia de productos ABRAZADERA EN P.V.C. S/METRICO. Medidas disponibles: ( 10\" x 1\" ), ( 10\" x 1/2\" ), ( 10\" x 3/4\" ), ( 6\" x 1\" ), ( 6\" x 1/2\" ), ( 6\" x 3/4\" ), ( 8\" x 1\" ), ( 8\" x 1/2\" ), ( 8\" x 3/4\" )."
  },
  {
    "id": "p-0044",
    "name": "ABRAZADERA FO.FO. COMPLETA EN 330MM SALIDA 1\"",
    "category": "reparacion",
    "icon": "wrench",
    "price": "",
    "unit": "",
    "desc": "Familia de productos ABRAZADERA FO.FO. COMPLETA EN 330MM SALIDA 1\". Medidas disponibles: (12\")."
  },
  {
    "id": "p-0045",
    "name": "ABRAZADERA P/TOMA DOMICILIARIA H.D. MULTIRANGO 110 A 135 MM",
    "category": "reparacion",
    "icon": "wrench",
    "price": "",
    "unit": "",
    "desc": "Familia de productos ABRAZADERA P/TOMA DOMICILIARIA H.D. MULTIRANGO 110 A 135 MM. Medidas disponibles: (4\"x1/2\")."
  },
  {
    "id": "p-0046",
    "name": "ABRAZADERA REPARACION DE 10\" x 12\"",
    "category": "reparacion",
    "icon": "wrench",
    "price": "",
    "unit": "",
    "desc": "Familia de productos ABRAZADERA REPARACION DE 10\" x 12\". Medidas disponibles: ( 270mm x 280mm )."
  },
  {
    "id": "p-0047",
    "name": "ABRAZADERA REPARACION DE 12\" x 12\" POWERSEAL",
    "category": "reparacion",
    "icon": "wrench",
    "price": "",
    "unit": "",
    "desc": "Familia de productos ABRAZADERA REPARACION DE 12\" x 12\" POWERSEAL. Medidas disponibles: ( 320mm x 330mm )."
  },
  {
    "id": "p-0048",
    "name": "ABRAZADERA REPARACION DE 18\" x 12\"",
    "category": "reparacion",
    "icon": "wrench",
    "price": "",
    "unit": "",
    "desc": "Familia de productos ABRAZADERA REPARACION DE 18\" x 12\". Medidas disponibles: ( 488mm x 507mm )."
  },
  {
    "id": "p-0049",
    "name": "ABRAZADERA REPARACION DE 20\" x 12\"",
    "category": "reparacion",
    "icon": "wrench",
    "price": "",
    "unit": "",
    "desc": "Familia de productos ABRAZADERA REPARACION DE 20\" x 12\". Medidas disponibles: ( 495mm x 507mm )."
  },
  {
    "id": "p-0050",
    "name": "ABRAZADERA REPARACION DE 24\" x 24\"",
    "category": "reparacion",
    "icon": "wrench",
    "price": "",
    "unit": "",
    "desc": "Familia de productos ABRAZADERA REPARACION DE 24\" x 24\". Medidas disponibles: ( 652mm x 683mm )."
  },
  {
    "id": "p-0051",
    "name": "ABRAZADERA REPARACION DE 3\" a 8\" ) POWERSEAL",
    "category": "reparacion",
    "icon": "wrench",
    "price": "",
    "unit": "",
    "desc": "Familia de productos ABRAZADERA REPARACION DE 3\" a 8\" ) POWERSEAL. Medidas disponibles: ( 95mm a 102mm )."
  },
  {
    "id": "p-0052",
    "name": "ABRAZADERA REPARACION DE 3\" x 8\" POWERSEAL",
    "category": "reparacion",
    "icon": "wrench",
    "price": "",
    "unit": "",
    "desc": "Familia de productos ABRAZADERA REPARACION DE 3\" x 8\" POWERSEAL. Medidas disponibles: ( 88mm a 94mm )."
  },
  {
    "id": "p-0053",
    "name": "ABRAZADERA REPARACION DE 4\" x 8\"",
    "category": "reparacion",
    "icon": "wrench",
    "price": "",
    "unit": "",
    "desc": "Familia de productos ABRAZADERA REPARACION DE 4\" x 8\". Medidas disponibles: (113mm x 120mm)."
  },
  {
    "id": "p-0054",
    "name": "ABRAZADERA REPARACION DE 4\" x 8\" POWERSEAL",
    "category": "reparacion",
    "icon": "wrench",
    "price": "",
    "unit": "",
    "desc": "Familia de productos ABRAZADERA REPARACION DE 4\" x 8\" POWERSEAL. Medidas disponibles: ( 126mm x 136mm )."
  },
  {
    "id": "p-0055",
    "name": "ABRAZADERA REPARACION DE 6\" x 8\" POWERSEAL",
    "category": "reparacion",
    "icon": "wrench",
    "price": "",
    "unit": "",
    "desc": "Familia de productos ABRAZADERA REPARACION DE 6\" x 8\" POWERSEAL. Medidas disponibles: ( 167mm x 177mm )."
  },
  {
    "id": "p-0056",
    "name": "ABRAZADERA REPARACION DE 8\" x 8\"",
    "category": "reparacion",
    "icon": "wrench",
    "price": "",
    "unit": "",
    "desc": "Familia de productos ABRAZADERA REPARACION DE 8\" x 8\". Medidas disponibles: ( 202mm x 212mm ), ( 217mm x 227mm ), ( 228mm x 248mm )."
  },
  {
    "id": "p-0057",
    "name": "ABRAZADERA REPARCION DE 4\" x 10\" POWERSEAL",
    "category": "reparacion",
    "icon": "wrench",
    "price": "",
    "unit": "",
    "desc": "Familia de productos ABRAZADERA REPARCION DE 4\" x 10\" POWERSEAL. Medidas disponibles: ( 120mm a 131mm )."
  },
  {
    "id": "p-0058",
    "name": "ABRAZADERA SIN FIN",
    "category": "reparacion",
    "icon": "wrench",
    "price": "",
    "unit": "",
    "desc": "Familia de productos ABRAZADERA SIN FIN. Medidas disponibles: (3\")."
  },
  {
    "id": "p-0059",
    "name": "ABRAZADERA SIN FIN INOXIDABLE",
    "category": "reparacion",
    "icon": "wrench",
    "price": "",
    "unit": "",
    "desc": "Familia de productos ABRAZADERA SIN FIN INOXIDABLE. Medidas disponibles: ( 1/2\" a 1\" )."
  },
  {
    "id": "p-0060",
    "name": "ADAPTADOR 3\" P/TANQUE PVC/EPDM RH X RH",
    "category": "fittings",
    "icon": "tank",
    "price": "",
    "unit": "",
    "desc": "Familia de productos ADAPTADOR 3\" P/TANQUE PVC/EPDM RH X RH."
  },
  {
    "id": "p-0061",
    "name": "ADAPTADOR CON ROSCA DE P.V.C. PARA VALVULA ALFALFERA",
    "category": "valvulas",
    "icon": "valve",
    "price": "",
    "unit": "",
    "desc": "Familia de productos ADAPTADOR CON ROSCA DE P.V.C. PARA VALVULA ALFALFERA. Medidas disponibles: ( 10\" )."
  },
  {
    "id": "p-0062",
    "name": "ADAPTADOR DE BRIDA UNIVERSAL",
    "category": "fittings",
    "icon": "bolt",
    "price": "",
    "unit": "",
    "desc": "Familia de productos ADAPTADOR DE BRIDA UNIVERSAL. Medidas disponibles: 20\"."
  },
  {
    "id": "p-0063",
    "name": "ADAPTADOR DE BRIDA UNIVERSAL 159 A 184mm",
    "category": "fittings",
    "icon": "bolt",
    "price": "",
    "unit": "",
    "desc": "Familia de productos ADAPTADOR DE BRIDA UNIVERSAL 159 A 184mm. Medidas disponibles: (6\")."
  },
  {
    "id": "p-0064",
    "name": "ADAPTADOR DE BRIDA UNIVERSAL DE 12\" DE 322 A 342MM",
    "category": "fittings",
    "icon": "bolt",
    "price": "",
    "unit": "",
    "desc": "Familia de productos ADAPTADOR DE BRIDA UNIVERSAL DE 12\" DE 322 A 342MM."
  },
  {
    "id": "p-0065",
    "name": "ADAPTADOR DE BRIDA UNIVERSAL DE 12\" DE 324 A 365MM",
    "category": "fittings",
    "icon": "bolt",
    "price": "",
    "unit": "",
    "desc": "Familia de productos ADAPTADOR DE BRIDA UNIVERSAL DE 12\" DE 324 A 365MM."
  },
  {
    "id": "p-0066",
    "name": "ADAPTADOR DE BRIDA UNIVERSAL DE 8\" DE 218 A 235MM",
    "category": "fittings",
    "icon": "bolt",
    "price": "",
    "unit": "",
    "desc": "Familia de productos ADAPTADOR DE BRIDA UNIVERSAL DE 8\" DE 218 A 235MM."
  },
  {
    "id": "p-0067",
    "name": "ADAPTADOR DE BRIDA UNIVERSAL FO.FO",
    "category": "fittings",
    "icon": "bolt",
    "price": "",
    "unit": "",
    "desc": "Familia de productos ADAPTADOR DE BRIDA UNIVERSAL FO.FO. Medidas disponibles: ( 10\" ), ( 3\" ), ( 4\" ), ( 6\" ), ( 8\" )."
  },
  {
    "id": "p-0068",
    "name": "ADAPTADOR DE P.V.C. SANIT. CESPOL",
    "category": "tuberia",
    "icon": "pipe",
    "price": "",
    "unit": "",
    "desc": "Familia de productos ADAPTADOR DE P.V.C. SANIT. CESPOL. Medidas disponibles: ( 32mm ), ( 40mm )."
  },
  {
    "id": "p-0069",
    "name": "ADAPTADOR DE P.V.C. SANIT. GRAL. CAMP",
    "category": "tuberia",
    "icon": "pipe",
    "price": "",
    "unit": "",
    "desc": "Familia de productos ADAPTADOR DE P.V.C. SANIT. GRAL. CAMP. Medidas disponibles: ( 11/2\" ), ( 2\" ), ( 3\" ), ( 4\" )."
  },
  {
    "id": "p-0070",
    "name": "ADAPTADOR DE P.V.C. SANIT. GRAL. ESP",
    "category": "tuberia",
    "icon": "pipe",
    "price": "",
    "unit": "",
    "desc": "Familia de productos ADAPTADOR DE P.V.C. SANIT. GRAL. ESP. Medidas disponibles: ( 11/2\" ), ( 2\" ), ( 3\" ), ( 4\" )."
  },
  {
    "id": "p-0071",
    "name": "ADAPTADOR ESPIGA DE P.V.C",
    "category": "fittings",
    "icon": "pipe",
    "price": "",
    "unit": "",
    "desc": "Familia de productos ADAPTADOR ESPIGA DE P.V.C. Medidas disponibles: ( 1\" ), (11/2\"), (2\"), 1/2, 3/4."
  },
  {
    "id": "p-0072",
    "name": "ADAPTADOR ESPIGA EN LATONADO",
    "category": "fittings",
    "icon": "pipe",
    "price": "",
    "unit": "",
    "desc": "Familia de productos ADAPTADOR ESPIGA EN LATONADO. Medidas disponibles: ( 1\" ), ( 1/2\" ), ( 3/4\" )."
  },
  {
    "id": "p-0073",
    "name": "ADAPTADOR HEMBRA DE CPVC",
    "category": "fittings",
    "icon": "pipe",
    "price": "",
    "unit": "",
    "desc": "Familia de productos ADAPTADOR HEMBRA DE CPVC. Medidas disponibles: (1\")."
  },
  {
    "id": "p-0074",
    "name": "ADAPTADOR HEMBRA DE P.V.C. CED-80",
    "category": "fittings",
    "icon": "pipe",
    "price": "",
    "unit": "",
    "desc": "Familia de productos ADAPTADOR HEMBRA DE P.V.C. CED-80. Medidas disponibles: (4\")."
  },
  {
    "id": "p-0075",
    "name": "ADAPTADOR HEMBRA DE P.V.C. CED.40",
    "category": "fittings",
    "icon": "pipe",
    "price": "",
    "unit": "",
    "desc": "Familia de productos ADAPTADOR HEMBRA DE P.V.C. CED.40. Medidas disponibles: ( 1\" ), ( 1/2\" ), ( 11/2\" ), ( 11/4\" ), ( 2\" ), ( 21/2\" ), ( 3\" ), ( 3/4\" ), ( 4\" ), ( 6\" ), ( 8\" )."
  },
  {
    "id": "p-0076",
    "name": "ADAPTADOR HEMBRA DE P.V.C. CED.80",
    "category": "fittings",
    "icon": "pipe",
    "price": "",
    "unit": "",
    "desc": "Familia de productos ADAPTADOR HEMBRA DE P.V.C. CED.80. Medidas disponibles: ( 1\" ), ( 1/2\" ), ( 11/2\" ), ( 11/4\" ), ( 21/2\" ), ( 3/4\" ), (3\")."
  },
  {
    "id": "p-0077",
    "name": "ADAPTADOR HEMBRA DE P.V.C. EN CED.80",
    "category": "fittings",
    "icon": "pipe",
    "price": "",
    "unit": "",
    "desc": "Familia de productos ADAPTADOR HEMBRA DE P.V.C. EN CED.80. Medidas disponibles: ( 11/2\" ), ( 2\" )."
  },
  {
    "id": "p-0078",
    "name": "ADAPTADOR HEMBRA EN C.P.V.C",
    "category": "fittings",
    "icon": "pipe",
    "price": "",
    "unit": "",
    "desc": "Familia de productos ADAPTADOR HEMBRA EN C.P.V.C. Medidas disponibles: ( 1/2\" ), ( 3/4\" )."
  },
  {
    "id": "p-0079",
    "name": "ADAPTADOR HEMBRA EN C.P.V.C. CED-80",
    "category": "fittings",
    "icon": "pipe",
    "price": "",
    "unit": "",
    "desc": "Familia de productos ADAPTADOR HEMBRA EN C.P.V.C. CED-80. Medidas disponibles: (1\"), (1/2), (11/2), (2\"), (3\")."
  },
  {
    "id": "p-0080",
    "name": "ADAPTADOR INSERCION GALV ESPIGA",
    "category": "fittings",
    "icon": "pipe",
    "price": "",
    "unit": "",
    "desc": "Familia de productos ADAPTADOR INSERCION GALV ESPIGA. Medidas disponibles: (11/2\")."
  },
  {
    "id": "p-0081",
    "name": "ADAPTADOR INSERCION GALV. ESPIGA",
    "category": "fittings",
    "icon": "pipe",
    "price": "",
    "unit": "",
    "desc": "Familia de productos ADAPTADOR INSERCION GALV. ESPIGA. Medidas disponibles: (3\")."
  },
  {
    "id": "p-0082",
    "name": "ADAPTADOR MACHO CPVC C -80",
    "category": "fittings",
    "icon": "pipe",
    "price": "",
    "unit": "",
    "desc": "Familia de productos ADAPTADOR MACHO CPVC C -80. Medidas disponibles: (3/4)."
  },
  {
    "id": "p-0083",
    "name": "ADAPTADOR MACHO DE P.V.C. CED.40",
    "category": "fittings",
    "icon": "pipe",
    "price": "",
    "unit": "",
    "desc": "Familia de productos ADAPTADOR MACHO DE P.V.C. CED.40. Medidas disponibles: ( 1\" ), ( 11/2\" ), ( 2\" ), ( 21/2\" ), ( 3\" ), ( 3/4\" ), ( 4\" ), ( 6\" ), ( 8\" ), (1/2\"), (11/4\")."
  },
  {
    "id": "p-0084",
    "name": "ADAPTADOR MACHO DE P.V.C. CED.80",
    "category": "fittings",
    "icon": "pipe",
    "price": "",
    "unit": "",
    "desc": "Familia de productos ADAPTADOR MACHO DE P.V.C. CED.80. Medidas disponibles: ( 1\" ), ( 1/2\" ), ( 11/2\" ), ( 11/4\" ), ( 2\" ), ( 3\" ), ( 3/4\" ), ( 4\" ), ( 6\" )."
  },
  {
    "id": "p-0085",
    "name": "ADAPTADOR MACHO DE P.V.C. EN C-80",
    "category": "fittings",
    "icon": "pipe",
    "price": "",
    "unit": "",
    "desc": "Familia de productos ADAPTADOR MACHO DE P.V.C. EN C-80. Medidas disponibles: (21/2)."
  },
  {
    "id": "p-0086",
    "name": "ADAPTADOR MACHO DE P.V.C. PARA ALUM",
    "category": "fittings",
    "icon": "pipe",
    "price": "",
    "unit": "",
    "desc": "Familia de productos ADAPTADOR MACHO DE P.V.C. PARA ALUM. Medidas disponibles: ( 10\" ), ( 12\" ), ( 6\" ), ( 8\" )."
  },
  {
    "id": "p-0087",
    "name": "ADAPTADOR MACHO DE P.V.C. SISTEMA METRICO",
    "category": "alcantarillado",
    "icon": "drain",
    "price": "",
    "unit": "",
    "desc": "Familia de productos ADAPTADOR MACHO DE P.V.C. SISTEMA METRICO. Medidas disponibles: ( 8\" )."
  },
  {
    "id": "p-0088",
    "name": "ADAPTADOR MACHO EN C.P.V.C",
    "category": "fittings",
    "icon": "pipe",
    "price": "",
    "unit": "",
    "desc": "Familia de productos ADAPTADOR MACHO EN C.P.V.C. Medidas disponibles: ( 1\" ), ( 1/2\" ), ( 3/4\" )."
  },
  {
    "id": "p-0089",
    "name": "ADAPTADOR MACHO EN C.P.V.C. CED 80",
    "category": "fittings",
    "icon": "pipe",
    "price": "",
    "unit": "",
    "desc": "Familia de productos ADAPTADOR MACHO EN C.P.V.C. CED 80. Medidas disponibles: (11/2\")."
  },
  {
    "id": "p-0090",
    "name": "ADAPTADOR MACHO EN C.P.V.C. CED-80",
    "category": "fittings",
    "icon": "pipe",
    "price": "",
    "unit": "",
    "desc": "Familia de productos ADAPTADOR MACHO EN C.P.V.C. CED-80. Medidas disponibles: ( 4\" ), (1\"), (1/2), (2\"), (3\")."
  },
  {
    "id": "p-0091",
    "name": "ADAPTADOR P/VALVULA ALFALFERA DE INSERCION P/CEMENTAR",
    "category": "valvulas",
    "icon": "valve",
    "price": "",
    "unit": "",
    "desc": "Familia de productos ADAPTADOR P/VALVULA ALFALFERA DE INSERCION P/CEMENTAR. Medidas disponibles: (10\"), (12\"), (6\")."
  },
  {
    "id": "p-0092",
    "name": "ADAPTADOR PARA BOQUILLAS ENTRADA",
    "category": "fittings",
    "icon": "pipe",
    "price": "",
    "unit": "",
    "desc": "Familia de productos ADAPTADOR PARA BOQUILLAS ENTRADA. Medidas disponibles: (1/2\")."
  },
  {
    "id": "p-0093",
    "name": "ADAPTADOR PARA TUBO DE BRIDA X MJ",
    "category": "tuberia",
    "icon": "bolt",
    "price": "",
    "unit": "",
    "desc": "Familia de productos ADAPTADOR PARA TUBO DE BRIDA X MJ. Medidas disponibles: 8\"."
  },
  {
    "id": "p-0094",
    "name": "ANILLO PARA CAMP. ALCANTARILLADO",
    "category": "alcantarillado",
    "icon": "drain",
    "price": "",
    "unit": "",
    "desc": "Familia de productos ANILLO PARA CAMP. ALCANTARILLADO. Medidas disponibles: ( 10\" ), ( 12\" ), ( 14\" ), ( 4\" ), ( 6\" ), ( 8\" )."
  },
  {
    "id": "p-0095",
    "name": "ANILLO PARA CAMPANA 500mm. S/METRICO",
    "category": "alcantarillado",
    "icon": "drain",
    "price": "",
    "unit": "",
    "desc": "Familia de productos ANILLO PARA CAMPANA 500mm. S/METRICO. Medidas disponibles: (20\")."
  },
  {
    "id": "p-0096",
    "name": "ANILLO PARA CAMPANA S/ METRICO",
    "category": "fittings",
    "icon": "pipe",
    "price": "",
    "unit": "",
    "desc": "Familia de productos ANILLO PARA CAMPANA S/ METRICO. Medidas disponibles: ( 6\" ), ( 8\" )."
  },
  {
    "id": "p-0097",
    "name": "ANILLO PARA CAMPANA S/INGLES",
    "category": "fittings",
    "icon": "pipe",
    "price": "",
    "unit": "",
    "desc": "Familia de productos ANILLO PARA CAMPANA S/INGLES. Medidas disponibles: ( 2\" ), ( 21/2\" ), ( 3\" ), ( 4\" ), ( 6\" ), ( 8\" )."
  },
  {
    "id": "p-0098",
    "name": "ANILLO PARA CAMPANA S/METRICO",
    "category": "alcantarillado",
    "icon": "drain",
    "price": "",
    "unit": "",
    "desc": "Familia de productos ANILLO PARA CAMPANA S/METRICO. Medidas disponibles: ( 10\" ), ( 14\" ), ( 18\" ), (12\" )."
  },
  {
    "id": "p-0099",
    "name": "ANILLO PARA CAMPANA S/METRICO RIEGO",
    "category": "alcantarillado",
    "icon": "drain",
    "price": "",
    "unit": "",
    "desc": "Familia de productos ANILLO PARA CAMPANA S/METRICO RIEGO. Medidas disponibles: ( 10\" ), ( 8\" )."
  },
  {
    "id": "p-0100",
    "name": "ANILLO PARA CAMPANA SANITARIA",
    "category": "fittings",
    "icon": "pipe",
    "price": "",
    "unit": "",
    "desc": "Familia de productos ANILLO PARA CAMPANA SANITARIA. Medidas disponibles: ( 11/2\" ), ( 2\" ), ( 3\" ), ( 4\" ), ( 6\" )."
  },
  {
    "id": "p-0101",
    "name": "ANILLO PARA CANPANA S/METRICO",
    "category": "alcantarillado",
    "icon": "drain",
    "price": "",
    "unit": "",
    "desc": "Familia de productos ANILLO PARA CANPANA S/METRICO. Medidas disponibles: ( 16\" )."
  },
  {
    "id": "p-0102",
    "name": "APLICADOR PARA PEGAMENTO 719",
    "category": "fittings",
    "icon": "pipe",
    "price": "",
    "unit": "",
    "desc": "Familia de productos APLICADOR PARA PEGAMENTO 719. Medidas disponibles: (3020)."
  },
  {
    "id": "p-0103",
    "name": "ARO Y TAPA EN FO.FO.CON BISAGRA PARA C.F.E",
    "category": "fittings",
    "icon": "pipe",
    "price": "",
    "unit": "",
    "desc": "Familia de productos ARO Y TAPA EN FO.FO.CON BISAGRA PARA C.F.E."
  },
  {
    "id": "p-0104",
    "name": "ASPERSOR MOD.1800,4\" CON VALVULA CHECK RB",
    "category": "valvulas",
    "icon": "valve",
    "price": "",
    "unit": "",
    "desc": "Familia de productos ASPERSOR MOD.1800,4\" CON VALVULA CHECK RB."
  },
  {
    "id": "p-0105",
    "name": "ASPERSOR MOD.5004 X 4\" CIRCULO AJUSTABLE",
    "category": "riego",
    "icon": "sprinkler",
    "price": "",
    "unit": "",
    "desc": "Familia de productos ASPERSOR MOD.5004 X 4\" CIRCULO AJUSTABLE."
  },
  {
    "id": "p-0106",
    "name": "ASPERSOR RB MOD.1800 X 2\"",
    "category": "riego",
    "icon": "sprinkler",
    "price": "",
    "unit": "",
    "desc": "Familia de productos ASPERSOR RB MOD.1800 X 2\"."
  },
  {
    "id": "p-0107",
    "name": "ASPERSOR RB MOD.1800 X 4\"",
    "category": "riego",
    "icon": "sprinkler",
    "price": "",
    "unit": "",
    "desc": "Familia de productos ASPERSOR RB MOD.1800 X 4\"."
  },
  {
    "id": "p-0108",
    "name": "AUTO SEMINUEVO MARCA NISSAN MODELO 2014 MARCH ADVANCE T/A 3N1CK3CD2EL238713 A/A HR16760531H",
    "category": "fittings",
    "icon": "pipe",
    "price": "",
    "unit": "",
    "desc": "Familia de productos AUTO SEMINUEVO MARCA NISSAN MODELO 2014 MARCH ADVANCE T/A 3N1CK3CD2EL238713 A/A HR16760531H."
  },
  {
    "id": "p-0109",
    "name": "BOMBA PARA PRUEBA DE PRESION CON EQUIPO",
    "category": "fittings",
    "icon": "pipe",
    "price": "",
    "unit": "",
    "desc": "Familia de productos BOMBA PARA PRUEBA DE PRESION CON EQUIPO."
  },
  {
    "id": "p-0110",
    "name": "BOMBA PERIFERICA ECONOMICA NOVA 1/2 HP",
    "category": "fittings",
    "icon": "pipe",
    "price": "",
    "unit": "",
    "desc": "Familia de productos BOMBA PERIFERICA ECONOMICA NOVA 1/2 HP."
  },
  {
    "id": "p-0111",
    "name": "BOQUILLA DE ARCO FIJO CIRC. COMPLETO",
    "category": "fittings",
    "icon": "pipe",
    "price": "",
    "unit": "",
    "desc": "Familia de productos BOQUILLA DE ARCO FIJO CIRC. COMPLETO."
  },
  {
    "id": "p-0112",
    "name": "BOQUILLA DE ARCO VARIABLE P/ASPERSOR 1800",
    "category": "riego",
    "icon": "sprinkler",
    "price": "",
    "unit": "",
    "desc": "Familia de productos BOQUILLA DE ARCO VARIABLE P/ASPERSOR 1800."
  },
  {
    "id": "p-0113",
    "name": "BOQUILLA DE ARCO VARIABLE VAN",
    "category": "fittings",
    "icon": "pipe",
    "price": "",
    "unit": "",
    "desc": "Familia de productos BOQUILLA DE ARCO VARIABLE VAN."
  },
  {
    "id": "p-0114",
    "name": "BOTA PARA LLAVE BANQUETA EN FO.FO",
    "category": "fittings",
    "icon": "pipe",
    "price": "",
    "unit": "",
    "desc": "Familia de productos BOTA PARA LLAVE BANQUETA EN FO.FO."
  },
  {
    "id": "p-0115",
    "name": "BOTA PARA LLAVE BANQUETA EN FO.FO. CORTA",
    "category": "fittings",
    "icon": "pipe",
    "price": "",
    "unit": "",
    "desc": "Familia de productos BOTA PARA LLAVE BANQUETA EN FO.FO. CORTA."
  },
  {
    "id": "p-0116",
    "name": "BOTELLA PARA CODO DE ARRANQUE",
    "category": "fittings",
    "icon": "elbow",
    "price": "",
    "unit": "",
    "desc": "Familia de productos BOTELLA PARA CODO DE ARRANQUE. Medidas disponibles: 12\"."
  },
  {
    "id": "p-0117",
    "name": "BRIDA CIEGA DE P.V.C. EN CED.80",
    "category": "fittings",
    "icon": "bolt",
    "price": "",
    "unit": "",
    "desc": "Familia de productos BRIDA CIEGA DE P.V.C. EN CED.80. Medidas disponibles: ( 4\" ), ( 8\" )."
  },
  {
    "id": "p-0118",
    "name": "BRIDA D.X.P. EN FO.FO",
    "category": "fittings",
    "icon": "bolt",
    "price": "",
    "unit": "",
    "desc": "Familia de productos BRIDA D.X.P. EN FO.FO. Medidas disponibles: ( 3\" )."
  },
  {
    "id": "p-0119",
    "name": "BRIDA DE ACERO SOLDABLE 150LBS SLIP-ON 500MM",
    "category": "fittings",
    "icon": "bolt",
    "price": "",
    "unit": "",
    "desc": "Familia de productos BRIDA DE ACERO SOLDABLE 150LBS SLIP-ON 500MM. Medidas disponibles: (20\")."
  },
  {
    "id": "p-0120",
    "name": "BRIDA DE ACERO SOLDABLE 150LBS SLIP-ON 600MM",
    "category": "fittings",
    "icon": "bolt",
    "price": "",
    "unit": "",
    "desc": "Familia de productos BRIDA DE ACERO SOLDABLE 150LBS SLIP-ON 600MM. Medidas disponibles: (24\")."
  },
  {
    "id": "p-0121",
    "name": "BRIDA DE ACERO SOLDABLE 150LBS SLIP-ON 900MM",
    "category": "fittings",
    "icon": "bolt",
    "price": "",
    "unit": "",
    "desc": "Familia de productos BRIDA DE ACERO SOLDABLE 150LBS SLIP-ON 900MM. Medidas disponibles: (36\")."
  },
  {
    "id": "p-0122",
    "name": "BRIDA DE ACERO SOLDABLE 150LBS. SLIP-ON 750MM",
    "category": "fittings",
    "icon": "bolt",
    "price": "",
    "unit": "",
    "desc": "Familia de productos BRIDA DE ACERO SOLDABLE 150LBS. SLIP-ON 750MM. Medidas disponibles: (30\")."
  },
  {
    "id": "p-0123",
    "name": "BRIDA DE P.V.C. DE 14\" CON ADAPTADOR A 15\" PIP",
    "category": "fittings",
    "icon": "bolt",
    "price": "",
    "unit": "",
    "desc": "Familia de productos BRIDA DE P.V.C. DE 14\" CON ADAPTADOR A 15\" PIP."
  },
  {
    "id": "p-0124",
    "name": "BRIDA DE P.V.C. FIJA CED.40",
    "category": "fittings",
    "icon": "bolt",
    "price": "",
    "unit": "",
    "desc": "Familia de productos BRIDA DE P.V.C. FIJA CED.40. Medidas disponibles: ( 3\" ), ( 4\" )."
  },
  {
    "id": "p-0125",
    "name": "BRIDA DE P.V.C. FIJA EN CED.40",
    "category": "fittings",
    "icon": "bolt",
    "price": "",
    "unit": "",
    "desc": "Familia de productos BRIDA DE P.V.C. FIJA EN CED.40. Medidas disponibles: ( 2\" ), ( 6\" )."
  },
  {
    "id": "p-0126",
    "name": "BRIDA GLAND PACK 8\" DUCTIL",
    "category": "fittings",
    "icon": "bolt",
    "price": "",
    "unit": "",
    "desc": "Familia de productos BRIDA GLAND PACK 8\" DUCTIL."
  },
  {
    "id": "p-0127",
    "name": "BRIDA MIVIBLE DE P.V.C. EN CED.80",
    "category": "fittings",
    "icon": "bolt",
    "price": "",
    "unit": "",
    "desc": "Familia de productos BRIDA MIVIBLE DE P.V.C. EN CED.80. Medidas disponibles: ( 11/4\" )."
  },
  {
    "id": "p-0128",
    "name": "BRIDA MOVIBLE DE P.V.C. EN CED-80",
    "category": "fittings",
    "icon": "bolt",
    "price": "",
    "unit": "",
    "desc": "Familia de productos BRIDA MOVIBLE DE P.V.C. EN CED-80. Medidas disponibles: (11/2\")."
  },
  {
    "id": "p-0129",
    "name": "BRIDA MOVIBLE DE P.V.C. EN CED.80",
    "category": "fittings",
    "icon": "bolt",
    "price": "",
    "unit": "",
    "desc": "Familia de productos BRIDA MOVIBLE DE P.V.C. EN CED.80. Medidas disponibles: ( 10\" ), ( 12\" ), ( 2\" ), ( 21/2\" ), ( 3\" ), ( 4\" ), ( 6\" ), ( 8\" ), (14\"), (16\")."
  },
  {
    "id": "p-0130",
    "name": "BRIDA MOVIBLE EN CPVC EN CED. 80",
    "category": "fittings",
    "icon": "bolt",
    "price": "",
    "unit": "",
    "desc": "Familia de productos BRIDA MOVIBLE EN CPVC EN CED. 80. Medidas disponibles: (11/2)."
  },
  {
    "id": "p-0131",
    "name": "BRIDA ROSCADA EN FO.FO",
    "category": "fittings",
    "icon": "bolt",
    "price": "",
    "unit": "",
    "desc": "Familia de productos BRIDA ROSCADA EN FO.FO. Medidas disponibles: ( 10\" ), ( 12\" ), ( 2\" ), ( 21/2\" ), ( 3\" ), ( 4\" ), ( 6\" ), ( 8\" )."
  },
  {
    "id": "p-0132",
    "name": "BRIDA ROSCADA EN P.V.C. C-80",
    "category": "fittings",
    "icon": "bolt",
    "price": "",
    "unit": "",
    "desc": "Familia de productos BRIDA ROSCADA EN P.V.C. C-80. Medidas disponibles: 3\", 4\"."
  },
  {
    "id": "p-0133",
    "name": "BRIDA ROSCADA EN P.V.C. C-80- 2\"",
    "category": "fittings",
    "icon": "bolt",
    "price": "",
    "unit": "",
    "desc": "Familia de productos BRIDA ROSCADA EN P.V.C. C-80- 2\"."
  },
  {
    "id": "p-0134",
    "name": "BRIDA ROSCADA EN P.V.C. C-80-21/2\"",
    "category": "fittings",
    "icon": "bolt",
    "price": "",
    "unit": "",
    "desc": "Familia de productos BRIDA ROSCADA EN P.V.C. C-80-21/2\"."
  },
  {
    "id": "p-0135",
    "name": "BRIDA SOLDABLE EN ACERO",
    "category": "fittings",
    "icon": "bolt",
    "price": "",
    "unit": "",
    "desc": "Familia de productos BRIDA SOLDABLE EN ACERO. Medidas disponibles: ( 10\" ), ( 12\" ), ( 14\" ), ( 16\" ), ( 2\" ), ( 3\" ), ( 4\" ), ( 6\" ), ( 8\" ), (18\")."
  },
  {
    "id": "p-0136",
    "name": "BRIDA SOLDABLE EN ECERO",
    "category": "fittings",
    "icon": "bolt",
    "price": "",
    "unit": "",
    "desc": "Familia de productos BRIDA SOLDABLE EN ECERO. Medidas disponibles: ( 21/2\" )."
  },
  {
    "id": "p-0137",
    "name": "BROCAL CON TAPA ABIERTO EN PEAD",
    "category": "alcantarillado",
    "icon": "drain",
    "price": "",
    "unit": "",
    "desc": "Familia de productos BROCAL CON TAPA ABIERTO EN PEAD."
  },
  {
    "id": "p-0138",
    "name": "BROCAL CON TAPA ANTIDERRAPANTE DE HIERRO DUCTIL MCA. SIMEX",
    "category": "alcantarillado",
    "icon": "drain",
    "price": "",
    "unit": "",
    "desc": "Familia de productos BROCAL CON TAPA ANTIDERRAPANTE DE HIERRO DUCTIL MCA. SIMEX."
  },
  {
    "id": "p-0139",
    "name": "BROCAL CON TAPA CIEGA EN FO.FO. STD. 110KGS",
    "category": "alcantarillado",
    "icon": "drain",
    "price": "",
    "unit": "",
    "desc": "Familia de productos BROCAL CON TAPA CIEGA EN FO.FO. STD. 110KGS."
  },
  {
    "id": "p-0140",
    "name": "BROCAL CON TAPA CIEGA EN FO.FO. STD. 85KGS",
    "category": "alcantarillado",
    "icon": "drain",
    "price": "",
    "unit": "",
    "desc": "Familia de productos BROCAL CON TAPA CIEGA EN FO.FO. STD. 85KGS."
  },
  {
    "id": "p-0141",
    "name": "BROCAL CON TAPA CIEGA EN FO.FO. STD. DE 107 KGS",
    "category": "alcantarillado",
    "icon": "drain",
    "price": "",
    "unit": "",
    "desc": "Familia de productos BROCAL CON TAPA CIEGA EN FO.FO. STD. DE 107 KGS."
  },
  {
    "id": "p-0142",
    "name": "BROCAL CON TAPA CIEGA EN FOFO STD. DE 115 KG",
    "category": "alcantarillado",
    "icon": "drain",
    "price": "",
    "unit": "",
    "desc": "Familia de productos BROCAL CON TAPA CIEGA EN FOFO STD. DE 115 KG."
  },
  {
    "id": "p-0143",
    "name": "BROCAL CON TAPA CIEGA EN FOFO STD. PARA TRAFICO PESADO 135KG",
    "category": "alcantarillado",
    "icon": "drain",
    "price": "",
    "unit": "",
    "desc": "Familia de productos BROCAL CON TAPA CIEGA EN FOFO STD. PARA TRAFICO PESADO 135KG."
  },
  {
    "id": "p-0144",
    "name": "BROCAL CON TAPA CIEGA EN P.A.D. STD",
    "category": "alcantarillado",
    "icon": "drain",
    "price": "",
    "unit": "",
    "desc": "Familia de productos BROCAL CON TAPA CIEGA EN P.A.D. STD."
  },
  {
    "id": "p-0145",
    "name": "BROCAL CON TAPA CIEGA PARA TRAFICO PESADO EN P.A.D",
    "category": "alcantarillado",
    "icon": "drain",
    "price": "",
    "unit": "",
    "desc": "Familia de productos BROCAL CON TAPA CIEGA PARA TRAFICO PESADO EN P.A.D."
  },
  {
    "id": "p-0146",
    "name": "BROCAL CON TAPA DE REJILLA EN FO.FO. STD. 110KGS",
    "category": "alcantarillado",
    "icon": "drain",
    "price": "",
    "unit": "",
    "desc": "Familia de productos BROCAL CON TAPA DE REJILLA EN FO.FO. STD. 110KGS."
  },
  {
    "id": "p-0147",
    "name": "BROCAL CON TAPA DE REJILLA EN HIERRO DUCTIL",
    "category": "alcantarillado",
    "icon": "drain",
    "price": "",
    "unit": "",
    "desc": "Familia de productos BROCAL CON TAPA DE REJILLA EN HIERRO DUCTIL."
  },
  {
    "id": "p-0148",
    "name": "BROCAL EN POLICONCRETO STD. TAPA CIEGA",
    "category": "alcantarillado",
    "icon": "drain",
    "price": "",
    "unit": "",
    "desc": "Familia de productos BROCAL EN POLICONCRETO STD. TAPA CIEGA."
  },
  {
    "id": "p-0149",
    "name": "CAJA CIRCULAR P/VALVULA CON TAPA",
    "category": "valvulas",
    "icon": "valve",
    "price": "",
    "unit": "",
    "desc": "Familia de productos CAJA CIRCULAR P/VALVULA CON TAPA. Medidas disponibles: (6\")."
  },
  {
    "id": "p-0150",
    "name": "CAJA DE POLIETILENO PARA MEDIDOR DE BANQUETA",
    "category": "fittings",
    "icon": "pipe",
    "price": "",
    "unit": "",
    "desc": "Familia de productos CAJA DE POLIETILENO PARA MEDIDOR DE BANQUETA."
  },
  {
    "id": "p-0151",
    "name": "CAJA PARA MEDIDOR DE PLASTICO 12\"",
    "category": "fittings",
    "icon": "pipe",
    "price": "",
    "unit": "",
    "desc": "Familia de productos CAJA PARA MEDIDOR DE PLASTICO 12\"."
  },
  {
    "id": "p-0152",
    "name": "CAJA RECTANGULAR P/VALV 12\"X18\" CON TAPA",
    "category": "fittings",
    "icon": "pipe",
    "price": "",
    "unit": "",
    "desc": "Familia de productos CAJA RECTANGULAR P/VALV 12\"X18\" CON TAPA."
  },
  {
    "id": "p-0153",
    "name": "CAMPANA DE P.V.C. PARA BRIDA S/MET",
    "category": "fittings",
    "icon": "bolt",
    "price": "",
    "unit": "",
    "desc": "Familia de productos CAMPANA DE P.V.C. PARA BRIDA S/MET. Medidas disponibles: (10\")."
  },
  {
    "id": "p-0154",
    "name": "CAMPANA DE P.V.C. PARA TUBO",
    "category": "tuberia",
    "icon": "pipe",
    "price": "",
    "unit": "",
    "desc": "Familia de productos CAMPANA DE P.V.C. PARA TUBO. Medidas disponibles: ( 2\" ), ( 21/2\" ), ( 3\" ), ( 4\" ), ( 6\" )."
  },
  {
    "id": "p-0155",
    "name": "CAMPANA DE P.V.C. PARA TUBO S/INGLES",
    "category": "tuberia",
    "icon": "pipe",
    "price": "",
    "unit": "",
    "desc": "Familia de productos CAMPANA DE P.V.C. PARA TUBO S/INGLES. Medidas disponibles: ( 6\" )."
  },
  {
    "id": "p-0156",
    "name": "CAMPANA DE P.V.C. PARA TUBO S/METRICO",
    "category": "alcantarillado",
    "icon": "drain",
    "price": "",
    "unit": "",
    "desc": "Familia de productos CAMPANA DE P.V.C. PARA TUBO S/METRICO. Medidas disponibles: ( 6\" )."
  },
  {
    "id": "p-0157",
    "name": "CANCELADO",
    "category": "fittings",
    "icon": "pipe",
    "price": "",
    "unit": "",
    "desc": "Familia de productos CANCELADO."
  },
  {
    "id": "p-0158",
    "name": "CARRETE DE P.V.C. DE 2 MTS. DE LARGO ABOCINADO",
    "category": "fittings",
    "icon": "pipe",
    "price": "",
    "unit": "",
    "desc": "Familia de productos CARRETE DE P.V.C. DE 2 MTS. DE LARGO ABOCINADO. Medidas disponibles: (15\")."
  },
  {
    "id": "p-0159",
    "name": "CARRETE EN FO.FO. BRIDADO 25CM",
    "category": "fittings",
    "icon": "bolt",
    "price": "",
    "unit": "",
    "desc": "Familia de productos CARRETE EN FO.FO. BRIDADO 25CM. Medidas disponibles: ( 10\" ), ( 12\" ), ( 2\" ), ( 21/2\" ), ( 3\" ), ( 4\" ), ( 6\" ), ( 8\" )."
  },
  {
    "id": "p-0160",
    "name": "CARRETE EN FO.FO. BRIDADO 50CM",
    "category": "fittings",
    "icon": "bolt",
    "price": "",
    "unit": "",
    "desc": "Familia de productos CARRETE EN FO.FO. BRIDADO 50CM. Medidas disponibles: ( 10\" ), ( 12\" ), ( 18\" ), ( 2\" ), ( 21/2\" ), ( 3\" ), ( 4\" ), ( 6\" ), ( 8\" )."
  },
  {
    "id": "p-0161",
    "name": "CASQUILLO DESCARGA P/ALCANTARILLADO",
    "category": "alcantarillado",
    "icon": "drain",
    "price": "",
    "unit": "",
    "desc": "Familia de productos CASQUILLO DESCARGA P/ALCANTARILLADO. Medidas disponibles: (4\")."
  },
  {
    "id": "p-0162",
    "name": "CASQUILLO DESCARGA P/CORRUGADO",
    "category": "fittings",
    "icon": "pipe",
    "price": "",
    "unit": "",
    "desc": "Familia de productos CASQUILLO DESCARGA P/CORRUGADO. Medidas disponibles: (4\"), (6\")."
  },
  {
    "id": "p-0163",
    "name": "CEMENTO PARA C.P.V.C",
    "category": "fittings",
    "icon": "pipe",
    "price": "",
    "unit": "",
    "desc": "Familia de productos CEMENTO PARA C.P.V.C. Medidas disponibles: ( 1/4 LTO. ), (1/8)."
  },
  {
    "id": "p-0164",
    "name": "CEMENTO PARA C.P.V.C. 1/2 LTO",
    "category": "fittings",
    "icon": "pipe",
    "price": "",
    "unit": "",
    "desc": "Familia de productos CEMENTO PARA C.P.V.C. 1/2 LTO."
  },
  {
    "id": "p-0165",
    "name": "CEMENTO PARA C.P.V.C. EN 500",
    "category": "fittings",
    "icon": "pipe",
    "price": "",
    "unit": "",
    "desc": "Familia de productos CEMENTO PARA C.P.V.C. EN 500. Medidas disponibles: (1/2 LTO)."
  },
  {
    "id": "p-0166",
    "name": "CEMENTO PARA CPVC 714 LTO",
    "category": "fittings",
    "icon": "pipe",
    "price": "",
    "unit": "",
    "desc": "Familia de productos CEMENTO PARA CPVC 714 LTO. Medidas disponibles: (1/2)."
  },
  {
    "id": "p-0167",
    "name": "CEMENTO PARA CPVC DE LTO",
    "category": "fittings",
    "icon": "pipe",
    "price": "",
    "unit": "",
    "desc": "Familia de productos CEMENTO PARA CPVC DE LTO."
  },
  {
    "id": "p-0168",
    "name": "CEMENTO PARA P.V.C. 125ml. EN 747 AZUL",
    "category": "fittings",
    "icon": "pipe",
    "price": "",
    "unit": "",
    "desc": "Familia de productos CEMENTO PARA P.V.C. 125ml. EN 747 AZUL. Medidas disponibles: ( 1/4 LTO. )."
  },
  {
    "id": "p-0169",
    "name": "CEMENTO PARA P.V.C. AZUL MCA. OATEY",
    "category": "fittings",
    "icon": "pipe",
    "price": "",
    "unit": "",
    "desc": "Familia de productos CEMENTO PARA P.V.C. AZUL MCA. OATEY. Medidas disponibles: ( 1/2 LTO. ), ( LTO. )."
  },
  {
    "id": "p-0170",
    "name": "CEMENTO PARA P.V.C. DE 1 LTO. EN 711",
    "category": "fittings",
    "icon": "pipe",
    "price": "",
    "unit": "",
    "desc": "Familia de productos CEMENTO PARA P.V.C. DE 1 LTO. EN 711."
  },
  {
    "id": "p-0171",
    "name": "CEMENTO PARA P.V.C. DE 1 LTO. EN 714",
    "category": "fittings",
    "icon": "pipe",
    "price": "",
    "unit": "",
    "desc": "Familia de productos CEMENTO PARA P.V.C. DE 1 LTO. EN 714."
  },
  {
    "id": "p-0172",
    "name": "CEMENTO PARA P.V.C. DE 1/2LTO. EN 711",
    "category": "fittings",
    "icon": "pipe",
    "price": "",
    "unit": "",
    "desc": "Familia de productos CEMENTO PARA P.V.C. DE 1/2LTO. EN 711."
  },
  {
    "id": "p-0173",
    "name": "CEMENTO PARA P.V.C. DE GALON 724",
    "category": "fittings",
    "icon": "pipe",
    "price": "",
    "unit": "",
    "desc": "Familia de productos CEMENTO PARA P.V.C. DE GALON 724. Medidas disponibles: (4 LTO. )."
  },
  {
    "id": "p-0174",
    "name": "CEMENTO PARA P.V.C. DE GALON EN 705",
    "category": "fittings",
    "icon": "pipe",
    "price": "",
    "unit": "",
    "desc": "Familia de productos CEMENTO PARA P.V.C. DE GALON EN 705. Medidas disponibles: ( 4 LTS )."
  },
  {
    "id": "p-0175",
    "name": "CEMENTO PARA P.V.C. DE GALON EN 711",
    "category": "fittings",
    "icon": "pipe",
    "price": "",
    "unit": "",
    "desc": "Familia de productos CEMENTO PARA P.V.C. DE GALON EN 711. Medidas disponibles: ( 4 LTO.)."
  },
  {
    "id": "p-0176",
    "name": "CEMENTO PARA P.V.C. DE GALON EN 717",
    "category": "fittings",
    "icon": "pipe",
    "price": "",
    "unit": "",
    "desc": "Familia de productos CEMENTO PARA P.V.C. DE GALON EN 717. Medidas disponibles: ( 4 LTS )."
  },
  {
    "id": "p-0177",
    "name": "CEMENTO PARA P.V.C. DE GALON EN 719",
    "category": "fittings",
    "icon": "pipe",
    "price": "",
    "unit": "",
    "desc": "Familia de productos CEMENTO PARA P.V.C. DE GALON EN 719. Medidas disponibles: ( 4 LTS )."
  },
  {
    "id": "p-0178",
    "name": "CEMENTO PARA P.V.C. DE GALON EN 747",
    "category": "fittings",
    "icon": "pipe",
    "price": "",
    "unit": "",
    "desc": "Familia de productos CEMENTO PARA P.V.C. DE GALON EN 747. Medidas disponibles: ( 4 LTO. )."
  },
  {
    "id": "p-0179",
    "name": "CEMENTO PARA P.V.C. EN 705",
    "category": "fittings",
    "icon": "pipe",
    "price": "",
    "unit": "",
    "desc": "Familia de productos CEMENTO PARA P.V.C. EN 705. Medidas disponibles: ( 1 LTO. ), ( 1/2 LTO. )."
  },
  {
    "id": "p-0180",
    "name": "CEMENTO PARA P.V.C. EN 711",
    "category": "fittings",
    "icon": "pipe",
    "price": "",
    "unit": "",
    "desc": "Familia de productos CEMENTO PARA P.V.C. EN 711. Medidas disponibles: ( 1/4 LTO. )."
  },
  {
    "id": "p-0181",
    "name": "CEMENTO PARA P.V.C. EN 717",
    "category": "fittings",
    "icon": "pipe",
    "price": "",
    "unit": "",
    "desc": "Familia de productos CEMENTO PARA P.V.C. EN 717. Medidas disponibles: ( 1/2 LTO. ), ( 1/4 LTO. ), ( 1LTO. )."
  },
  {
    "id": "p-0182",
    "name": "CEMENTO PARA P.V.C. EN 719",
    "category": "fittings",
    "icon": "pipe",
    "price": "",
    "unit": "",
    "desc": "Familia de productos CEMENTO PARA P.V.C. EN 719. Medidas disponibles: ( 1 LTO ), ( 1/2 LTO. )."
  },
  {
    "id": "p-0183",
    "name": "CEMENTO PARA P.V.C. EN 747",
    "category": "fittings",
    "icon": "pipe",
    "price": "",
    "unit": "",
    "desc": "Familia de productos CEMENTO PARA P.V.C. EN 747. Medidas disponibles: ( 1LTO. )."
  },
  {
    "id": "p-0184",
    "name": "CEMENTO PARA P.V.C. EN 747 AZUL",
    "category": "fittings",
    "icon": "pipe",
    "price": "",
    "unit": "",
    "desc": "Familia de productos CEMENTO PARA P.V.C. EN 747 AZUL. Medidas disponibles: ( 1/2 LTO. )."
  },
  {
    "id": "p-0185",
    "name": "CEMENTO PARA PVC/CPVC EN 724",
    "category": "fittings",
    "icon": "pipe",
    "price": "",
    "unit": "",
    "desc": "Familia de productos CEMENTO PARA PVC/CPVC EN 724. Medidas disponibles: ( 1 LTO. )."
  },
  {
    "id": "p-0186",
    "name": "CESPOL FREGADERO",
    "category": "fittings",
    "icon": "pipe",
    "price": "",
    "unit": "",
    "desc": "Familia de productos CESPOL FREGADERO."
  },
  {
    "id": "p-0187",
    "name": "CESPOL LAVABO",
    "category": "fittings",
    "icon": "pipe",
    "price": "",
    "unit": "",
    "desc": "Familia de productos CESPOL LAVABO."
  },
  {
    "id": "p-0188",
    "name": "CESPOL SANIT. ANGER C/SALIDA",
    "category": "tuberia",
    "icon": "pipe",
    "price": "",
    "unit": "",
    "desc": "Familia de productos CESPOL SANIT. ANGER C/SALIDA. Medidas disponibles: ( 11/2\" ), ( 2\" )."
  },
  {
    "id": "p-0189",
    "name": "CESPOL SANIT. ANGER CORTO C/SAL",
    "category": "tuberia",
    "icon": "pipe",
    "price": "",
    "unit": "",
    "desc": "Familia de productos CESPOL SANIT. ANGER CORTO C/SAL. Medidas disponibles: ( 11/2\" ), ( 2\" )."
  },
  {
    "id": "p-0190",
    "name": "CINCHO DE ACERO INOX. DE 114 A 130MM",
    "category": "fittings",
    "icon": "pipe",
    "price": "",
    "unit": "",
    "desc": "Familia de productos CINCHO DE ACERO INOX. DE 114 A 130MM. Medidas disponibles: (4\")."
  },
  {
    "id": "p-0191",
    "name": "CINCHO DE ACERO INOX. DE 4\"",
    "category": "fittings",
    "icon": "pipe",
    "price": "",
    "unit": "",
    "desc": "Familia de productos CINCHO DE ACERO INOX. DE 4\". Medidas disponibles: (98 a 119mm)."
  },
  {
    "id": "p-0192",
    "name": "CINCHO DE ACERO INOX. DE 6\" DE 160mm. A 190mm",
    "category": "fittings",
    "icon": "pipe",
    "price": "",
    "unit": "",
    "desc": "Familia de productos CINCHO DE ACERO INOX. DE 6\" DE 160mm. A 190mm."
  },
  {
    "id": "p-0193",
    "name": "CINCHO DE ACERO INOXIDABLE DE 10\"",
    "category": "fittings",
    "icon": "pipe",
    "price": "",
    "unit": "",
    "desc": "Familia de productos CINCHO DE ACERO INOXIDABLE DE 10\". Medidas disponibles: (270 A 300mm)."
  },
  {
    "id": "p-0194",
    "name": "CINCHO DE ACERO INOXIDABLE DE 12\"",
    "category": "fittings",
    "icon": "pipe",
    "price": "",
    "unit": "",
    "desc": "Familia de productos CINCHO DE ACERO INOXIDABLE DE 12\". Medidas disponibles: (335 A 365mm)."
  },
  {
    "id": "p-0195",
    "name": "CINTA TEFLON",
    "category": "fittings",
    "icon": "pipe",
    "price": "",
    "unit": "",
    "desc": "Familia de productos CINTA TEFLON. Medidas disponibles: ( 1/2\" ), (1\"), (3/4\")."
  },
  {
    "id": "p-0196",
    "name": "CLAVE VEHICULAR 0018802, COLOR BLANCO CRISTAL, HECHO EN INDIA, GASOLINA, TRANS. MAN. 5 VEL",
    "category": "fittings",
    "icon": "pipe",
    "price": "",
    "unit": "",
    "desc": "Familia de productos CLAVE VEHICULAR 0018802, COLOR BLANCO CRISTAL, HECHO EN INDIA, GASOLINA, TRANS. MAN. 5 VEL."
  },
  {
    "id": "p-0197",
    "name": "CLAVE VEHICULAR 1490704, REGISTRO PUBLICOVEHICULAR 1JNN3JK4",
    "category": "fittings",
    "icon": "pipe",
    "price": "",
    "unit": "",
    "desc": "Familia de productos CLAVE VEHICULAR 1490704, REGISTRO PUBLICOVEHICULAR 1JNN3JK4."
  },
  {
    "id": "p-0198",
    "name": "CLAVE VEHICULAR: 0014601",
    "category": "fittings",
    "icon": "pipe",
    "price": "",
    "unit": "",
    "desc": "Familia de productos CLAVE VEHICULAR: 0014601."
  },
  {
    "id": "p-0199",
    "name": "CODO 45 A.C. SOLD. R.L. CED-40 12\"",
    "category": "fittings",
    "icon": "elbow",
    "price": "",
    "unit": "",
    "desc": "Familia de productos CODO 45 A.C. SOLD. R.L. CED-40 12\"."
  },
  {
    "id": "p-0200",
    "name": "CODO 45 A.C. SOLD. R.L. CED-40 8",
    "category": "fittings",
    "icon": "elbow",
    "price": "",
    "unit": "",
    "desc": "Familia de productos CODO 45 A.C. SOLD. R.L. CED-40 8."
  },
  {
    "id": "p-0201",
    "name": "CODO 45 GRADOS A.C. SOLD. R.L. CED-40 6\"",
    "category": "fittings",
    "icon": "elbow",
    "price": "",
    "unit": "",
    "desc": "Familia de productos CODO 45 GRADOS A.C. SOLD. R.L. CED-40 6\"."
  },
  {
    "id": "p-0202",
    "name": "CODO 45° A.C. SOLD. R.L. CED-40 4\"",
    "category": "fittings",
    "icon": "elbow",
    "price": "",
    "unit": "",
    "desc": "Familia de productos CODO 45° A.C. SOLD. R.L. CED-40 4\"."
  },
  {
    "id": "p-0203",
    "name": "CODO 90 A.C. SOLD. R.L. CED-40 8\"",
    "category": "fittings",
    "icon": "elbow",
    "price": "",
    "unit": "",
    "desc": "Familia de productos CODO 90 A.C. SOLD. R.L. CED-40 8\"."
  },
  {
    "id": "p-0204",
    "name": "CODO 90 A.C. SOLD. R.L. CED-STD. 16\"",
    "category": "fittings",
    "icon": "elbow",
    "price": "",
    "unit": "",
    "desc": "Familia de productos CODO 90 A.C. SOLD. R.L. CED-STD. 16\"."
  },
  {
    "id": "p-0205",
    "name": "CODO 90 FIERRO ROSC. NEGRO",
    "category": "fittings",
    "icon": "elbow",
    "price": "",
    "unit": "",
    "desc": "Familia de productos CODO 90 FIERRO ROSC. NEGRO. Medidas disponibles: (4\")."
  },
  {
    "id": "p-0206",
    "name": "CODO 90° A.C. SOLD. R.L. CED-40 4\"",
    "category": "fittings",
    "icon": "elbow",
    "price": "",
    "unit": "",
    "desc": "Familia de productos CODO 90° A.C. SOLD. R.L. CED-40 4\"."
  },
  {
    "id": "p-0207",
    "name": "CODO ALCANTARILLADO DE 45° X 18\" PARA TUBO TODO DREN",
    "category": "alcantarillado",
    "icon": "elbow",
    "price": "",
    "unit": "",
    "desc": "Familia de productos CODO ALCANTARILLADO DE 45° X 18\" PARA TUBO TODO DREN."
  },
  {
    "id": "p-0208",
    "name": "CODO C.P.V.C. CED-80",
    "category": "fittings",
    "icon": "elbow",
    "price": "",
    "unit": "",
    "desc": "Familia de productos CODO C.P.V.C. CED-80. Medidas disponibles: ( 45° X 2\" ), ( 45° X 4\" ), ( 90°X 4\" )."
  },
  {
    "id": "p-0209",
    "name": "CODO C.P.V.C. P/CEMENTAR",
    "category": "fittings",
    "icon": "elbow",
    "price": "",
    "unit": "",
    "desc": "Familia de productos CODO C.P.V.C. P/CEMENTAR. Medidas disponibles: ( 45° X 1/2\")."
  },
  {
    "id": "p-0210",
    "name": "CODO CAMP. DE P.V.C. S/MET",
    "category": "fittings",
    "icon": "elbow",
    "price": "",
    "unit": "",
    "desc": "Familia de productos CODO CAMP. DE P.V.C. S/MET. Medidas disponibles: (11° X 6\")."
  },
  {
    "id": "p-0211",
    "name": "CODO CAMP. DE P.V.C. S/METRICO",
    "category": "alcantarillado",
    "icon": "elbow",
    "price": "",
    "unit": "",
    "desc": "Familia de productos CODO CAMP. DE P.V.C. S/METRICO. Medidas disponibles: ( 22° x 12\" ), ( 22° x 14\" ), ( 22° x 16\" ), ( 22° x 6\" ), ( 22° x 8\" ), ( 22º x 10\" ), ( 22º x 18\" ), (11°X18\"), (15º X 16\"), (90 X 20\")."
  },
  {
    "id": "p-0212",
    "name": "CODO CAMP. P.V.C. S/METRICO CLASE 10",
    "category": "alcantarillado",
    "icon": "elbow",
    "price": "",
    "unit": "",
    "desc": "Familia de productos CODO CAMP. P.V.C. S/METRICO CLASE 10. Medidas disponibles: (22º X 16\")."
  },
  {
    "id": "p-0213",
    "name": "CODO CPVC DE 90°X3 EN C-80",
    "category": "fittings",
    "icon": "elbow",
    "price": "",
    "unit": "",
    "desc": "Familia de productos CODO CPVC DE 90°X3 EN C-80."
  },
  {
    "id": "p-0214",
    "name": "CODO DE 90° A.C. SOLD. R.L. C-40 4\"",
    "category": "fittings",
    "icon": "elbow",
    "price": "",
    "unit": "",
    "desc": "Familia de productos CODO DE 90° A.C. SOLD. R.L. C-40 4\"."
  },
  {
    "id": "p-0215",
    "name": "CODO DE ACERO SOLBABLE R.L. CED. 40 45°X2\"",
    "category": "fittings",
    "icon": "elbow",
    "price": "",
    "unit": "",
    "desc": "Familia de productos CODO DE ACERO SOLBABLE R.L. CED. 40 45°X2\"."
  },
  {
    "id": "p-0216",
    "name": "CODO DE ACERO SOLDABLE",
    "category": "fittings",
    "icon": "elbow",
    "price": "",
    "unit": "",
    "desc": "Familia de productos CODO DE ACERO SOLDABLE. Medidas disponibles: (45° X 10)."
  },
  {
    "id": "p-0217",
    "name": "CODO DE ARRANQUE ASPERCION ALUM",
    "category": "fittings",
    "icon": "elbow",
    "price": "",
    "unit": "",
    "desc": "Familia de productos CODO DE ARRANQUE ASPERCION ALUM. Medidas disponibles: ( 4\" x 4\" )."
  },
  {
    "id": "p-0218",
    "name": "CODO DE ARRANQUE ASPERSION ALUM",
    "category": "fittings",
    "icon": "elbow",
    "price": "",
    "unit": "",
    "desc": "Familia de productos CODO DE ARRANQUE ASPERSION ALUM. Medidas disponibles: ( 10\" x 10\" ), ( 10\" x 8\" ), ( 12\" x 8\" ), ( 6\" x 6\" ), ( 8\" x 6\" ), ( 8\" x 8\" )."
  },
  {
    "id": "p-0219",
    "name": "CODO DE ARRANQUE UNIVERSAL ALUM",
    "category": "fittings",
    "icon": "elbow",
    "price": "",
    "unit": "",
    "desc": "Familia de productos CODO DE ARRANQUE UNIVERSAL ALUM. Medidas disponibles: ( 10\" x 10\" ), ( 10\" x 8\" ), ( 12\" x 10\" ), ( 12\" x 12\" ), ( 12\" x 8\" ), ( 6\" x 6\" ), ( 8\" x 6\" ), ( 8\" x 8\" )."
  },
  {
    "id": "p-0220",
    "name": "CODO DE C.P.V.C. CEDULA 80 P/CEMENTAR",
    "category": "fittings",
    "icon": "elbow",
    "price": "",
    "unit": "",
    "desc": "Familia de productos CODO DE C.P.V.C. CEDULA 80 P/CEMENTAR. Medidas disponibles: ( 90º x 3/4\" )."
  },
  {
    "id": "p-0221",
    "name": "CODO DE C.P.V.C. CEM./ ROSC. OREJA",
    "category": "fittings",
    "icon": "elbow",
    "price": "",
    "unit": "",
    "desc": "Familia de productos CODO DE C.P.V.C. CEM./ ROSC. OREJA. Medidas disponibles: ( 90º x 1/2\" )."
  },
  {
    "id": "p-0222",
    "name": "CODO DE C.P.V.C. P/CEMENTAR",
    "category": "fittings",
    "icon": "elbow",
    "price": "",
    "unit": "",
    "desc": "Familia de productos CODO DE C.P.V.C. P/CEMENTAR. Medidas disponibles: ( 45º x 3/4\" ), ( 90º X 1/2\" ), ( 90º x 1\" ), ( 90º x 3/4\" )."
  },
  {
    "id": "p-0223",
    "name": "CODO DE C.P.V.C. PARA CEMENTAR",
    "category": "fittings",
    "icon": "elbow",
    "price": "",
    "unit": "",
    "desc": "Familia de productos CODO DE C.P.V.C. PARA CEMENTAR. Medidas disponibles: (90°X11/2\")."
  },
  {
    "id": "p-0224",
    "name": "CODO DE P.V.C. 2/CAMP. S/METRICO",
    "category": "alcantarillado",
    "icon": "elbow",
    "price": "",
    "unit": "",
    "desc": "Familia de productos CODO DE P.V.C. 2/CAMP. S/METRICO. Medidas disponibles: ( 45º x 12\" )."
  },
  {
    "id": "p-0225",
    "name": "CODO DE P.V.C. 22° X 10 MET-ABOCINADO",
    "category": "fittings",
    "icon": "elbow",
    "price": "",
    "unit": "",
    "desc": "Familia de productos CODO DE P.V.C. 22° X 10 MET-ABOCINADO."
  },
  {
    "id": "p-0226",
    "name": "CODO DE P.V.C. ABOCINADO",
    "category": "fittings",
    "icon": "elbow",
    "price": "",
    "unit": "",
    "desc": "Familia de productos CODO DE P.V.C. ABOCINADO. Medidas disponibles: (45° X 14\"), (45° X 15\")."
  },
  {
    "id": "p-0227",
    "name": "CODO DE P.V.C. ABOCINADO EN S-25",
    "category": "fittings",
    "icon": "elbow",
    "price": "",
    "unit": "",
    "desc": "Familia de productos CODO DE P.V.C. ABOCINADO EN S-25. Medidas disponibles: ( 90º x 6\" )."
  },
  {
    "id": "p-0228",
    "name": "CODO DE P.V.C. ABOCINADO S/AMERICANO",
    "category": "fittings",
    "icon": "elbow",
    "price": "",
    "unit": "",
    "desc": "Familia de productos CODO DE P.V.C. ABOCINADO S/AMERICANO. Medidas disponibles: (90° X 12\")."
  },
  {
    "id": "p-0229",
    "name": "CODO DE P.V.C. ABOCINADO S/METRICO",
    "category": "alcantarillado",
    "icon": "elbow",
    "price": "",
    "unit": "",
    "desc": "Familia de productos CODO DE P.V.C. ABOCINADO S/METRICO. Medidas disponibles: ( 45º x 16\" ), ( 45º x 8\" ), ( 90º x 8\" ), (45° X 18\"), (90°X16\"), (90°X18\")."
  },
  {
    "id": "p-0230",
    "name": "CODO DE P.V.C. ABOSINADO EN S/AMERICANO",
    "category": "fittings",
    "icon": "elbow",
    "price": "",
    "unit": "",
    "desc": "Familia de productos CODO DE P.V.C. ABOSINADO EN S/AMERICANO. Medidas disponibles: ( 90º x 10\" )."
  },
  {
    "id": "p-0231",
    "name": "CODO DE P.V.C. ABOSINADO S/AMERICANO",
    "category": "fittings",
    "icon": "elbow",
    "price": "",
    "unit": "",
    "desc": "Familia de productos CODO DE P.V.C. ABOSINADO S/AMERICANO. Medidas disponibles: ( 22º x 12\" ), ( 45º x 12\" ), ( 45º x 8\" ), ( 90º x 6\" )."
  },
  {
    "id": "p-0232",
    "name": "CODO DE P.V.C. ABOSINADO S/MET",
    "category": "fittings",
    "icon": "elbow",
    "price": "",
    "unit": "",
    "desc": "Familia de productos CODO DE P.V.C. ABOSINADO S/MET. Medidas disponibles: ( 22º x 12\" )."
  },
  {
    "id": "p-0233",
    "name": "CODO DE P.V.C. ABOSINADO S/METRICO",
    "category": "alcantarillado",
    "icon": "elbow",
    "price": "",
    "unit": "",
    "desc": "Familia de productos CODO DE P.V.C. ABOSINADO S/METRICO. Medidas disponibles: ( 11º x 12\" ), ( 45º x 10\" ), ( 45º x 12\" ), ( 45º x 14\" ), ( 45º x 6\" ), ( 90º x 10\" ), ( 90º x 12\" ), ( 90º x 6\" ), (22° X 8\"), (22°X6\")."
  },
  {
    "id": "p-0234",
    "name": "CODO DE P.V.C. C-80 ROSCAR",
    "category": "fittings",
    "icon": "elbow",
    "price": "",
    "unit": "",
    "desc": "Familia de productos CODO DE P.V.C. C-80 ROSCAR. Medidas disponibles: (45°X1/2)."
  },
  {
    "id": "p-0235",
    "name": "CODO DE P.V.C. CAMP",
    "category": "fittings",
    "icon": "elbow",
    "price": "",
    "unit": "",
    "desc": "Familia de productos CODO DE P.V.C. CAMP. Medidas disponibles: (45°X18)."
  },
  {
    "id": "p-0236",
    "name": "CODO DE P.V.C. CAMP. S/INGLES",
    "category": "fittings",
    "icon": "elbow",
    "price": "",
    "unit": "",
    "desc": "Familia de productos CODO DE P.V.C. CAMP. S/INGLES. Medidas disponibles: ( 22º x  8\" ), ( 22º x 2\" ), ( 22º x 21/2\" ), ( 22º x 3\" ), ( 22ºx 4\" ), ( 22ºx 6\" ), ( 45 x 4\" ), ( 45º x 2\" ), ( 45º x 21/2\" ), ( 45º x 6\" ), ( 90º x 2\" ), ( 90º x 21/2\" ), ( 90º x 3\" ), ( 90º x 4\" ), ( 90º x 6\" ), (22° X 10\"), (45° X 10\"), (45º x 3\" ), (90° X 10\")."
  },
  {
    "id": "p-0237",
    "name": "CODO DE P.V.C. CAMP. S/M",
    "category": "fittings",
    "icon": "elbow",
    "price": "",
    "unit": "",
    "desc": "Familia de productos CODO DE P.V.C. CAMP. S/M. Medidas disponibles: (11° X 8\")."
  },
  {
    "id": "p-0238",
    "name": "CODO DE P.V.C. CAMP. S/MET CL-10",
    "category": "fittings",
    "icon": "elbow",
    "price": "",
    "unit": "",
    "desc": "Familia de productos CODO DE P.V.C. CAMP. S/MET CL-10. Medidas disponibles: (45°X20\")."
  },
  {
    "id": "p-0239",
    "name": "CODO DE P.V.C. CAMP. S/METRICO",
    "category": "alcantarillado",
    "icon": "elbow",
    "price": "",
    "unit": "",
    "desc": "Familia de productos CODO DE P.V.C. CAMP. S/METRICO. Medidas disponibles: ( 11º x 16\" ), ( 11º x 24\" ), ( 45º x 10\" ), ( 45º x 12\" ), ( 45º x 14\" ), ( 45º x 16\" ), ( 45º x 24\" ), ( 45º x 6\" ), ( 45º x 8\" ), ( 90º x 10\" ), ( 90º x 12\" ), ( 90º x 14\" ), ( 90º x 16\" ), ( 90º x 18\" ), ( 90º x 24\" ), ( 90º x 6\" ), ( 90º x 8\" ), (11° X 10\" ), (11° X 12\" ), (11° X 14\" ), (22º X 100), (45°X30\"), (45º X 100)."
  },
  {
    "id": "p-0240",
    "name": "CODO DE P.V.C. CAMP.ESP S/INGLES",
    "category": "fittings",
    "icon": "elbow",
    "price": "",
    "unit": "",
    "desc": "Familia de productos CODO DE P.V.C. CAMP.ESP S/INGLES. Medidas disponibles: ( 45º x  8\" )."
  },
  {
    "id": "p-0241",
    "name": "CODO DE P.V.C. CAMP/ESP S/INGLES",
    "category": "fittings",
    "icon": "elbow",
    "price": "",
    "unit": "",
    "desc": "Familia de productos CODO DE P.V.C. CAMP/ESP S/INGLES. Medidas disponibles: ( 90º x 8\" )."
  },
  {
    "id": "p-0242",
    "name": "CODO DE P.V.C. CED.40",
    "category": "fittings",
    "icon": "elbow",
    "price": "",
    "unit": "",
    "desc": "Familia de productos CODO DE P.V.C. CED.40. Medidas disponibles: ( 22° x 2\" ), ( 22° x 4\" ), ( 45° x 1\" ), ( 45° x 1/2\" ), ( 45° x 10\" ), ( 45° x 11/2\" ), ( 45° x 11/4 ), ( 45° x 12\" ), ( 45° x 2\" ), ( 45° x 21/2\" ), ( 45° x 3\" ), ( 45° x 3/4\" ), ( 45° x 4\" ), ( 45° x 6\" ), ( 45° x 8\" ), ( 90º X 1\" ), ( 90º X 1/2\" ), ( 90º x 11/2\" ), ( 90º x 11/4\" ), ( 90º x 3/4\" )."
  },
  {
    "id": "p-0243",
    "name": "CODO DE P.V.C. CEM-ROS CED-40",
    "category": "fittings",
    "icon": "elbow",
    "price": "",
    "unit": "",
    "desc": "Familia de productos CODO DE P.V.C. CEM-ROS CED-40. Medidas disponibles: ( 90° x 1/2\" ), ( 90° x 11/2\" )."
  },
  {
    "id": "p-0244",
    "name": "CODO DE P.V.C. CEM-ROS CED.40",
    "category": "fittings",
    "icon": "elbow",
    "price": "",
    "unit": "",
    "desc": "Familia de productos CODO DE P.V.C. CEM-ROS CED.40. Medidas disponibles: ( 90° x 1\" ), ( 90° x 2\" ), ( 90° x 21/2\" ), ( 90° x 3\" )."
  },
  {
    "id": "p-0245",
    "name": "CODO DE P.V.C. CEM-ROS CED40",
    "category": "fittings",
    "icon": "elbow",
    "price": "",
    "unit": "",
    "desc": "Familia de productos CODO DE P.V.C. CEM-ROS CED40. Medidas disponibles: ( 90° x 11/4\" )."
  },
  {
    "id": "p-0246",
    "name": "CODO DE P.V.C. CEM-ROS EN CED.40",
    "category": "fittings",
    "icon": "elbow",
    "price": "",
    "unit": "",
    "desc": "Familia de productos CODO DE P.V.C. CEM-ROS EN CED.40. Medidas disponibles: ( 90° x 3/4\" )."
  },
  {
    "id": "p-0247",
    "name": "CODO DE P.V.C. CEM. CED.80",
    "category": "fittings",
    "icon": "elbow",
    "price": "",
    "unit": "",
    "desc": "Familia de productos CODO DE P.V.C. CEM. CED.80. Medidas disponibles: ( 45º x 3/4\" )."
  },
  {
    "id": "p-0248",
    "name": "CODO DE P.V.C. CEM. EN CED.80",
    "category": "fittings",
    "icon": "elbow",
    "price": "",
    "unit": "",
    "desc": "Familia de productos CODO DE P.V.C. CEM. EN CED.80. Medidas disponibles: ( 45º x 1\" ), ( 45º x 1/2\" ), ( 45º x 11/2\" ), ( 45º x 11/4\" ), ( 45º x 2\" ), ( 45º x 3\" ), ( 45º x 4\" ), ( 45º x 6\" ), ( 45º x 8\" ), ( 90º x 1\" ), ( 90º x 1/2\" ), ( 90º x 11/2\" ), ( 90º x 11/4\" ), ( 90º x 21/2\" ), ( 90º x 3\" ), ( 90º x 3/4\" ), ( 90º x 4\" ), ( 90º x 6\" )."
  },
  {
    "id": "p-0249",
    "name": "CODO DE P.V.C. CEMENTAR S/METRICO",
    "category": "alcantarillado",
    "icon": "elbow",
    "price": "",
    "unit": "",
    "desc": "Familia de productos CODO DE P.V.C. CEMENTAR S/METRICO. Medidas disponibles: (90°X24)."
  },
  {
    "id": "p-0250",
    "name": "CODO DE P.V.C. DE 22° X 24\" S/MET. DOS CAMPANAS",
    "category": "fittings",
    "icon": "elbow",
    "price": "",
    "unit": "",
    "desc": "Familia de productos CODO DE P.V.C. DE 22° X 24\" S/MET. DOS CAMPANAS."
  },
  {
    "id": "p-0251",
    "name": "CODO DE P.V.C. DE 45 °X10\" P/ TUBO TODO DREN",
    "category": "tuberia",
    "icon": "elbow",
    "price": "",
    "unit": "",
    "desc": "Familia de productos CODO DE P.V.C. DE 45 °X10\" P/ TUBO TODO DREN."
  },
  {
    "id": "p-0252",
    "name": "CODO DE P.V.C. EN CED.40",
    "category": "fittings",
    "icon": "elbow",
    "price": "",
    "unit": "",
    "desc": "Familia de productos CODO DE P.V.C. EN CED.40. Medidas disponibles: ( 90º x 10\" ), ( 90º x 12\" ), ( 90º x 2\" ), ( 90º x 21/2\" ), ( 90º x 3\" ), ( 90º x 4\" ), ( 90º x 6\" ), ( 90º x 8\" )."
  },
  {
    "id": "p-0253",
    "name": "CODO DE P.V.C. EN CED.80",
    "category": "fittings",
    "icon": "elbow",
    "price": "",
    "unit": "",
    "desc": "Familia de productos CODO DE P.V.C. EN CED.80. Medidas disponibles: ( 90º x 10\" ), ( 90º x 12|\" ), ( 90º x 2\" ), ( 90º x 8\" )."
  },
  {
    "id": "p-0254",
    "name": "CODO DE P.V.C. EN S/METRICO",
    "category": "alcantarillado",
    "icon": "elbow",
    "price": "",
    "unit": "",
    "desc": "Familia de productos CODO DE P.V.C. EN S/METRICO. Medidas disponibles: ( 90º x 100\" )."
  },
  {
    "id": "p-0255",
    "name": "CODO DE P.V.C. ESPECIAL ABOSINADO MET/ING",
    "category": "fittings",
    "icon": "elbow",
    "price": "",
    "unit": "",
    "desc": "Familia de productos CODO DE P.V.C. ESPECIAL ABOSINADO MET/ING. Medidas disponibles: ( 45º x 6\" )."
  },
  {
    "id": "p-0256",
    "name": "CODO DE P.V.C. ESPIGA",
    "category": "fittings",
    "icon": "elbow",
    "price": "",
    "unit": "",
    "desc": "Familia de productos CODO DE P.V.C. ESPIGA. Medidas disponibles: 90°X1/2, 90°X3/4."
  },
  {
    "id": "p-0257",
    "name": "CODO DE P.V.C. ROSC. CED-40",
    "category": "fittings",
    "icon": "elbow",
    "price": "",
    "unit": "",
    "desc": "Familia de productos CODO DE P.V.C. ROSC. CED-40. Medidas disponibles: ( 90° x 1/2\" ), ( 90° x 11/4\" ), ( 90° x 2\" )."
  },
  {
    "id": "p-0258",
    "name": "CODO DE P.V.C. ROSC. CED.80",
    "category": "fittings",
    "icon": "elbow",
    "price": "",
    "unit": "",
    "desc": "Familia de productos CODO DE P.V.C. ROSC. CED.80. Medidas disponibles: ( 90º x 1\" )."
  },
  {
    "id": "p-0259",
    "name": "CODO DE P.V.C. ROSC. EXTERIOR CED-40",
    "category": "fittings",
    "icon": "elbow",
    "price": "",
    "unit": "",
    "desc": "Familia de productos CODO DE P.V.C. ROSC. EXTERIOR CED-40. Medidas disponibles: ( 90° x 1/2\" )."
  },
  {
    "id": "p-0260",
    "name": "CODO DE P.V.C. ROSC.CED-40",
    "category": "fittings",
    "icon": "elbow",
    "price": "",
    "unit": "",
    "desc": "Familia de productos CODO DE P.V.C. ROSC.CED-40. Medidas disponibles: ( 90° x 1\" ), ( 90° x 11/2\" ), ( 90° x 3/4\" )."
  },
  {
    "id": "p-0261",
    "name": "CODO DE P.V.C. ROSCAR EN CED. 80",
    "category": "fittings",
    "icon": "elbow",
    "price": "",
    "unit": "",
    "desc": "Familia de productos CODO DE P.V.C. ROSCAR EN CED. 80. Medidas disponibles: (90°X2\"), (90°X3/4\")."
  },
  {
    "id": "p-0262",
    "name": "CODO DE P.V.C. S-20 ALCANTARILLADO",
    "category": "alcantarillado",
    "icon": "elbow",
    "price": "",
    "unit": "",
    "desc": "Familia de productos CODO DE P.V.C. S-20 ALCANTARILLADO. Medidas disponibles: ( 90º x 6\" )."
  },
  {
    "id": "p-0263",
    "name": "CODO DE P.V.C. S-25 ALC",
    "category": "fittings",
    "icon": "elbow",
    "price": "",
    "unit": "",
    "desc": "Familia de productos CODO DE P.V.C. S-25 ALC. Medidas disponibles: ( 45º x 10\" ), ( 45º x 12\" ), ( 45º x 14\" ), ( 45º x 16\" ), ( 45º x 24\"), ( 45º x 4\" ), ( 45º x 6\" ), ( 45º x 8\" ), ( 90º x 10\" ), ( 90º x 12\" ), ( 90º x 14\" ), ( 90º x 4\" ), ( 90º x 8\" )."
  },
  {
    "id": "p-0264",
    "name": "CODO DE P.V.C. S/ING",
    "category": "fittings",
    "icon": "elbow",
    "price": "",
    "unit": "",
    "desc": "Familia de productos CODO DE P.V.C. S/ING. Medidas disponibles: (11°X6\")."
  },
  {
    "id": "p-0265",
    "name": "CODO DE P.V.C. S/INGLES",
    "category": "fittings",
    "icon": "elbow",
    "price": "",
    "unit": "",
    "desc": "Familia de productos CODO DE P.V.C. S/INGLES. Medidas disponibles: ( 11º x 8\" )."
  },
  {
    "id": "p-0266",
    "name": "CODO DE P.V.C. S/METRICO",
    "category": "alcantarillado",
    "icon": "elbow",
    "price": "",
    "unit": "",
    "desc": "Familia de productos CODO DE P.V.C. S/METRICO. Medidas disponibles: (90° X 4\")."
  },
  {
    "id": "p-0267",
    "name": "CODO DE P.V.C. S/METRICO 2 CAMPANA",
    "category": "alcantarillado",
    "icon": "elbow",
    "price": "",
    "unit": "",
    "desc": "Familia de productos CODO DE P.V.C. S/METRICO 2 CAMPANA. Medidas disponibles: ( 45º x 24\" )."
  },
  {
    "id": "p-0268",
    "name": "CODO DE P.V.C. SANIT. 2/CAMP",
    "category": "tuberia",
    "icon": "elbow",
    "price": "",
    "unit": "",
    "desc": "Familia de productos CODO DE P.V.C. SANIT. 2/CAMP. Medidas disponibles: ( 45º x 11/2\" ), ( 45º x 2\" ), ( 45º x 4\" )."
  },
  {
    "id": "p-0269",
    "name": "CODO DE P.V.C. SANIT. ANGER",
    "category": "tuberia",
    "icon": "elbow",
    "price": "",
    "unit": "",
    "desc": "Familia de productos CODO DE P.V.C. SANIT. ANGER. Medidas disponibles: ( 45º x 3\" ), ( 45º x 6\" )."
  },
  {
    "id": "p-0270",
    "name": "CODO DE P.V.C. SANITARIO 2 CAMP",
    "category": "tuberia",
    "icon": "elbow",
    "price": "",
    "unit": "",
    "desc": "Familia de productos CODO DE P.V.C. SANITARIO 2 CAMP. Medidas disponibles: ( 90º x 11/2 ), ( 90º x 2\" ), ( 90º x 4\" )."
  },
  {
    "id": "p-0271",
    "name": "CODO DE P.V.C. SANITARIO ANGER",
    "category": "tuberia",
    "icon": "elbow",
    "price": "",
    "unit": "",
    "desc": "Familia de productos CODO DE P.V.C. SANITARIO ANGER. Medidas disponibles: ( 90º x 11/2\" ), ( 90º x 2\" ), ( 90º x 3\" ), ( 90º x 4\" ), ( 90º x 6\" )."
  },
  {
    "id": "p-0272",
    "name": "CODO DE P.V.C. SANITARIO ECOTUB",
    "category": "tuberia",
    "icon": "elbow",
    "price": "",
    "unit": "",
    "desc": "Familia de productos CODO DE P.V.C. SANITARIO ECOTUB. Medidas disponibles: ( 45º x 11/2\" ), ( 45º x 2\" ), ( 45º x 3\" ), ( 45º x 4\" ), ( 90º x 11/2\" ), ( 90º x 2\" ), ( 90º x 4\" ), ( 90º x 6\" ), (45° X 6)."
  },
  {
    "id": "p-0273",
    "name": "CODO DE P.V.C. SANITARIO P/CEMENTAR",
    "category": "tuberia",
    "icon": "elbow",
    "price": "",
    "unit": "",
    "desc": "Familia de productos CODO DE P.V.C. SANITARIO P/CEMENTAR. Medidas disponibles: ( 45º x 4\" ), ( 45º x 8\" ), ( 90º x 4\" ), ( 90º x 8\" )."
  },
  {
    "id": "p-0274",
    "name": "CODO DE P.V.C. TRANS. MET-PIP DE 45° X 8\" CEM",
    "category": "fittings",
    "icon": "elbow",
    "price": "",
    "unit": "",
    "desc": "Familia de productos CODO DE P.V.C. TRANS. MET-PIP DE 45° X 8\" CEM."
  },
  {
    "id": "p-0275",
    "name": "CODO DE P.V.C. TRANS.ESPECIAL MET-ING",
    "category": "fittings",
    "icon": "elbow",
    "price": "",
    "unit": "",
    "desc": "Familia de productos CODO DE P.V.C. TRANS.ESPECIAL MET-ING. Medidas disponibles: 90° X 8\"."
  },
  {
    "id": "p-0276",
    "name": "CODO DE PPR TERMOFUSIONADO",
    "category": "fittings",
    "icon": "elbow",
    "price": "",
    "unit": "",
    "desc": "Familia de productos CODO DE PPR TERMOFUSIONADO. Medidas disponibles: (45° X 1\"), (45° X 1/2\"), (45° X 2\"), (45° X 3/4\"), (90° X 1\"), (90° X 11/2\"), (90° X 2\")."
  },
  {
    "id": "p-0277",
    "name": "CODO DE PVC S/ING",
    "category": "fittings",
    "icon": "elbow",
    "price": "",
    "unit": "",
    "desc": "Familia de productos CODO DE PVC S/ING. Medidas disponibles: (11°X4\")."
  },
  {
    "id": "p-0278",
    "name": "CODO DE PVC SANITARIO ECOTUB",
    "category": "tuberia",
    "icon": "elbow",
    "price": "",
    "unit": "",
    "desc": "Familia de productos CODO DE PVC SANITARIO ECOTUB. Medidas disponibles: (90X3)."
  },
  {
    "id": "p-0279",
    "name": "CODO EN ACERO SOLDABLE",
    "category": "fittings",
    "icon": "elbow",
    "price": "",
    "unit": "",
    "desc": "Familia de productos CODO EN ACERO SOLDABLE. Medidas disponibles: ( 90º x 10\" ), ( 90º x 4\" ), ( 90º x 6\" )."
  },
  {
    "id": "p-0280",
    "name": "CODO EN C.P.V.C. CED 80",
    "category": "fittings",
    "icon": "elbow",
    "price": "",
    "unit": "",
    "desc": "Familia de productos CODO EN C.P.V.C. CED 80. Medidas disponibles: ( 90º x 11/2\" )."
  },
  {
    "id": "p-0281",
    "name": "CODO EN C.P.V.C. CED-80",
    "category": "fittings",
    "icon": "elbow",
    "price": "",
    "unit": "",
    "desc": "Familia de productos CODO EN C.P.V.C. CED-80. Medidas disponibles: (90X1), (90X1/2), (90X2\")."
  },
  {
    "id": "p-0282",
    "name": "CODO EN FO.FO. BRIDADO",
    "category": "fittings",
    "icon": "elbow",
    "price": "",
    "unit": "",
    "desc": "Familia de productos CODO EN FO.FO. BRIDADO. Medidas disponibles: ( 22º X 2\" ), ( 22º x 10\" ), ( 22º x 12\" ), ( 22º x 14\" ), ( 22º x 18\" ), ( 22º x 21/2\" ), ( 22º x 3\" ), ( 22º x 4\" ), ( 22º x 6\" ), ( 22º x 8\" ), ( 45 X 24\" ), ( 45 X 30\" ), ( 45º X  10\" ), ( 45º x 12\" ), ( 45º x 14\" ), ( 45º x 16\" ), ( 45º x 2\" ), ( 45º x 21/2\" ), ( 45º x 3\" ), ( 45º x 4\" ), ( 45º x 6\" ), ( 45º x 8\" ), ( 90º x 10\" ), ( 90º x 12\" ), ( 90º x 14\" ), ( 90º x 2\" ), ( 90º x 21/2\" ), ( 90º x 3\" ), ( 90º x 4\" ), ( 90º x 6\" ), ( 90º x 8\" ), (11° X 10\"), (11° X 12\"), (11° X 16\"), (11° X 3\"), (11° X 6\"), (11° X 8\"), (11°X4\"), (22° X 16\"), (90° X 24\")."
  },
  {
    "id": "p-0283",
    "name": "CODO EN FO.FO. M.J. x M.J. BRIDADO",
    "category": "fittings",
    "icon": "elbow",
    "price": "",
    "unit": "",
    "desc": "Familia de productos CODO EN FO.FO. M.J. x M.J. BRIDADO. Medidas disponibles: ( 45º x 3\" )."
  },
  {
    "id": "p-0284",
    "name": "CODO EN FOFO.BRIDADO",
    "category": "fittings",
    "icon": "elbow",
    "price": "",
    "unit": "",
    "desc": "Familia de productos CODO EN FOFO.BRIDADO. Medidas disponibles: (90° X 16\")."
  },
  {
    "id": "p-0285",
    "name": "CODO EN P.V.C. ABOCINADO PIP",
    "category": "fittings",
    "icon": "elbow",
    "price": "",
    "unit": "",
    "desc": "Familia de productos CODO EN P.V.C. ABOCINADO PIP. Medidas disponibles: (45°X6), (90°X8)."
  },
  {
    "id": "p-0286",
    "name": "CODO EN PPR TERMOFUSION",
    "category": "fittings",
    "icon": "elbow",
    "price": "",
    "unit": "",
    "desc": "Familia de productos CODO EN PPR TERMOFUSION. Medidas disponibles: (90° X 1 1/4\"), (90° X 1/2\")."
  },
  {
    "id": "p-0287",
    "name": "CODO H.M. GALVANIZADO",
    "category": "fittings",
    "icon": "elbow",
    "price": "",
    "unit": "",
    "desc": "Familia de productos CODO H.M. GALVANIZADO. Medidas disponibles: (90° X 1\" ), (90°X 1/2\"), (90°X 4\" ), (90°X 6\" )."
  },
  {
    "id": "p-0288",
    "name": "CODO HEMBRA EN PPR TERMOFUSION",
    "category": "fittings",
    "icon": "elbow",
    "price": "",
    "unit": "",
    "desc": "Familia de productos CODO HEMBRA EN PPR TERMOFUSION. Medidas disponibles: (90° X 1/2\"), (90° X 3/4\")."
  },
  {
    "id": "p-0289",
    "name": "CODO INSERCION PARA ASPERCION",
    "category": "fittings",
    "icon": "elbow",
    "price": "",
    "unit": "",
    "desc": "Familia de productos CODO INSERCION PARA ASPERCION. Medidas disponibles: ( 90º x 1/2\" ), ( 90º x 3/4\" )."
  },
  {
    "id": "p-0290",
    "name": "CODO MJ DE 8\"X45 DUCTIL",
    "category": "fittings",
    "icon": "elbow",
    "price": "",
    "unit": "",
    "desc": "Familia de productos CODO MJ DE 8\"X45 DUCTIL."
  },
  {
    "id": "p-0291",
    "name": "CODO P.V.C. CAMPANA Y ANILLO 11° X 75MM",
    "category": "fittings",
    "icon": "elbow",
    "price": "",
    "unit": "",
    "desc": "Familia de productos CODO P.V.C. CAMPANA Y ANILLO 11° X 75MM. Medidas disponibles: (2\"), (3\")."
  },
  {
    "id": "p-0292",
    "name": "CODO P.V.C. CEDULA 80 90°",
    "category": "fittings",
    "icon": "elbow",
    "price": "",
    "unit": "",
    "desc": "Familia de productos CODO P.V.C. CEDULA 80 90°. Medidas disponibles: (2.1/2\")."
  },
  {
    "id": "p-0293",
    "name": "CODO PPR HEMBRA ROSC-INTERIOR",
    "category": "fittings",
    "icon": "elbow",
    "price": "",
    "unit": "",
    "desc": "Familia de productos CODO PPR HEMBRA ROSC-INTERIOR. Medidas disponibles: ( 90° X 3/4\")."
  },
  {
    "id": "p-0294",
    "name": "CODO PPR ROSC-EXTERIOR TERMOFUS",
    "category": "fittings",
    "icon": "elbow",
    "price": "",
    "unit": "",
    "desc": "Familia de productos CODO PPR ROSC-EXTERIOR TERMOFUS. Medidas disponibles: ( 90° X 1\"), ( 90° X 1/2\")."
  },
  {
    "id": "p-0295",
    "name": "CODO PPR ROSC-INTERIOR TERMOFUS",
    "category": "fittings",
    "icon": "elbow",
    "price": "",
    "unit": "",
    "desc": "Familia de productos CODO PPR ROSC-INTERIOR TERMOFUS. Medidas disponibles: ( 90° X 1/2\")."
  },
  {
    "id": "p-0296",
    "name": "CODO PPR TERMOFUSIONADO",
    "category": "fittings",
    "icon": "elbow",
    "price": "",
    "unit": "",
    "desc": "Familia de productos CODO PPR TERMOFUSIONADO. Medidas disponibles: (90° X 3/4\")."
  },
  {
    "id": "p-0297",
    "name": "CODO REVERSIBLE DE ALUMINIO",
    "category": "fittings",
    "icon": "elbow",
    "price": "",
    "unit": "",
    "desc": "Familia de productos CODO REVERSIBLE DE ALUMINIO. Medidas disponibles: ( 90º x 3\" ), ( 90º x 4\" )."
  },
  {
    "id": "p-0298",
    "name": "CODO SANIT. 2/CAMP. S-T50,D 11/2",
    "category": "tuberia",
    "icon": "elbow",
    "price": "",
    "unit": "",
    "desc": "Familia de productos CODO SANIT. 2/CAMP. S-T50,D 11/2. Medidas disponibles: ( 90º x 4\" )."
  },
  {
    "id": "p-0299",
    "name": "CODO SANIT. 2/CAMP. SAL-I/D11/2\"",
    "category": "tuberia",
    "icon": "elbow",
    "price": "",
    "unit": "",
    "desc": "Familia de productos CODO SANIT. 2/CAMP. SAL-I/D11/2\". Medidas disponibles: ( 90º x 4\" )."
  },
  {
    "id": "p-0300",
    "name": "CODO SANIT. 2/CAMP. SAL-L 11/2\"",
    "category": "tuberia",
    "icon": "elbow",
    "price": "",
    "unit": "",
    "desc": "Familia de productos CODO SANIT. 2/CAMP. SAL-L 11/2\". Medidas disponibles: ( 90º x 4\" )."
  },
  {
    "id": "p-0301",
    "name": "CODO SANIT. 2/CAMP. SAL-L 2\"",
    "category": "tuberia",
    "icon": "elbow",
    "price": "",
    "unit": "",
    "desc": "Familia de productos CODO SANIT. 2/CAMP. SAL-L 2\". Medidas disponibles: ( 90º x 4\" )."
  },
  {
    "id": "p-0302",
    "name": "CODO SANIT. 2/CAMP. SAL-T 11/2",
    "category": "tuberia",
    "icon": "elbow",
    "price": "",
    "unit": "",
    "desc": "Familia de productos CODO SANIT. 2/CAMP. SAL-T 11/2. Medidas disponibles: ( 90º x 4\" )."
  },
  {
    "id": "p-0303",
    "name": "CODO SANIT. 2/CAMP. SAL-T50,1/11/2\"",
    "category": "tuberia",
    "icon": "elbow",
    "price": "",
    "unit": "",
    "desc": "Familia de productos CODO SANIT. 2/CAMP. SAL-T50,1/11/2\". Medidas disponibles: ( 90º x 4\" )."
  },
  {
    "id": "p-0304",
    "name": "CODO SANIT.2/CAMP. SAL-T/I 11/2",
    "category": "tuberia",
    "icon": "elbow",
    "price": "",
    "unit": "",
    "desc": "Familia de productos CODO SANIT.2/CAMP. SAL-T/I 11/2. Medidas disponibles: ( 90º x 4\" )."
  },
  {
    "id": "p-0305",
    "name": "CODO SANITARIO 2 CAMP. SAL-T 2\"",
    "category": "tuberia",
    "icon": "elbow",
    "price": "",
    "unit": "",
    "desc": "Familia de productos CODO SANITARIO 2 CAMP. SAL-T 2\". Medidas disponibles: ( 90º x 4\" )."
  },
  {
    "id": "p-0306",
    "name": "CODO SANITARIO 2 CAMP. SAL-T/D 2\"",
    "category": "tuberia",
    "icon": "elbow",
    "price": "",
    "unit": "",
    "desc": "Familia de productos CODO SANITARIO 2 CAMP. SAL-T/D 2\". Medidas disponibles: ( 90º x 4\" )."
  },
  {
    "id": "p-0307",
    "name": "CODO SANITARIO 2 CAMP. SAL-T/I/D 2\"",
    "category": "tuberia",
    "icon": "elbow",
    "price": "",
    "unit": "",
    "desc": "Familia de productos CODO SANITARIO 2 CAMP. SAL-T/I/D 2\". Medidas disponibles: ( 90º x 4\" )."
  },
  {
    "id": "p-0308",
    "name": "CODO SANITARIO 2 CAMP. SALIDA-LATERAL /D 2\"",
    "category": "tuberia",
    "icon": "elbow",
    "price": "",
    "unit": "",
    "desc": "Familia de productos CODO SANITARIO 2 CAMP. SALIDA-LATERAL /D 2\". Medidas disponibles: ( 90º x 4\" )."
  },
  {
    "id": "p-0309",
    "name": "CODO SANITARIO 2 CAMP. SALT/I 2\"",
    "category": "tuberia",
    "icon": "elbow",
    "price": "",
    "unit": "",
    "desc": "Familia de productos CODO SANITARIO 2 CAMP. SALT/I 2\". Medidas disponibles: ( 90º x 4\" )."
  },
  {
    "id": "p-0310",
    "name": "CODO SANITARIO DE P.V.C. P/CEMENTAR",
    "category": "tuberia",
    "icon": "elbow",
    "price": "",
    "unit": "",
    "desc": "Familia de productos CODO SANITARIO DE P.V.C. P/CEMENTAR. Medidas disponibles: ( 90º x 6\" )."
  },
  {
    "id": "p-0311",
    "name": "COLA DE COCHINA",
    "category": "fittings",
    "icon": "pipe",
    "price": "",
    "unit": "",
    "desc": "Familia de productos COLA DE COCHINA. Medidas disponibles: ( 1/4\" )."
  },
  {
    "id": "p-0312",
    "name": "COLADERA CUADRADA METAL 4X4 INSTA.-REX",
    "category": "fittings",
    "icon": "pipe",
    "price": "",
    "unit": "",
    "desc": "Familia de productos COLADERA CUADRADA METAL 4X4 INSTA.-REX. Medidas disponibles: ( 2\" )."
  },
  {
    "id": "p-0313",
    "name": "COLADERA PLUVIAL EN FO.FO. CON TAPA CIEGA",
    "category": "fittings",
    "icon": "pipe",
    "price": "",
    "unit": "",
    "desc": "Familia de productos COLADERA PLUVIAL EN FO.FO. CON TAPA CIEGA."
  },
  {
    "id": "p-0314",
    "name": "COLADERA PLUVIAL EN PAD CON TAPA CIEGA",
    "category": "fittings",
    "icon": "pipe",
    "price": "",
    "unit": "",
    "desc": "Familia de productos COLADERA PLUVIAL EN PAD CON TAPA CIEGA."
  },
  {
    "id": "p-0315",
    "name": "COLADERA UNIVERSAL",
    "category": "fittings",
    "icon": "pipe",
    "price": "",
    "unit": "",
    "desc": "Familia de productos COLADERA UNIVERSAL."
  },
  {
    "id": "p-0316",
    "name": "COLLARIN C/SALIDA S/INGLES",
    "category": "fittings",
    "icon": "pipe",
    "price": "",
    "unit": "",
    "desc": "Familia de productos COLLARIN C/SALIDA S/INGLES. Medidas disponibles: ( 6 X 2\" )."
  },
  {
    "id": "p-0317",
    "name": "CONECTOR CONDUIT R-1 PESADO CON TUERCA",
    "category": "fittings",
    "icon": "pipe",
    "price": "",
    "unit": "",
    "desc": "Familia de productos CONECTOR CONDUIT R-1 PESADO CON TUERCA. Medidas disponibles: ( 1 1/2\" ), ( 3/4\" )."
  },
  {
    "id": "p-0318",
    "name": "CONECTOR HEMBRA PPR",
    "category": "fittings",
    "icon": "pipe",
    "price": "",
    "unit": "",
    "desc": "Familia de productos CONECTOR HEMBRA PPR. Medidas disponibles: (1\"), (1/2\"), (11/2\"), (11/4\"), (2\"), (3/4\")."
  },
  {
    "id": "p-0319",
    "name": "CONECTOR MACHO PPR",
    "category": "fittings",
    "icon": "pipe",
    "price": "",
    "unit": "",
    "desc": "Familia de productos CONECTOR MACHO PPR. Medidas disponibles: (1\"), (1/2\"), (11/2\"), (11/4\"), (2\"), (3/4\")."
  },
  {
    "id": "p-0320",
    "name": "CONECTOR PLASTICO CON ROSCA INTERNA FPT",
    "category": "fittings",
    "icon": "pipe",
    "price": "",
    "unit": "",
    "desc": "Familia de productos CONECTOR PLASTICO CON ROSCA INTERNA FPT. Medidas disponibles: (3/4\")."
  },
  {
    "id": "p-0321",
    "name": "CONO SANIT. LARGO CESPOL",
    "category": "tuberia",
    "icon": "pipe",
    "price": "",
    "unit": "",
    "desc": "Familia de productos CONO SANIT. LARGO CESPOL."
  },
  {
    "id": "p-0322",
    "name": "CONO SANITARIO CORTO COLADERA",
    "category": "tuberia",
    "icon": "pipe",
    "price": "",
    "unit": "",
    "desc": "Familia de productos CONO SANITARIO CORTO COLADERA."
  },
  {
    "id": "p-0323",
    "name": "CONTRAMARCO CON TAPA CIEGA EN PAD",
    "category": "alcantarillado",
    "icon": "drain",
    "price": "",
    "unit": "",
    "desc": "Familia de productos CONTRAMARCO CON TAPA CIEGA EN PAD."
  },
  {
    "id": "p-0324",
    "name": "CONTRAMARCO DE RIEL C/ DOBLE",
    "category": "alcantarillado",
    "icon": "drain",
    "price": "",
    "unit": "",
    "desc": "Familia de productos CONTRAMARCO DE RIEL C/ DOBLE. Medidas disponibles: ( 4\" x 1.40 MTS. )."
  },
  {
    "id": "p-0325",
    "name": "CONTRAMARCO DE RIEL CANAL",
    "category": "alcantarillado",
    "icon": "drain",
    "price": "",
    "unit": "",
    "desc": "Familia de productos CONTRAMARCO DE RIEL CANAL. Medidas disponibles: ( 4\" x 1.10 Mts. ), ( 4\" x 1.20 Mts. ), ( 4\" x 1.25 Mts. ), ( 4\" x 1.30 Mts. ), ( 4\" x 1.40 Mts. ), ( 4\" x 1.50 Mts. ), ( 4\" x 1.60 Mts. ), ( 4\" x 1.80 Mts. ), ( 4\" x 1.90 Mts. ), ( 4\" x 2.40 MTS. ), ( 4\" x 90 cm. ), ( 6\" x 1.40 MTS. ), ( 6\" x 1.70 MTS. ), ( 6\" x 1.80 MTS. ), ( 6\" x 1.90 MTS. ), (4\" X 1.70 MTS.), (4X2.10MTS.), (6 X 1.60MTS), (6\" X 1.50MTS), (6X2.00MTS.), (6X2.20MTS.)."
  },
  {
    "id": "p-0326",
    "name": "CONTRAMARCO DE RIEL CANAL DOBLE",
    "category": "alcantarillado",
    "icon": "drain",
    "price": "",
    "unit": "",
    "desc": "Familia de productos CONTRAMARCO DE RIEL CANAL DOBLE. Medidas disponibles: ( 4\" x 1.80 Mts. ), ( 6\" x 1.80 Mts. )."
  },
  {
    "id": "p-0327",
    "name": "CONTRAMARCO DOBLE",
    "category": "alcantarillado",
    "icon": "drain",
    "price": "",
    "unit": "",
    "desc": "Familia de productos CONTRAMARCO DOBLE. Medidas disponibles: 4\" X 1.80 MTS.."
  },
  {
    "id": "p-0328",
    "name": "CONTRAMARCO DOBLE MTS",
    "category": "alcantarillado",
    "icon": "drain",
    "price": "",
    "unit": "",
    "desc": "Familia de productos CONTRAMARCO DOBLE MTS. Medidas disponibles: ( 4 X 1.50 )."
  },
  {
    "id": "p-0329",
    "name": "COPLE A.C. GALVANIZADO CED-40",
    "category": "fittings",
    "icon": "pipe",
    "price": "",
    "unit": "",
    "desc": "Familia de productos COPLE A.C. GALVANIZADO CED-40. Medidas disponibles: (1 1/2\")."
  },
  {
    "id": "p-0330",
    "name": "COPLE CEMENTAR",
    "category": "fittings",
    "icon": "pipe",
    "price": "",
    "unit": "",
    "desc": "Familia de productos COPLE CEMENTAR. Medidas disponibles: 4\" S-20."
  },
  {
    "id": "p-0331",
    "name": "COPLE CEMENTAR DE 10\" IPS 1 MET. DE LARGO C7",
    "category": "fittings",
    "icon": "pipe",
    "price": "",
    "unit": "",
    "desc": "Familia de productos COPLE CEMENTAR DE 10\" IPS 1 MET. DE LARGO C7."
  },
  {
    "id": "p-0332",
    "name": "COPLE COMPRESION DE P.V.C. C-40",
    "category": "fittings",
    "icon": "pipe",
    "price": "",
    "unit": "",
    "desc": "Familia de productos COPLE COMPRESION DE P.V.C. C-40. Medidas disponibles: (21/2\")."
  },
  {
    "id": "p-0333",
    "name": "COPLE COMPRESION DE P.V.C. CED-40",
    "category": "fittings",
    "icon": "pipe",
    "price": "",
    "unit": "",
    "desc": "Familia de productos COPLE COMPRESION DE P.V.C. CED-40. Medidas disponibles: ( 3\" ), ( 4\" )."
  },
  {
    "id": "p-0334",
    "name": "COPLE COMPRESION DE P.V.C. CED.40",
    "category": "fittings",
    "icon": "pipe",
    "price": "",
    "unit": "",
    "desc": "Familia de productos COPLE COMPRESION DE P.V.C. CED.40. Medidas disponibles: ( 1\" ), ( 1/2\" ), ( 11/2\" ), ( 11/4\" ), ( 2\" ), ( 3/4\" )."
  },
  {
    "id": "p-0335",
    "name": "COPLE COMRESION DE P.V.C. CED.40",
    "category": "fittings",
    "icon": "pipe",
    "price": "",
    "unit": "",
    "desc": "Familia de productos COPLE COMRESION DE P.V.C. CED.40. Medidas disponibles: ( 6\" )."
  },
  {
    "id": "p-0336",
    "name": "COPLE CONDUIT R-1 PESADO",
    "category": "fittings",
    "icon": "pipe",
    "price": "",
    "unit": "",
    "desc": "Familia de productos COPLE CONDUIT R-1 PESADO. Medidas disponibles: ( 1 1/2\" ), ( 3\" )."
  },
  {
    "id": "p-0337",
    "name": "COPLE DE C.P.V.C",
    "category": "fittings",
    "icon": "pipe",
    "price": "",
    "unit": "",
    "desc": "Familia de productos COPLE DE C.P.V.C. Medidas disponibles: ( 1\" ), ( 1/2\" ), ( 2\" ), ( 3/4\" )."
  },
  {
    "id": "p-0338",
    "name": "COPLE DE C.P.V.C. CED-80 PARA CEMENTAR",
    "category": "fittings",
    "icon": "pipe",
    "price": "",
    "unit": "",
    "desc": "Familia de productos COPLE DE C.P.V.C. CED-80 PARA CEMENTAR. Medidas disponibles: (11/2\")."
  },
  {
    "id": "p-0339",
    "name": "COPLE DE C.P.V.C. P/CEM. EN CEDULA 80",
    "category": "fittings",
    "icon": "pipe",
    "price": "",
    "unit": "",
    "desc": "Familia de productos COPLE DE C.P.V.C. P/CEM. EN CEDULA 80. Medidas disponibles: (4\"), (6\")."
  },
  {
    "id": "p-0340",
    "name": "COPLE DE C.P.V.C. PARA CEMENTAR",
    "category": "fittings",
    "icon": "pipe",
    "price": "",
    "unit": "",
    "desc": "Familia de productos COPLE DE C.P.V.C. PARA CEMENTAR. Medidas disponibles: (11/2\")."
  },
  {
    "id": "p-0341",
    "name": "COPLE DE EXPANSION DE P.V.C. CED.40",
    "category": "fittings",
    "icon": "pipe",
    "price": "",
    "unit": "",
    "desc": "Familia de productos COPLE DE EXPANSION DE P.V.C. CED.40. Medidas disponibles: ( 3/4\" )."
  },
  {
    "id": "p-0342",
    "name": "COPLE DE P.V.C. ABOCINADO PIP",
    "category": "fittings",
    "icon": "pipe",
    "price": "",
    "unit": "",
    "desc": "Familia de productos COPLE DE P.V.C. ABOCINADO PIP. Medidas disponibles: (15\")."
  },
  {
    "id": "p-0343",
    "name": "COPLE DE P.V.C. ABOSINADO SISTEMA AMERICANA",
    "category": "fittings",
    "icon": "pipe",
    "price": "",
    "unit": "",
    "desc": "Familia de productos COPLE DE P.V.C. ABOSINADO SISTEMA AMERICANA. Medidas disponibles: ( 15\" )."
  },
  {
    "id": "p-0344",
    "name": "COPLE DE P.V.C. ABOSINADO SISTEMA AMERICANO",
    "category": "fittings",
    "icon": "pipe",
    "price": "",
    "unit": "",
    "desc": "Familia de productos COPLE DE P.V.C. ABOSINADO SISTEMA AMERICANO. Medidas disponibles: ( 8\" )."
  },
  {
    "id": "p-0345",
    "name": "COPLE DE P.V.C. ABOSINADO SISTEMA AMERICANO PARA CEMENTAR",
    "category": "fittings",
    "icon": "pipe",
    "price": "",
    "unit": "",
    "desc": "Familia de productos COPLE DE P.V.C. ABOSINADO SISTEMA AMERICANO PARA CEMENTAR. Medidas disponibles: ( 10\" ), ( 12\" )."
  },
  {
    "id": "p-0346",
    "name": "COPLE DE P.V.C. C-40 ROSCADO",
    "category": "fittings",
    "icon": "pipe",
    "price": "",
    "unit": "",
    "desc": "Familia de productos COPLE DE P.V.C. C-40 ROSCADO. Medidas disponibles: (3/4)."
  },
  {
    "id": "p-0347",
    "name": "COPLE DE P.V.C. DE 6\" P/DESCARGA DE CORRUGADO",
    "category": "fittings",
    "icon": "pipe",
    "price": "",
    "unit": "",
    "desc": "Familia de productos COPLE DE P.V.C. DE 6\" P/DESCARGA DE CORRUGADO."
  },
  {
    "id": "p-0348",
    "name": "COPLE DE P.V.C. DE 8\" P/DESCARGA CORRUGADO",
    "category": "fittings",
    "icon": "pipe",
    "price": "",
    "unit": "",
    "desc": "Familia de productos COPLE DE P.V.C. DE 8\" P/DESCARGA CORRUGADO."
  },
  {
    "id": "p-0349",
    "name": "COPLE DE P.V.C. EN S-25 ABOSINADO",
    "category": "fittings",
    "icon": "pipe",
    "price": "",
    "unit": "",
    "desc": "Familia de productos COPLE DE P.V.C. EN S-25 ABOSINADO. Medidas disponibles: ( 6\" )."
  },
  {
    "id": "p-0350",
    "name": "COPLE DE P.V.C. P/CEM. EN CED.40",
    "category": "fittings",
    "icon": "pipe",
    "price": "",
    "unit": "",
    "desc": "Familia de productos COPLE DE P.V.C. P/CEM. EN CED.40. Medidas disponibles: ( 1/2\" ), ( 12\" ), ( 3\" ), ( 4\" ), ( 6\" ), ( 8\" )."
  },
  {
    "id": "p-0351",
    "name": "COPLE DE P.V.C. P/CEM. EN CED.80",
    "category": "fittings",
    "icon": "pipe",
    "price": "",
    "unit": "",
    "desc": "Familia de productos COPLE DE P.V.C. P/CEM. EN CED.80. Medidas disponibles: ( 1\" ), ( 1/2\" ), ( 10\" ), ( 12\" ), ( 2\" ), ( 21/2\" ), ( 3\" ), ( 4\" ), ( 6\" ), ( 8\" )."
  },
  {
    "id": "p-0352",
    "name": "COPLE DE P.V.C. P/CEM. EN CED40",
    "category": "fittings",
    "icon": "pipe",
    "price": "",
    "unit": "",
    "desc": "Familia de productos COPLE DE P.V.C. P/CEM. EN CED40. Medidas disponibles: ( 10\" )."
  },
  {
    "id": "p-0353",
    "name": "COPLE DE P.V.C. P/CEM. EN CED80",
    "category": "fittings",
    "icon": "pipe",
    "price": "",
    "unit": "",
    "desc": "Familia de productos COPLE DE P.V.C. P/CEM. EN CED80. Medidas disponibles: ( 11/2\" ), ( 11/4\" )."
  },
  {
    "id": "p-0354",
    "name": "COPLE DE P.V.C. P/CEMENTAR EN CED.40",
    "category": "fittings",
    "icon": "pipe",
    "price": "",
    "unit": "",
    "desc": "Familia de productos COPLE DE P.V.C. P/CEMENTAR EN CED.40. Medidas disponibles: ( 1\" ), ( 11/2\" ), ( 11/4\" ), ( 2\" ), ( 21/2\" ), ( 3/4\" )."
  },
  {
    "id": "p-0355",
    "name": "COPLE DE P.V.C. PCEM. EN CED.80",
    "category": "fittings",
    "icon": "pipe",
    "price": "",
    "unit": "",
    "desc": "Familia de productos COPLE DE P.V.C. PCEM. EN CED.80. Medidas disponibles: ( 3/4\" )."
  },
  {
    "id": "p-0356",
    "name": "COPLE DE P.V.C. S/METRICO ABOCINADO P/CEM",
    "category": "alcantarillado",
    "icon": "drain",
    "price": "",
    "unit": "",
    "desc": "Familia de productos COPLE DE P.V.C. S/METRICO ABOCINADO P/CEM. Medidas disponibles: ( 12\" )."
  },
  {
    "id": "p-0357",
    "name": "COPLE DE P.V.C. S/METRICO ABOSINADO P/CEMENAR",
    "category": "alcantarillado",
    "icon": "drain",
    "price": "",
    "unit": "",
    "desc": "Familia de productos COPLE DE P.V.C. S/METRICO ABOSINADO P/CEMENAR. Medidas disponibles: ( 4\" )."
  },
  {
    "id": "p-0358",
    "name": "COPLE DE P.V.C. S/METRICO ABOSINADO P/CEMENTAR",
    "category": "alcantarillado",
    "icon": "drain",
    "price": "",
    "unit": "",
    "desc": "Familia de productos COPLE DE P.V.C. S/METRICO ABOSINADO P/CEMENTAR. Medidas disponibles: ( 10\" ), ( 6\" ), ( 8\" )."
  },
  {
    "id": "p-0359",
    "name": "COPLE DE P.V.C. SANIT. DILATACION",
    "category": "tuberia",
    "icon": "pipe",
    "price": "",
    "unit": "",
    "desc": "Familia de productos COPLE DE P.V.C. SANIT. DILATACION. Medidas disponibles: ( 2\" ), ( 3\" ), ( 4\" ), ( 6\" ), ( 8\" )."
  },
  {
    "id": "p-0360",
    "name": "COPLE DE P.V.C. SANITARIO ECOTUB",
    "category": "tuberia",
    "icon": "pipe",
    "price": "",
    "unit": "",
    "desc": "Familia de productos COPLE DE P.V.C. SANITARIO ECOTUB. Medidas disponibles: ( 11/2\" )."
  },
  {
    "id": "p-0361",
    "name": "COPLE DE P.V.C. SANITARIO ECOTUB CEMENTAR",
    "category": "tuberia",
    "icon": "pipe",
    "price": "",
    "unit": "",
    "desc": "Familia de productos COPLE DE P.V.C. SANITARIO ECOTUB CEMENTAR. Medidas disponibles: ( 2\" ), ( 4\" ), ( 6\" ), ( 8\" )."
  },
  {
    "id": "p-0362",
    "name": "COPLE DE P.V.C. TRANS. DE 6\" PAD A 150mm MET P/CEMENTAR",
    "category": "fittings",
    "icon": "pipe",
    "price": "",
    "unit": "",
    "desc": "Familia de productos COPLE DE P.V.C. TRANS. DE 6\" PAD A 150mm MET P/CEMENTAR."
  },
  {
    "id": "p-0363",
    "name": "COPLE DE P.V.C. TRANS. HIDRAULICO-SANITARIO",
    "category": "tuberia",
    "icon": "pipe",
    "price": "",
    "unit": "",
    "desc": "Familia de productos COPLE DE P.V.C. TRANS. HIDRAULICO-SANITARIO. Medidas disponibles: ( 2\" a 2\" )."
  },
  {
    "id": "p-0364",
    "name": "COPLE DE P.V.C. TRANS. IPS-MET",
    "category": "fittings",
    "icon": "pipe",
    "price": "",
    "unit": "",
    "desc": "Familia de productos COPLE DE P.V.C. TRANS. IPS-MET. Medidas disponibles: (10\" X 250)."
  },
  {
    "id": "p-0365",
    "name": "COPLE DE P.V.C. TRANS. MET-PIP",
    "category": "fittings",
    "icon": "pipe",
    "price": "",
    "unit": "",
    "desc": "Familia de productos COPLE DE P.V.C. TRANS. MET-PIP. Medidas disponibles: (10 X 250)."
  },
  {
    "id": "p-0366",
    "name": "COPLE DE P.V.C. TRANS. S/ING-AME",
    "category": "fittings",
    "icon": "pipe",
    "price": "",
    "unit": "",
    "desc": "Familia de productos COPLE DE P.V.C. TRANS. S/ING-AME. Medidas disponibles: ( 6\" a 6\" ), ( 8\")."
  },
  {
    "id": "p-0367",
    "name": "COPLE DE P.V.C. TRANS. S/ING-MET",
    "category": "fittings",
    "icon": "pipe",
    "price": "",
    "unit": "",
    "desc": "Familia de productos COPLE DE P.V.C. TRANS. S/ING-MET. Medidas disponibles: ( 4\" a 100 ), ( 6\" a 150 ), ( 8\" a 200 )."
  },
  {
    "id": "p-0368",
    "name": "COPLE DE P.V.C. TRANS. S/ING-MET CEMENTAR",
    "category": "fittings",
    "icon": "pipe",
    "price": "",
    "unit": "",
    "desc": "Familia de productos COPLE DE P.V.C. TRANS. S/ING-MET CEMENTAR. Medidas disponibles: ( 6\" a 150 )."
  },
  {
    "id": "p-0369",
    "name": "COPLE DE P.V.C. TRANS. S/ING-MET P/CEMENTAR",
    "category": "fittings",
    "icon": "pipe",
    "price": "",
    "unit": "",
    "desc": "Familia de productos COPLE DE P.V.C. TRANS. S/ING-MET P/CEMENTAR. Medidas disponibles: ( 12\" a 315mm )."
  },
  {
    "id": "p-0370",
    "name": "COPLE DE P.V.C. TRANS. S/MET-PIP",
    "category": "fittings",
    "icon": "pipe",
    "price": "",
    "unit": "",
    "desc": "Familia de productos COPLE DE P.V.C. TRANS. S/MET-PIP. Medidas disponibles: ( 16\" a 15\" )."
  },
  {
    "id": "p-0371",
    "name": "COPLE DE P.V.C. TRANS. S/PIP-MET",
    "category": "fittings",
    "icon": "pipe",
    "price": "",
    "unit": "",
    "desc": "Familia de productos COPLE DE P.V.C. TRANS. S/PIP-MET. Medidas disponibles: (15\" A 14\")."
  },
  {
    "id": "p-0372",
    "name": "COPLE DE PPR TERMOFUSONADO",
    "category": "fittings",
    "icon": "pipe",
    "price": "",
    "unit": "",
    "desc": "Familia de productos COPLE DE PPR TERMOFUSONADO. Medidas disponibles: ( 1\"), ( 1/2\"), ( 11/2\"), ( 2\")."
  },
  {
    "id": "p-0373",
    "name": "COPLE DE PVC SANITARIO ECOTUB",
    "category": "tuberia",
    "icon": "pipe",
    "price": "",
    "unit": "",
    "desc": "Familia de productos COPLE DE PVC SANITARIO ECOTUB. Medidas disponibles: (3\")."
  },
  {
    "id": "p-0374",
    "name": "COPLE DE PVC. ABOCINADO",
    "category": "fittings",
    "icon": "pipe",
    "price": "",
    "unit": "",
    "desc": "Familia de productos COPLE DE PVC. ABOCINADO. Medidas disponibles: (24\")."
  },
  {
    "id": "p-0375",
    "name": "COPLE DE TRANS. ABOCINADO DE P.V.C. MET-PIP",
    "category": "fittings",
    "icon": "pipe",
    "price": "",
    "unit": "",
    "desc": "Familia de productos COPLE DE TRANS. ABOCINADO DE P.V.C. MET-PIP. Medidas disponibles: ( 16\" X 16\")."
  },
  {
    "id": "p-0376",
    "name": "COPLE DE TRANS. EN P.V.C. PIP-MET ABOCINADO",
    "category": "fittings",
    "icon": "pipe",
    "price": "",
    "unit": "",
    "desc": "Familia de productos COPLE DE TRANS. EN P.V.C. PIP-MET ABOCINADO. Medidas disponibles: (6X160), (8X200)."
  },
  {
    "id": "p-0377",
    "name": "COPLE DE TRANSICION ADS-TODODREN",
    "category": "fittings",
    "icon": "pipe",
    "price": "",
    "unit": "",
    "desc": "Familia de productos COPLE DE TRANSICION ADS-TODODREN. Medidas disponibles: 12\"."
  },
  {
    "id": "p-0378",
    "name": "COPLE DE TRANSICION ESPECIAL PIP CEMENTAR - ESPIGA METRICO",
    "category": "fittings",
    "icon": "pipe",
    "price": "",
    "unit": "",
    "desc": "Familia de productos COPLE DE TRANSICION ESPECIAL PIP CEMENTAR - ESPIGA METRICO. Medidas disponibles: (12\")."
  },
  {
    "id": "p-0379",
    "name": "COPLE DE TRANSICION MET-PIP DE 10\" CEMENTAR",
    "category": "fittings",
    "icon": "pipe",
    "price": "",
    "unit": "",
    "desc": "Familia de productos COPLE DE TRANSICION MET-PIP DE 10\" CEMENTAR."
  },
  {
    "id": "p-0380",
    "name": "COPLE DE TRANSICION MET-PIP DE 12\" CEMENTAR",
    "category": "fittings",
    "icon": "pipe",
    "price": "",
    "unit": "",
    "desc": "Familia de productos COPLE DE TRANSICION MET-PIP DE 12\" CEMENTAR."
  },
  {
    "id": "p-0381",
    "name": "COPLE DE TRANSICION PTM-ADS",
    "category": "fittings",
    "icon": "pipe",
    "price": "",
    "unit": "",
    "desc": "Familia de productos COPLE DE TRANSICION PTM-ADS. Medidas disponibles: 15\"."
  },
  {
    "id": "p-0382",
    "name": "COPLE EN A.C. GALVANIZADO",
    "category": "fittings",
    "icon": "pipe",
    "price": "",
    "unit": "",
    "desc": "Familia de productos COPLE EN A.C. GALVANIZADO. Medidas disponibles: (1/2\")."
  },
  {
    "id": "p-0383",
    "name": "COPLE EN C.P.V.C. CED-80",
    "category": "fittings",
    "icon": "pipe",
    "price": "",
    "unit": "",
    "desc": "Familia de productos COPLE EN C.P.V.C. CED-80. Medidas disponibles: (1\"), (1/2\"), (2\")."
  },
  {
    "id": "p-0384",
    "name": "COPLE EN P.V.C. ABOCINADO PIP",
    "category": "fittings",
    "icon": "pipe",
    "price": "",
    "unit": "",
    "desc": "Familia de productos COPLE EN P.V.C. ABOCINADO PIP. Medidas disponibles: (6\")."
  },
  {
    "id": "p-0385",
    "name": "COPLE ENLACE DE POLIPROPILENO",
    "category": "fittings",
    "icon": "pipe",
    "price": "",
    "unit": "",
    "desc": "Familia de productos COPLE ENLACE DE POLIPROPILENO. Medidas disponibles: ( 1/2\" )."
  },
  {
    "id": "p-0386",
    "name": "COPLE ESPIGA DE P.V.C. MANG-MANG",
    "category": "fittings",
    "icon": "pipe",
    "price": "",
    "unit": "",
    "desc": "Familia de productos COPLE ESPIGA DE P.V.C. MANG-MANG. Medidas disponibles: ( 1\" )."
  },
  {
    "id": "p-0387",
    "name": "COPLE ESPIGA DE P.V.C. MANG.-MANG",
    "category": "fittings",
    "icon": "pipe",
    "price": "",
    "unit": "",
    "desc": "Familia de productos COPLE ESPIGA DE P.V.C. MANG.-MANG. Medidas disponibles: ( 1/2\" ), ( 3/4\" )."
  },
  {
    "id": "p-0388",
    "name": "COPLE EXPANSION DE P.V.C. CED.40",
    "category": "fittings",
    "icon": "pipe",
    "price": "",
    "unit": "",
    "desc": "Familia de productos COPLE EXPANSION DE P.V.C. CED.40. Medidas disponibles: ( 1\" ), ( 1/2\" ), ( 11/2\" ), ( 11/4\" ), ( 2\" ), ( 21/2\" )."
  },
  {
    "id": "p-0389",
    "name": "COPLE P.V.C. C-40 ROCADO",
    "category": "fittings",
    "icon": "pipe",
    "price": "",
    "unit": "",
    "desc": "Familia de productos COPLE P.V.C. C-40 ROCADO. Medidas disponibles: (1/2\"), (2\")."
  },
  {
    "id": "p-0390",
    "name": "COPLE P.V.C. ESPECIAL CON ESPIGA LATONADO MANG-MANG",
    "category": "fittings",
    "icon": "pipe",
    "price": "",
    "unit": "",
    "desc": "Familia de productos COPLE P.V.C. ESPECIAL CON ESPIGA LATONADO MANG-MANG. Medidas disponibles: (1\")."
  },
  {
    "id": "p-0391",
    "name": "COPLE P.V.C. INSERSION EN",
    "category": "fittings",
    "icon": "pipe",
    "price": "",
    "unit": "",
    "desc": "Familia de productos COPLE P.V.C. INSERSION EN. Medidas disponibles: ( 6\" )."
  },
  {
    "id": "p-0392",
    "name": "COPLE P.V.C. S/METRICO ABOCINADO P/CEM",
    "category": "alcantarillado",
    "icon": "drain",
    "price": "",
    "unit": "",
    "desc": "Familia de productos COPLE P.V.C. S/METRICO ABOCINADO P/CEM. Medidas disponibles: ( 16\")."
  },
  {
    "id": "p-0393",
    "name": "COPLE PPR TERMOFUSONADO",
    "category": "fittings",
    "icon": "pipe",
    "price": "",
    "unit": "",
    "desc": "Familia de productos COPLE PPR TERMOFUSONADO. Medidas disponibles: ( 3/4\")."
  },
  {
    "id": "p-0394",
    "name": "COPLE PVC DE 4\" CEMENTAR-ESPIGA SANITARIO",
    "category": "tuberia",
    "icon": "pipe",
    "price": "",
    "unit": "",
    "desc": "Familia de productos COPLE PVC DE 4\" CEMENTAR-ESPIGA SANITARIO."
  },
  {
    "id": "p-0395",
    "name": "COPLE REGULAR PE-AL-PE 1/2 X PE-AL-PE 1/2 DE LATON",
    "category": "fittings",
    "icon": "pipe",
    "price": "",
    "unit": "",
    "desc": "Familia de productos COPLE REGULAR PE-AL-PE 1/2 X PE-AL-PE 1/2 DE LATON. Medidas disponibles: (NO)."
  },
  {
    "id": "p-0396",
    "name": "COPLE REPARACION DE P.V.C. ALC",
    "category": "reparacion",
    "icon": "wrench",
    "price": "",
    "unit": "",
    "desc": "Familia de productos COPLE REPARACION DE P.V.C. ALC. Medidas disponibles: ( 10\" ), ( 12\" ), ( 14\" ), ( 4\" ), ( 6\" ), ( 8\" )."
  },
  {
    "id": "p-0397",
    "name": "COPLE REPARACION DE P.V.C. EN SISTEMA METRICO",
    "category": "reparacion",
    "icon": "wrench",
    "price": "",
    "unit": "",
    "desc": "Familia de productos COPLE REPARACION DE P.V.C. EN SISTEMA METRICO. Medidas disponibles: ( 100 )."
  },
  {
    "id": "p-0398",
    "name": "COPLE REPARACION DE P.V.C. S/INGLES",
    "category": "reparacion",
    "icon": "wrench",
    "price": "",
    "unit": "",
    "desc": "Familia de productos COPLE REPARACION DE P.V.C. S/INGLES. Medidas disponibles: ( 2\" ), ( 21/2\" ), ( 3\" ), ( 4\" ), ( 6\" ), ( 8\" )."
  },
  {
    "id": "p-0399",
    "name": "COPLE REPARACION DE P.V.C. S/METRICO",
    "category": "reparacion",
    "icon": "wrench",
    "price": "",
    "unit": "",
    "desc": "Familia de productos COPLE REPARACION DE P.V.C. S/METRICO. Medidas disponibles: ( 10\" ), ( 12\" ), ( 14\" ), ( 16\" ), ( 20\" ), ( 24\" ), ( 6\" ), ( 8\" ), (18\")."
  },
  {
    "id": "p-0400",
    "name": "COPLE REPARACION EN BRONCE PE-AL-PE",
    "category": "reparacion",
    "icon": "wrench",
    "price": "",
    "unit": "",
    "desc": "Familia de productos COPLE REPARACION EN BRONCE PE-AL-PE. Medidas disponibles: (3/4)."
  },
  {
    "id": "p-0401",
    "name": "COPLE REPARACION EN LATON PE-AL-PE",
    "category": "reparacion",
    "icon": "wrench",
    "price": "",
    "unit": "",
    "desc": "Familia de productos COPLE REPARACION EN LATON PE-AL-PE. Medidas disponibles: ( 1/2\" ), (3/4)."
  },
  {
    "id": "p-0402",
    "name": "COPLE REPARACION MANG-MANG EN BCE. P/POL",
    "category": "reparacion",
    "icon": "wrench",
    "price": "",
    "unit": "",
    "desc": "Familia de productos COPLE REPARACION MANG-MANG EN BCE. P/POL. Medidas disponibles: 1/2."
  },
  {
    "id": "p-0403",
    "name": "COPLE REPARACION MANG-MANG EN BRONCE P/POL",
    "category": "reparacion",
    "icon": "wrench",
    "price": "",
    "unit": "",
    "desc": "Familia de productos COPLE REPARACION MANG-MANG EN BRONCE P/POL. Medidas disponibles: 3/4."
  },
  {
    "id": "p-0404",
    "name": "COPLE REPARACION P.V.C. ABOS. P/TUBO CORRUGADO",
    "category": "reparacion",
    "icon": "wrench",
    "price": "",
    "unit": "",
    "desc": "Familia de productos COPLE REPARACION P.V.C. ABOS. P/TUBO CORRUGADO. Medidas disponibles: (18\"), (4\"), (6\")."
  },
  {
    "id": "p-0405",
    "name": "COPLE REPARACION SISTEMA METRICO CON LGA 630MM",
    "category": "reparacion",
    "icon": "wrench",
    "price": "",
    "unit": "",
    "desc": "Familia de productos COPLE REPARACION SISTEMA METRICO CON LGA 630MM. Medidas disponibles: (24\")."
  },
  {
    "id": "p-0406",
    "name": "COPLE ROSCABLE P.V.C. C-80",
    "category": "fittings",
    "icon": "pipe",
    "price": "",
    "unit": "",
    "desc": "Familia de productos COPLE ROSCABLE P.V.C. C-80. Medidas disponibles: (1/2\"), (2\")."
  },
  {
    "id": "p-0407",
    "name": "COPLE UNIVERSAL DE RANGO AMPLIO",
    "category": "fittings",
    "icon": "pipe",
    "price": "",
    "unit": "",
    "desc": "Familia de productos COPLE UNIVERSAL DE RANGO AMPLIO. Medidas disponibles: 10\", 16\", 18\", 2, 20\"."
  },
  {
    "id": "p-0408",
    "name": "COPLE UNIVERSAL DE RANGO AMPLIO DE 12\"",
    "category": "fittings",
    "icon": "pipe",
    "price": "",
    "unit": "",
    "desc": "Familia de productos COPLE UNIVERSAL DE RANGO AMPLIO DE 12\". Medidas disponibles: (322 A 342 MM ), (324 A 365 MM )."
  },
  {
    "id": "p-0409",
    "name": "COPLE UNIVERSAL DE RANGO AMPLIO DE 2,1/2\"",
    "category": "fittings",
    "icon": "pipe",
    "price": "",
    "unit": "",
    "desc": "Familia de productos COPLE UNIVERSAL DE RANGO AMPLIO DE 2,1/2\". Medidas disponibles: (72 A 85 MM )."
  },
  {
    "id": "p-0410",
    "name": "COPLE UNIVERSAL DE RANGO AMPLIO DE 3\"",
    "category": "fittings",
    "icon": "pipe",
    "price": "",
    "unit": "",
    "desc": "Familia de productos COPLE UNIVERSAL DE RANGO AMPLIO DE 3\". Medidas disponibles: (88 A 103 MM )."
  },
  {
    "id": "p-0411",
    "name": "COPLE UNIVERSAL DE RANGO AMPLIO DE 4\"",
    "category": "fittings",
    "icon": "pipe",
    "price": "",
    "unit": "",
    "desc": "Familia de productos COPLE UNIVERSAL DE RANGO AMPLIO DE 4\". Medidas disponibles: (109 A 130 MM )."
  },
  {
    "id": "p-0412",
    "name": "COPLE UNIVERSAL DE RANGO AMPLIO DE 6\"",
    "category": "fittings",
    "icon": "pipe",
    "price": "",
    "unit": "",
    "desc": "Familia de productos COPLE UNIVERSAL DE RANGO AMPLIO DE 6\". Medidas disponibles: (159 A 189 MM )."
  },
  {
    "id": "p-0413",
    "name": "COPLE UNIVERSAL DE RANGO AMPLIO DE 8\"",
    "category": "fittings",
    "icon": "pipe",
    "price": "",
    "unit": "",
    "desc": "Familia de productos COPLE UNIVERSAL DE RANGO AMPLIO DE 8\". Medidas disponibles: (214 A 249 MM )."
  },
  {
    "id": "p-0414",
    "name": "CRUZ ABOCINADA S/MET-MET",
    "category": "fittings",
    "icon": "pipe",
    "price": "",
    "unit": "",
    "desc": "Familia de productos CRUZ ABOCINADA S/MET-MET. Medidas disponibles: (6\" X 100mm)."
  },
  {
    "id": "p-0415",
    "name": "CRUZ ABOCINADA S/METRICO",
    "category": "alcantarillado",
    "icon": "drain",
    "price": "",
    "unit": "",
    "desc": "Familia de productos CRUZ ABOCINADA S/METRICO. Medidas disponibles: (12\" X 12\"), (6\" X 6\")."
  },
  {
    "id": "p-0416",
    "name": "CRUZ CAMP. DE P.V.C. METRICA E INGLE",
    "category": "fittings",
    "icon": "pipe",
    "price": "",
    "unit": "",
    "desc": "Familia de productos CRUZ CAMP. DE P.V.C. METRICA E INGLE. Medidas disponibles: (100 X 2\")."
  },
  {
    "id": "p-0417",
    "name": "CRUZ CAMP. DE P.V.C. S/INGLES",
    "category": "fittings",
    "icon": "pipe",
    "price": "",
    "unit": "",
    "desc": "Familia de productos CRUZ CAMP. DE P.V.C. S/INGLES. Medidas disponibles: ( 2\" x2\" ), ( 21/2\" x 2\" ), ( 21/2\" x 21/2\" ), ( 3\" x 2\" ), ( 3\" x 21/2\" ), ( 3\" x 3\" ), ( 4\" x 2\" ), ( 4\" x 21/2\" ), ( 4\" x 3\" ), ( 4\" x 4\" ), ( 6\" x 21/2\" ), ( 6\" x 3\" ), ( 6\" x 4\" ), ( 6\" x 6\" ), ( 8\" x 4\" ), ( 8\" x 6\" ), ( 8\" x 8\" ), (10\" X 6\" ), (8 X 3)."
  },
  {
    "id": "p-0418",
    "name": "CRUZ CAMP. DE P.V.C. S/MET-ING",
    "category": "fittings",
    "icon": "pipe",
    "price": "",
    "unit": "",
    "desc": "Familia de productos CRUZ CAMP. DE P.V.C. S/MET-ING. Medidas disponibles: ( 10\" x 21/2\" )."
  },
  {
    "id": "p-0419",
    "name": "CRUZ CAMP. DE P.V.C. S/METRICO",
    "category": "alcantarillado",
    "icon": "drain",
    "price": "",
    "unit": "",
    "desc": "Familia de productos CRUZ CAMP. DE P.V.C. S/METRICO. Medidas disponibles: ( 10\" x 10\" ), ( 10\" x 4\" ), ( 10\" x 6\" ), ( 10\" x 8\" ), ( 12\" X 8\" ), ( 12\" x 10\" ), ( 12\" x 12\" ), ( 12\" x 4\" ), ( 12\" x 6\" ), ( 14\" x 10\" ), ( 14\" x 12\" ), ( 14\" x 6\" ), ( 14\" x 8\" ), ( 14\" x14\" ), ( 16\" x 10\" ), ( 16\" x 12\" ), ( 16\" x 14\" ), ( 16\" x 16\" ), ( 16\" x 8\" ), ( 6\" x 4\" ), ( 6\" x 6\" ), ( 8\" x 4\" ), ( 8\" x 6\" ), ( 8\" x 8\" )."
  },
  {
    "id": "p-0420",
    "name": "CRUZ CAMP. DE P.V.C. S/METRICO-INGLES",
    "category": "alcantarillado",
    "icon": "drain",
    "price": "",
    "unit": "",
    "desc": "Familia de productos CRUZ CAMP. DE P.V.C. S/METRICO-INGLES. Medidas disponibles: ( 250mm x 8\" )."
  },
  {
    "id": "p-0421",
    "name": "CRUZ CAMPANA DE P.V.C. S/METRICO",
    "category": "alcantarillado",
    "icon": "drain",
    "price": "",
    "unit": "",
    "desc": "Familia de productos CRUZ CAMPANA DE P.V.C. S/METRICO. Medidas disponibles: (6 X 3\")."
  },
  {
    "id": "p-0422",
    "name": "CRUZ DE P.V.C SANITARIO NORMA",
    "category": "tuberia",
    "icon": "pipe",
    "price": "",
    "unit": "",
    "desc": "Familia de productos CRUZ DE P.V.C SANITARIO NORMA. Medidas disponibles: (4\" X 4\"), (6\" X 6\")."
  },
  {
    "id": "p-0423",
    "name": "CRUZ DE P.V.C. DE 15\" X 14\" ABOCINADO PIP-MET",
    "category": "fittings",
    "icon": "pipe",
    "price": "",
    "unit": "",
    "desc": "Familia de productos CRUZ DE P.V.C. DE 15\" X 14\" ABOCINADO PIP-MET."
  },
  {
    "id": "p-0424",
    "name": "CRUZ DE P.V.C. DE 15\" X 15\" ABOCINADA PIP",
    "category": "fittings",
    "icon": "pipe",
    "price": "",
    "unit": "",
    "desc": "Familia de productos CRUZ DE P.V.C. DE 15\" X 15\" ABOCINADA PIP."
  },
  {
    "id": "p-0425",
    "name": "CRUZ DE P.V.C. DE 8a4 S/M ABOCINADO",
    "category": "fittings",
    "icon": "pipe",
    "price": "",
    "unit": "",
    "desc": "Familia de productos CRUZ DE P.V.C. DE 8a4 S/M ABOCINADO."
  },
  {
    "id": "p-0426",
    "name": "CRUZ DE P.V.C. METRICA-INGLES",
    "category": "fittings",
    "icon": "pipe",
    "price": "",
    "unit": "",
    "desc": "Familia de productos CRUZ DE P.V.C. METRICA-INGLES. Medidas disponibles: 6X3."
  },
  {
    "id": "p-0427",
    "name": "CRUZ DE P.V.C. P/CEM EN CED-40",
    "category": "fittings",
    "icon": "pipe",
    "price": "",
    "unit": "",
    "desc": "Familia de productos CRUZ DE P.V.C. P/CEM EN CED-40. Medidas disponibles: (6X6)."
  },
  {
    "id": "p-0428",
    "name": "CRUZ DE P.V.C. P/CEM EN CED.40",
    "category": "fittings",
    "icon": "pipe",
    "price": "",
    "unit": "",
    "desc": "Familia de productos CRUZ DE P.V.C. P/CEM EN CED.40. Medidas disponibles: ( 11/4\" X 11/4\" )."
  },
  {
    "id": "p-0429",
    "name": "CRUZ DE P.V.C. P/CEM. EN CED.40",
    "category": "fittings",
    "icon": "pipe",
    "price": "",
    "unit": "",
    "desc": "Familia de productos CRUZ DE P.V.C. P/CEM. EN CED.40. Medidas disponibles: ( 4\" X 4\" )."
  },
  {
    "id": "p-0430",
    "name": "CRUZ DE P.V.C. P/CEMENTAR EN CED-80",
    "category": "fittings",
    "icon": "pipe",
    "price": "",
    "unit": "",
    "desc": "Familia de productos CRUZ DE P.V.C. P/CEMENTAR EN CED-80. Medidas disponibles: (3X3)."
  },
  {
    "id": "p-0431",
    "name": "CRUZ DE P.V.C. P/CEMENTAR EN CED.40",
    "category": "fittings",
    "icon": "pipe",
    "price": "",
    "unit": "",
    "desc": "Familia de productos CRUZ DE P.V.C. P/CEMENTAR EN CED.40. Medidas disponibles: ( 1\" x 1\" ), ( 1/2\" x 1/2\" ), ( 2\" X 2\" ), ( 21/2\" X 21/2\" ), ( 3\" X 3\" ), ( 3/4\" x 3/4\" )."
  },
  {
    "id": "p-0432",
    "name": "CRUZ DE P.V.C. P/CEMENTAR EN CED.80",
    "category": "fittings",
    "icon": "pipe",
    "price": "",
    "unit": "",
    "desc": "Familia de productos CRUZ DE P.V.C. P/CEMENTAR EN CED.80. Medidas disponibles: ( 4\" x 4\" )."
  },
  {
    "id": "p-0433",
    "name": "CRUZ DE P.V.C. P7CEM. EN CED.40",
    "category": "fittings",
    "icon": "pipe",
    "price": "",
    "unit": "",
    "desc": "Familia de productos CRUZ DE P.V.C. P7CEM. EN CED.40. Medidas disponibles: ( 11/2\" X 11/2\" )."
  },
  {
    "id": "p-0434",
    "name": "CRUZ DE P.V.C. S/MET ABOC",
    "category": "fittings",
    "icon": "pipe",
    "price": "",
    "unit": "",
    "desc": "Familia de productos CRUZ DE P.V.C. S/MET ABOC. Medidas disponibles: (8\"X6\")."
  },
  {
    "id": "p-0435",
    "name": "CRUZ DE P.V.C. S/MET-ING ABOCINADA",
    "category": "fittings",
    "icon": "pipe",
    "price": "",
    "unit": "",
    "desc": "Familia de productos CRUZ DE P.V.C. S/MET-ING ABOCINADA. Medidas disponibles: (6X2)."
  },
  {
    "id": "p-0436",
    "name": "CRUZ DE PVC C-40",
    "category": "fittings",
    "icon": "pipe",
    "price": "",
    "unit": "",
    "desc": "Familia de productos CRUZ DE PVC C-40. Medidas disponibles: 4 X 2."
  },
  {
    "id": "p-0437",
    "name": "CRUZ EN FO.FO. BRIDADA",
    "category": "fittings",
    "icon": "bolt",
    "price": "",
    "unit": "",
    "desc": "Familia de productos CRUZ EN FO.FO. BRIDADA. Medidas disponibles: ( 10\" x 10\" ), ( 10\" x 21/2\" ), ( 10\" x 3\" ), ( 10\" x 4\" ), ( 10\" x 6\" ), ( 10\" x 8\" ), ( 12\" x 10\" ), ( 12\" x 12\" ), ( 12\" x 3\" ), ( 12\" x 4\" ), ( 12\" x 6\" ), ( 12\" x 8\" ), ( 14\" x 14\" ), ( 16\" x 16\" ), ( 16\" x 4\" ), ( 18\" x 8\" ), ( 2\" x 2\" ), ( 21/2\" x 2\" ), ( 21/2\" x 21/2\" ), ( 3\" x 2\" ), ( 3\" x 21/2\" ), ( 3\" x 3\" ), ( 4\" x 2\" ), ( 4\" x 21/2\" ), ( 4\" x 3\" ), ( 4\" x 4\" ), ( 6\" x 2\" ), ( 6\" x 21/2\" ), ( 6\" x 3\" ), ( 6\" x 4\" ), ( 6\" x 6\" ), ( 8\" x 2\" ), ( 8\" x 21/2\" ), ( 8\" x 3\" ), ( 8\" x 4\" ), ( 8\" x 6\" ), ( 8\" x 8\" )."
  },
  {
    "id": "p-0438",
    "name": "CUERPO DE ABRAZADERA HIERRO DUCTIL P/TOMA DOM",
    "category": "reparacion",
    "icon": "wrench",
    "price": "",
    "unit": "",
    "desc": "Familia de productos CUERPO DE ABRAZADERA HIERRO DUCTIL P/TOMA DOM. Medidas disponibles: (2\"), (3/4\")."
  },
  {
    "id": "p-0439",
    "name": "CUERPO DE ABRAZADERA HIERRO DUCTIL P/TOMA DOMC. ROSCA MUELLER",
    "category": "reparacion",
    "icon": "wrench",
    "price": "",
    "unit": "",
    "desc": "Familia de productos CUERPO DE ABRAZADERA HIERRO DUCTIL P/TOMA DOMC. ROSCA MUELLER. Medidas disponibles: (1/2\")."
  },
  {
    "id": "p-0440",
    "name": "CUERPO DE ABRAZADERA HIERRO DUCTIL P/TOMA DOMICILIARIA",
    "category": "reparacion",
    "icon": "wrench",
    "price": "",
    "unit": "",
    "desc": "Familia de productos CUERPO DE ABRAZADERA HIERRO DUCTIL P/TOMA DOMICILIARIA. Medidas disponibles: (1/2\")."
  },
  {
    "id": "p-0441",
    "name": "CURVA CONDUIT R-1",
    "category": "fittings",
    "icon": "pipe",
    "price": "",
    "unit": "",
    "desc": "Familia de productos CURVA CONDUIT R-1. Medidas disponibles: ( 90º x 1\" ), ( 90º x 21/2\" ), ( 90º x 3/4\" ), (90°X 2\"), (90°X1/2), (90°X11/4)."
  },
  {
    "id": "p-0442",
    "name": "DESCUENTO POR PRONTO PAGO",
    "category": "fittings",
    "icon": "pipe",
    "price": "",
    "unit": "",
    "desc": "Familia de productos DESCUENTO POR PRONTO PAGO."
  },
  {
    "id": "p-0443",
    "name": "EMPAQUE DE HULE ROJO",
    "category": "fittings",
    "icon": "bolt",
    "price": "",
    "unit": "",
    "desc": "Familia de productos EMPAQUE DE HULE ROJO. Medidas disponibles: ( 1/8\" )."
  },
  {
    "id": "p-0444",
    "name": "EMPAQUE DE PLOMO PARA BRIDA",
    "category": "fittings",
    "icon": "bolt",
    "price": "",
    "unit": "",
    "desc": "Familia de productos EMPAQUE DE PLOMO PARA BRIDA. Medidas disponibles: ( 10\" ), ( 12\" ), ( 14\" ), ( 16\" ), ( 2\" ), ( 20\" ), ( 21/2\" ), ( 3\" ), ( 4\" ), ( 6\" ), ( 8\" )."
  },
  {
    "id": "p-0445",
    "name": "EMPAQUE DE SALIDA PARA CODO DE ARRANQUE",
    "category": "fittings",
    "icon": "elbow",
    "price": "",
    "unit": "",
    "desc": "Familia de productos EMPAQUE DE SALIDA PARA CODO DE ARRANQUE. Medidas disponibles: (10\")."
  },
  {
    "id": "p-0446",
    "name": "EMPAQUE DE SUCCION PARA EL CODO DE ARRANQUE 10\"",
    "category": "fittings",
    "icon": "elbow",
    "price": "",
    "unit": "",
    "desc": "Familia de productos EMPAQUE DE SUCCION PARA EL CODO DE ARRANQUE 10\"."
  },
  {
    "id": "p-0447",
    "name": "EMPAQUE DE SUCCION PARA EL CODO DE ARRANQUE 12\"",
    "category": "fittings",
    "icon": "elbow",
    "price": "",
    "unit": "",
    "desc": "Familia de productos EMPAQUE DE SUCCION PARA EL CODO DE ARRANQUE 12\"."
  },
  {
    "id": "p-0448",
    "name": "EMPAQUE NEOPRENO 762MM",
    "category": "fittings",
    "icon": "bolt",
    "price": "",
    "unit": "",
    "desc": "Familia de productos EMPAQUE NEOPRENO 762MM. Medidas disponibles: (30\")."
  },
  {
    "id": "p-0449",
    "name": "EMPAQUE NEOPRENO DE 1/8\" P/BRIDA",
    "category": "fittings",
    "icon": "bolt",
    "price": "",
    "unit": "",
    "desc": "Familia de productos EMPAQUE NEOPRENO DE 1/8\" P/BRIDA. Medidas disponibles: ( 10\" ), ( 12\" ), ( 14\" ), ( 16\" ), ( 18\" ), ( 2\" ), ( 20\" ), ( 21/2\" ), ( 24\" ), ( 3\" ), ( 4\" ), ( 6\" ), ( 8\" )."
  },
  {
    "id": "p-0450",
    "name": "EMPAQUE PARA ABRAZADERA",
    "category": "reparacion",
    "icon": "wrench",
    "price": "",
    "unit": "",
    "desc": "Familia de productos EMPAQUE PARA ABRAZADERA."
  },
  {
    "id": "p-0451",
    "name": "EMPAQUE TIPO DRESER EN",
    "category": "fittings",
    "icon": "bolt",
    "price": "",
    "unit": "",
    "desc": "Familia de productos EMPAQUE TIPO DRESER EN. Medidas disponibles: (6\")."
  },
  {
    "id": "p-0452",
    "name": "EQUIPO O SISTEMA ENTUBADO PARA RIEGO",
    "category": "riego",
    "icon": "sprinkler",
    "price": "",
    "unit": "",
    "desc": "Familia de productos EQUIPO O SISTEMA ENTUBADO PARA RIEGO."
  },
  {
    "id": "p-0453",
    "name": "ESCALON DE POLIETILENO PARA POZO DE VISITA",
    "category": "alcantarillado",
    "icon": "drain",
    "price": "",
    "unit": "",
    "desc": "Familia de productos ESCALON DE POLIETILENO PARA POZO DE VISITA."
  },
  {
    "id": "p-0454",
    "name": "ESCALON EN FOFO PARA POZO DE VISITA LIGERO",
    "category": "alcantarillado",
    "icon": "drain",
    "price": "",
    "unit": "",
    "desc": "Familia de productos ESCALON EN FOFO PARA POZO DE VISITA LIGERO."
  },
  {
    "id": "p-0455",
    "name": "ESPARRAGO VARILLA AC STD. 7/8X39\"",
    "category": "fittings",
    "icon": "pipe",
    "price": "",
    "unit": "",
    "desc": "Familia de productos ESPARRAGO VARILLA AC STD. 7/8X39\"."
  },
  {
    "id": "p-0456",
    "name": "EXTREMIDADES DE FIERRO FUNDIDO",
    "category": "fittings",
    "icon": "pipe",
    "price": "",
    "unit": "",
    "desc": "Familia de productos EXTREMIDADES DE FIERRO FUNDIDO. Medidas disponibles: (4X12\")."
  },
  {
    "id": "p-0457",
    "name": "EXTREMO ABOCINADO DE P.V.C. CED 40",
    "category": "fittings",
    "icon": "pipe",
    "price": "",
    "unit": "",
    "desc": "Familia de productos EXTREMO ABOCINADO DE P.V.C. CED 40. Medidas disponibles: (4\")."
  },
  {
    "id": "p-0458",
    "name": "EXTREMO ABOSINADO DE P.V.C. EN CED.80",
    "category": "fittings",
    "icon": "pipe",
    "price": "",
    "unit": "",
    "desc": "Familia de productos EXTREMO ABOSINADO DE P.V.C. EN CED.80. Medidas disponibles: ( 3\" ), ( 4\" )."
  },
  {
    "id": "p-0459",
    "name": "EXTREMO ABOSINADO DE P.V.C. EN CED.80 LARGO DE 65CM",
    "category": "fittings",
    "icon": "pipe",
    "price": "",
    "unit": "",
    "desc": "Familia de productos EXTREMO ABOSINADO DE P.V.C. EN CED.80 LARGO DE 65CM. Medidas disponibles: ( 6\" )."
  },
  {
    "id": "p-0460",
    "name": "EXTREMO CAMP. DE P.V.C. S/METRICO",
    "category": "alcantarillado",
    "icon": "drain",
    "price": "",
    "unit": "",
    "desc": "Familia de productos EXTREMO CAMP. DE P.V.C. S/METRICO. Medidas disponibles: ( 12\" ), ( 14\" ), ( 16\" ), ( 18\" ), ( 20\" ), ( 24\" ), ( 6\" ), ( 8\" ), (10\" ), (30\")."
  },
  {
    "id": "p-0461",
    "name": "EXTREMO CAMPANA DE P.V.C. EN CED.80",
    "category": "fittings",
    "icon": "pipe",
    "price": "",
    "unit": "",
    "desc": "Familia de productos EXTREMO CAMPANA DE P.V.C. EN CED.80. Medidas disponibles: ( 8\" )."
  },
  {
    "id": "p-0462",
    "name": "EXTREMO DE P.V.C. ABOCINADO PARA / AC",
    "category": "fittings",
    "icon": "pipe",
    "price": "",
    "unit": "",
    "desc": "Familia de productos EXTREMO DE P.V.C. ABOCINADO PARA / AC. Medidas disponibles: (8\")."
  },
  {
    "id": "p-0463",
    "name": "EXTREMO DE P.V.C. ABOCINADO PARA PIP",
    "category": "fittings",
    "icon": "pipe",
    "price": "",
    "unit": "",
    "desc": "Familia de productos EXTREMO DE P.V.C. ABOCINADO PARA PIP. Medidas disponibles: (8)."
  },
  {
    "id": "p-0464",
    "name": "EXTREMO DE P.V.C. ABOCINADO S/METRICO",
    "category": "alcantarillado",
    "icon": "drain",
    "price": "",
    "unit": "",
    "desc": "Familia de productos EXTREMO DE P.V.C. ABOCINADO S/METRICO. Medidas disponibles: ( 12\" ), ( 16\" ), ( 24\" ), ( 8\" ), (14\"), (18\")."
  },
  {
    "id": "p-0465",
    "name": "EXTREMO DE P.V.C. ABOCINADO S/PIP",
    "category": "fittings",
    "icon": "pipe",
    "price": "",
    "unit": "",
    "desc": "Familia de productos EXTREMO DE P.V.C. ABOCINADO S/PIP. Medidas disponibles: ( 12\" )."
  },
  {
    "id": "p-0466",
    "name": "EXTREMO DE P.V.C. ABOSINADO S/AMERICANO",
    "category": "fittings",
    "icon": "pipe",
    "price": "",
    "unit": "",
    "desc": "Familia de productos EXTREMO DE P.V.C. ABOSINADO S/AMERICANO. Medidas disponibles: ( 10\" ), ( 15\" ), ( 6\" )."
  },
  {
    "id": "p-0467",
    "name": "EXTREMO DE P.V.C. ABOSINADO S/INGLES",
    "category": "fittings",
    "icon": "pipe",
    "price": "",
    "unit": "",
    "desc": "Familia de productos EXTREMO DE P.V.C. ABOSINADO S/INGLES. Medidas disponibles: ( 6\" )."
  },
  {
    "id": "p-0468",
    "name": "EXTREMO DE P.V.C. ABOSINADO S/METRICO",
    "category": "alcantarillado",
    "icon": "drain",
    "price": "",
    "unit": "",
    "desc": "Familia de productos EXTREMO DE P.V.C. ABOSINADO S/METRICO. Medidas disponibles: ( 10\" ), ( 6\" )."
  },
  {
    "id": "p-0469",
    "name": "EXTREMO DE P.V.C. ABOSINADO SISTEMA INGLES PARA CEMENTAR",
    "category": "fittings",
    "icon": "pipe",
    "price": "",
    "unit": "",
    "desc": "Familia de productos EXTREMO DE P.V.C. ABOSINADO SISTEMA INGLES PARA CEMENTAR. Medidas disponibles: ( 10\" )."
  },
  {
    "id": "p-0470",
    "name": "EXTREMO DE P.V.C. ABOSINADO SISTEMA METRICO PARA CEMENTAR",
    "category": "alcantarillado",
    "icon": "drain",
    "price": "",
    "unit": "",
    "desc": "Familia de productos EXTREMO DE P.V.C. ABOSINADO SISTEMA METRICO PARA CEMENTAR. Medidas disponibles: ( 8\" )."
  },
  {
    "id": "p-0471",
    "name": "EXTREMO DE P.V.C. CAMP. S/INGLES",
    "category": "fittings",
    "icon": "pipe",
    "price": "",
    "unit": "",
    "desc": "Familia de productos EXTREMO DE P.V.C. CAMP. S/INGLES. Medidas disponibles: ( 2\" ), ( 21/2\" ), ( 3\" ), ( 4\" ), ( 6\" ), ( 8\" ), (10\")."
  },
  {
    "id": "p-0472",
    "name": "EXTREMO DE P.V.C. CAMP. S/METRICO",
    "category": "alcantarillado",
    "icon": "drain",
    "price": "",
    "unit": "",
    "desc": "Familia de productos EXTREMO DE P.V.C. CAMP. S/METRICO. Medidas disponibles: (100)."
  },
  {
    "id": "p-0473",
    "name": "EXTREMO DE P.V.C. CAMPANA BRIDA EN CED-80",
    "category": "fittings",
    "icon": "bolt",
    "price": "",
    "unit": "",
    "desc": "Familia de productos EXTREMO DE P.V.C. CAMPANA BRIDA EN CED-80. Medidas disponibles: ( 2\" )."
  },
  {
    "id": "p-0474",
    "name": "EXTREMO DE P.V.C. ESP. S/INGLES",
    "category": "fittings",
    "icon": "pipe",
    "price": "",
    "unit": "",
    "desc": "Familia de productos EXTREMO DE P.V.C. ESP. S/INGLES. Medidas disponibles: ( 2\" ), ( 21/2\" ), ( 3\" ), ( 4\" ), ( 6\" ), ( 8\" )."
  },
  {
    "id": "p-0475",
    "name": "EXTREMO DE P.V.C. ESPIGA S/INGLES",
    "category": "fittings",
    "icon": "pipe",
    "price": "",
    "unit": "",
    "desc": "Familia de productos EXTREMO DE P.V.C. ESPIGA S/INGLES. Medidas disponibles: (10\")."
  },
  {
    "id": "p-0476",
    "name": "EXTREMO DE P.V.C. ESPIGA S/METRICO",
    "category": "alcantarillado",
    "icon": "drain",
    "price": "",
    "unit": "",
    "desc": "Familia de productos EXTREMO DE P.V.C. ESPIGA S/METRICO. Medidas disponibles: (100)."
  },
  {
    "id": "p-0477",
    "name": "EXTREMO DE P.V.C. LISO PARA P.I.P",
    "category": "fittings",
    "icon": "pipe",
    "price": "",
    "unit": "",
    "desc": "Familia de productos EXTREMO DE P.V.C. LISO PARA P.I.P. Medidas disponibles: ( 6\" ), ( 8\" )."
  },
  {
    "id": "p-0478",
    "name": "EXTREMO DE P.V.C. SISTEMA METRICO ABOCINADO 100MM",
    "category": "alcantarillado",
    "icon": "drain",
    "price": "",
    "unit": "",
    "desc": "Familia de productos EXTREMO DE P.V.C. SISTEMA METRICO ABOCINADO 100MM."
  },
  {
    "id": "p-0479",
    "name": "EXTREMO EN ACERO AL CARBON",
    "category": "fittings",
    "icon": "pipe",
    "price": "",
    "unit": "",
    "desc": "Familia de productos EXTREMO EN ACERO AL CARBON. Medidas disponibles: ( 14\" ), ( 20\" )."
  },
  {
    "id": "p-0480",
    "name": "EXTREMO EN FO.FO. BRIDADO",
    "category": "fittings",
    "icon": "bolt",
    "price": "",
    "unit": "",
    "desc": "Familia de productos EXTREMO EN FO.FO. BRIDADO. Medidas disponibles: ( 10\" ), ( 12\" ), ( 14\" ), ( 16\" ), ( 18\" ), ( 2\" ), ( 20\" ), ( 21/2\" ), ( 3\" ), ( 4\" ), ( 6\" ), ( 8\" )."
  },
  {
    "id": "p-0481",
    "name": "EXTREMO ESP. DE P.V.C. EN CED.80",
    "category": "fittings",
    "icon": "pipe",
    "price": "",
    "unit": "",
    "desc": "Familia de productos EXTREMO ESP. DE P.V.C. EN CED.80. Medidas disponibles: ( 4\" )."
  },
  {
    "id": "p-0482",
    "name": "EXTREMO ESP. DE P.V.C. S/METRICO",
    "category": "alcantarillado",
    "icon": "drain",
    "price": "",
    "unit": "",
    "desc": "Familia de productos EXTREMO ESP. DE P.V.C. S/METRICO. Medidas disponibles: ( 10\" ), ( 12\" ), ( 14\" ), ( 16\" ), ( 18\" ), ( 20\" ), ( 24\" ), ( 6\" ), ( 8\" )."
  },
  {
    "id": "p-0483",
    "name": "EXTREMO FO.FO. BRIDADA 610MM",
    "category": "fittings",
    "icon": "bolt",
    "price": "",
    "unit": "",
    "desc": "Familia de productos EXTREMO FO.FO. BRIDADA 610MM. Medidas disponibles: (24\")."
  },
  {
    "id": "p-0484",
    "name": "FILTRO CANASTA BRIDADA FO.FO. 100MM",
    "category": "valvulas",
    "icon": "bolt",
    "price": "",
    "unit": "",
    "desc": "Familia de productos FILTRO CANASTA BRIDADA FO.FO. 100MM. Medidas disponibles: (4\")."
  },
  {
    "id": "p-0485",
    "name": "FILTRO DE AGUA PARA MEDIDOR BRIDADO",
    "category": "valvulas",
    "icon": "bolt",
    "price": "",
    "unit": "",
    "desc": "Familia de productos FILTRO DE AGUA PARA MEDIDOR BRIDADO. Medidas disponibles: ( 2\" )."
  },
  {
    "id": "p-0486",
    "name": "FILTRO DE MALLAS 3\" 190 MICRAS MANUAL-LAMA",
    "category": "valvulas",
    "icon": "valve",
    "price": "",
    "unit": "",
    "desc": "Familia de productos FILTRO DE MALLAS 3\" 190 MICRAS MANUAL-LAMA."
  },
  {
    "id": "p-0487",
    "name": "FILTRO DE MALLAS DE 2\" 190 MICRAS MANUAL-LAMA",
    "category": "valvulas",
    "icon": "valve",
    "price": "",
    "unit": "",
    "desc": "Familia de productos FILTRO DE MALLAS DE 2\" 190 MICRAS MANUAL-LAMA."
  },
  {
    "id": "p-0488",
    "name": "FILTRO TIPO ROSCADO DE 1\" PVC",
    "category": "valvulas",
    "icon": "valve",
    "price": "",
    "unit": "",
    "desc": "Familia de productos FILTRO TIPO ROSCADO DE 1\" PVC. Medidas disponibles: (Y)."
  },
  {
    "id": "p-0489",
    "name": "FILTRO TIPO ROSCADO DE 2\"",
    "category": "valvulas",
    "icon": "valve",
    "price": "",
    "unit": "",
    "desc": "Familia de productos FILTRO TIPO ROSCADO DE 2\". Medidas disponibles: (Y)."
  },
  {
    "id": "p-0490",
    "name": "FILTRO TIPO STRAINER TRANSPAENTE DE PVC/EPDM 11/2\"",
    "category": "valvulas",
    "icon": "valve",
    "price": "",
    "unit": "",
    "desc": "Familia de productos FILTRO TIPO STRAINER TRANSPAENTE DE PVC/EPDM 11/2\". Medidas disponibles: (Y)."
  },
  {
    "id": "p-0491",
    "name": "FILTRO TIPO STRAINER TRANSPAENTE DE PVC/EPDM 2\"",
    "category": "valvulas",
    "icon": "valve",
    "price": "",
    "unit": "",
    "desc": "Familia de productos FILTRO TIPO STRAINER TRANSPAENTE DE PVC/EPDM 2\". Medidas disponibles: (Y)."
  },
  {
    "id": "p-0492",
    "name": "FILTRO TIPO Y BRIDADO",
    "category": "valvulas",
    "icon": "bolt",
    "price": "",
    "unit": "",
    "desc": "Familia de productos FILTRO TIPO Y BRIDADO. Medidas disponibles: (2\"), (3\"), (4\"), (6\"), (8\")."
  },
  {
    "id": "p-0493",
    "name": "FILTRO YEE DE P.V.C. TRANSPARENTE DOBLE UNION",
    "category": "valvulas",
    "icon": "valve",
    "price": "",
    "unit": "",
    "desc": "Familia de productos FILTRO YEE DE P.V.C. TRANSPARENTE DOBLE UNION. Medidas disponibles: ( 1\" )."
  },
  {
    "id": "p-0494",
    "name": "FILTRO YEE DE P.V.C. TRANSPARENTE ROSCADO",
    "category": "valvulas",
    "icon": "valve",
    "price": "",
    "unit": "",
    "desc": "Familia de productos FILTRO YEE DE P.V.C. TRANSPARENTE ROSCADO. Medidas disponibles: (1/2\")."
  },
  {
    "id": "p-0495",
    "name": "FLETE DE MERCANCIA VARIA DE TORREON A DESTINO DE CLIENTE",
    "category": "fittings",
    "icon": "pipe",
    "price": "",
    "unit": "",
    "desc": "Familia de productos FLETE DE MERCANCIA VARIA DE TORREON A DESTINO DE CLIENTE."
  },
  {
    "id": "p-0496",
    "name": "FLOTADOR EN BCE DE VARILLA",
    "category": "fittings",
    "icon": "pipe",
    "price": "",
    "unit": "",
    "desc": "Familia de productos FLOTADOR EN BCE DE VARILLA. Medidas disponibles: 3/8."
  },
  {
    "id": "p-0497",
    "name": "GOMA PARA DESCARGA",
    "category": "fittings",
    "icon": "pipe",
    "price": "",
    "unit": "",
    "desc": "Familia de productos GOMA PARA DESCARGA. Medidas disponibles: (4\"), 6\"."
  },
  {
    "id": "p-0498",
    "name": "GOMA PARA JUNTA GIBAULT",
    "category": "reparacion",
    "icon": "wrench",
    "price": "",
    "unit": "",
    "desc": "Familia de productos GOMA PARA JUNTA GIBAULT. Medidas disponibles: ( 10\" ), ( 11\" ), ( 12\" ), ( 14\" ), ( 16\" ), ( 18\" ), ( 2\" ), ( 20\" ), ( 21/2\" ), ( 24\" ), ( 3\" ), ( 4\" ), ( 6\" ), ( 7\" ), ( 8\" ), ( 9\" ), (30\")."
  },
  {
    "id": "p-0499",
    "name": "GOMA PARA JUNTA GIBAULT GRUESA",
    "category": "reparacion",
    "icon": "wrench",
    "price": "",
    "unit": "",
    "desc": "Familia de productos GOMA PARA JUNTA GIBAULT GRUESA. Medidas disponibles: ( 10\" ), ( 12\" ), ( 14\" ), ( 3\" ), ( 6\" ), ( 8\" ), (16\"), (4\")."
  },
  {
    "id": "p-0500",
    "name": "JUNTA DRESER CORTA EN ACERO AL CARBON",
    "category": "reparacion",
    "icon": "wrench",
    "price": "",
    "unit": "",
    "desc": "Familia de productos JUNTA DRESER CORTA EN ACERO AL CARBON. Medidas disponibles: (3\")."
  },
  {
    "id": "p-0501",
    "name": "JUNTA DRESER CORTA P/TUBO DE ACERO EN ACERO AL CARBON",
    "category": "reparacion",
    "icon": "wrench",
    "price": "",
    "unit": "",
    "desc": "Familia de productos JUNTA DRESER CORTA P/TUBO DE ACERO EN ACERO AL CARBON. Medidas disponibles: (2\")."
  },
  {
    "id": "p-0502",
    "name": "JUNTA DRESSER CORTA 114MM EN ACERO AL CARBON",
    "category": "reparacion",
    "icon": "wrench",
    "price": "",
    "unit": "",
    "desc": "Familia de productos JUNTA DRESSER CORTA 114MM EN ACERO AL CARBON. Medidas disponibles: (4\")."
  },
  {
    "id": "p-0503",
    "name": "JUNTA DRESSER CORTA 168 EN ACERO AL CARBON",
    "category": "reparacion",
    "icon": "wrench",
    "price": "",
    "unit": "",
    "desc": "Familia de productos JUNTA DRESSER CORTA 168 EN ACERO AL CARBON. Medidas disponibles: (6\")."
  },
  {
    "id": "p-0504",
    "name": "JUNTA DRESSER CORTA 219mm EN ACERO AL CARBON",
    "category": "reparacion",
    "icon": "wrench",
    "price": "",
    "unit": "",
    "desc": "Familia de productos JUNTA DRESSER CORTA 219mm EN ACERO AL CARBON. Medidas disponibles: ( 8\" )."
  },
  {
    "id": "p-0505",
    "name": "JUNTA DRESSER CORTA 270MM EN ACERO AL CARBON",
    "category": "reparacion",
    "icon": "wrench",
    "price": "",
    "unit": "",
    "desc": "Familia de productos JUNTA DRESSER CORTA 270MM EN ACERO AL CARBON. Medidas disponibles: (10\")."
  },
  {
    "id": "p-0506",
    "name": "JUNTA DRESSER CORTA 330MM EN ACERO AL CARBON",
    "category": "reparacion",
    "icon": "wrench",
    "price": "",
    "unit": "",
    "desc": "Familia de productos JUNTA DRESSER CORTA 330MM EN ACERO AL CARBON. Medidas disponibles: (12\")."
  },
  {
    "id": "p-0507",
    "name": "JUNTA DRESSER CORTA 405MM EN ACERO AL CARBON",
    "category": "reparacion",
    "icon": "wrench",
    "price": "",
    "unit": "",
    "desc": "Familia de productos JUNTA DRESSER CORTA 405MM EN ACERO AL CARBON. Medidas disponibles: (16\")."
  },
  {
    "id": "p-0508",
    "name": "JUNTA DRESSER CORTA 410mm EN ACERO AL CARBON",
    "category": "reparacion",
    "icon": "wrench",
    "price": "",
    "unit": "",
    "desc": "Familia de productos JUNTA DRESSER CORTA 410mm EN ACERO AL CARBON. Medidas disponibles: ( 16\" )."
  },
  {
    "id": "p-0509",
    "name": "JUNTA DRESSER CORTA 460mm EN ACERO AL CARBON",
    "category": "reparacion",
    "icon": "wrench",
    "price": "",
    "unit": "",
    "desc": "Familia de productos JUNTA DRESSER CORTA 460mm EN ACERO AL CARBON. Medidas disponibles: (18\")."
  },
  {
    "id": "p-0510",
    "name": "JUNTA DRESSER CORTA 500MM EN ACERO AL CARBON",
    "category": "reparacion",
    "icon": "wrench",
    "price": "",
    "unit": "",
    "desc": "Familia de productos JUNTA DRESSER CORTA 500MM EN ACERO AL CARBON. Medidas disponibles: (20\")."
  },
  {
    "id": "p-0511",
    "name": "JUNTA DRESSER CORTA 635 EN ACERO",
    "category": "reparacion",
    "icon": "wrench",
    "price": "",
    "unit": "",
    "desc": "Familia de productos JUNTA DRESSER CORTA 635 EN ACERO. Medidas disponibles: (24\")."
  },
  {
    "id": "p-0512",
    "name": "JUNTA DRESSER CORTA 762MM EN ACERO AL CARBON",
    "category": "reparacion",
    "icon": "wrench",
    "price": "",
    "unit": "",
    "desc": "Familia de productos JUNTA DRESSER CORTA 762MM EN ACERO AL CARBON. Medidas disponibles: (30\")."
  },
  {
    "id": "p-0513",
    "name": "JUNTA DRESSER CORTA DE 360MM EN ACERO AL CARBON",
    "category": "reparacion",
    "icon": "wrench",
    "price": "",
    "unit": "",
    "desc": "Familia de productos JUNTA DRESSER CORTA DE 360MM EN ACERO AL CARBON. Medidas disponibles: (14\")."
  },
  {
    "id": "p-0514",
    "name": "JUNTA DRESSER CORTA EN ACERO AL CARBON",
    "category": "reparacion",
    "icon": "wrench",
    "price": "",
    "unit": "",
    "desc": "Familia de productos JUNTA DRESSER CORTA EN ACERO AL CARBON. Medidas disponibles: (36\")."
  },
  {
    "id": "p-0515",
    "name": "JUNTA EXPANSION 1 ARCO NEOPR.150PSI",
    "category": "reparacion",
    "icon": "wrench",
    "price": "",
    "unit": "",
    "desc": "Familia de productos JUNTA EXPANSION 1 ARCO NEOPR.150PSI. Medidas disponibles: (6\" X 6\")."
  },
  {
    "id": "p-0516",
    "name": "JUNTA GIAULT COMPLETA",
    "category": "reparacion",
    "icon": "wrench",
    "price": "",
    "unit": "",
    "desc": "Familia de productos JUNTA GIAULT COMPLETA. Medidas disponibles: (550mm)."
  },
  {
    "id": "p-0517",
    "name": "JUNTA GIBAULT COMPLETA",
    "category": "reparacion",
    "icon": "wrench",
    "price": "",
    "unit": "",
    "desc": "Familia de productos JUNTA GIBAULT COMPLETA. Medidas disponibles: ( 100mm ), ( 105mm ), ( 110mm ), ( 115mm ), ( 120mm ), ( 125mm ), ( 130mm ), ( 135 mm ), ( 150mm ), ( 155mm ), ( 160 mm ), ( 165mm ), ( 170mm ), ( 175mm ), ( 180mm ), ( 185mm ), ( 190mm ), ( 200mm ), ( 205mm ), ( 210mm ), ( 215mm ), ( 220mm ), ( 225mm ), ( 230mm ), ( 235mm ), ( 240mm ), ( 245mm ), ( 250mm ), ( 255mm ), ( 260mm ), ( 265mm ), ( 270mm ), ( 275mm ), ( 280mm ), ( 285mm ), ( 290mm ), ( 295mm ), ( 300mm ), ( 310mm ), ( 315mm ), ( 320mm ), ( 330mm ), ( 340mm ), ( 345mm ), ( 350mm ), ( 355mm ), ( 360mm ), ( 370mm ), ( 375mm ), ( 380mm ), ( 390mm ), ( 395mm ), ( 400mm ), ( 405mm ), ( 410mm ), ( 460mm ), ( 470mm ), ( 505mm ), ( 510mm ), ( 515mm ), ( 520mm ), ( 560mm ), ( 565mm ), ( 570mm ), ( 575mm ), ( 585mm ), ( 635mm ), ( 65mm ), ( 685mm ), ( 70mm ), ( 75mm ), ( 762mm ), ( 80mm ), ( 810 mm ), ( 815 mm ), ( 85mm ), ( 90mm ), ( 914mm ), ( 95mm ), (335mm), (420mm), (455mm), (465mm), (545mm), (555mm), (60mm), (610mm), (620mm), (640mm)."
  },
  {
    "id": "p-0518",
    "name": "JUNTA GIBAULT COMPLETA EN",
    "category": "reparacion",
    "icon": "wrench",
    "price": "",
    "unit": "",
    "desc": "Familia de productos JUNTA GIBAULT COMPLETA EN. Medidas disponibles: (445mm), (665mm), (675mm)."
  },
  {
    "id": "p-0519",
    "name": "JUNTA JIBAULT DE FO. FO. EN 805MM",
    "category": "reparacion",
    "icon": "wrench",
    "price": "",
    "unit": "",
    "desc": "Familia de productos JUNTA JIBAULT DE FO. FO. EN 805MM. Medidas disponibles: (38 PULGADAS)."
  },
  {
    "id": "p-0520",
    "name": "KGS DE EXTREMIDAD DE FIERRO FUNDIDO",
    "category": "fittings",
    "icon": "pipe",
    "price": "",
    "unit": "",
    "desc": "Familia de productos KGS DE EXTREMIDAD DE FIERRO FUNDIDO. Medidas disponibles: (4\" A 36\")."
  },
  {
    "id": "p-0521",
    "name": "KIT DE ACCESORIOS DE PASTICO PARA TINACO",
    "category": "fittings",
    "icon": "pipe",
    "price": "",
    "unit": "",
    "desc": "Familia de productos KIT DE ACCESORIOS DE PASTICO PARA TINACO."
  },
  {
    "id": "p-0522",
    "name": "KIT DE CONEXIONES EN BRONCE PARA MEDIDOR DOMICILIAR STD",
    "category": "fittings",
    "icon": "pipe",
    "price": "",
    "unit": "",
    "desc": "Familia de productos KIT DE CONEXIONES EN BRONCE PARA MEDIDOR DOMICILIAR STD. Medidas disponibles: ( 1/2\" )."
  },
  {
    "id": "p-0523",
    "name": "LIMPIADOR P-70 DE 1/2 LTO. PARA C.P.V.C",
    "category": "fittings",
    "icon": "pipe",
    "price": "",
    "unit": "",
    "desc": "Familia de productos LIMPIADOR P-70 DE 1/2 LTO. PARA C.P.V.C."
  },
  {
    "id": "p-0524",
    "name": "LIMPIADOR PARA P.V.C. C-65",
    "category": "fittings",
    "icon": "pipe",
    "price": "",
    "unit": "",
    "desc": "Familia de productos LIMPIADOR PARA P.V.C. C-65. Medidas disponibles: ( 1 LTO. ), ( 1/2 LTO ), ( 1/8\" )."
  },
  {
    "id": "p-0525",
    "name": "LIMPIADOR PARA P.V.C. DE GALON C-65",
    "category": "fittings",
    "icon": "pipe",
    "price": "",
    "unit": "",
    "desc": "Familia de productos LIMPIADOR PARA P.V.C. DE GALON C-65. Medidas disponibles: ( 4 LTS )."
  },
  {
    "id": "p-0526",
    "name": "LIMPIADOR PRIMER DE 1 LTO",
    "category": "fittings",
    "icon": "pipe",
    "price": "",
    "unit": "",
    "desc": "Familia de productos LIMPIADOR PRIMER DE 1 LTO. Medidas disponibles: ( TRANSPARENTE )."
  },
  {
    "id": "p-0527",
    "name": "LIWEY DE P.V.C. S-25 ALCANTARILLADO",
    "category": "alcantarillado",
    "icon": "drain",
    "price": "",
    "unit": "",
    "desc": "Familia de productos LIWEY DE P.V.C. S-25 ALCANTARILLADO. Medidas disponibles: ( 8\" x 6\" )."
  },
  {
    "id": "p-0528",
    "name": "LLAVE BANQUETA EN BCE ENT. ROSCA HEM NPT, PARA SAL TUBO DE COBRE",
    "category": "tuberia",
    "icon": "pipe",
    "price": "",
    "unit": "",
    "desc": "Familia de productos LLAVE BANQUETA EN BCE ENT. ROSCA HEM NPT, PARA SAL TUBO DE COBRE. Medidas disponibles: ( 3/4\")."
  },
  {
    "id": "p-0529",
    "name": "LLAVE BANQUETA EN BCE. 2 ROSCAS",
    "category": "fittings",
    "icon": "pipe",
    "price": "",
    "unit": "",
    "desc": "Familia de productos LLAVE BANQUETA EN BCE. 2 ROSCAS. Medidas disponibles: ( 1/2\" ), ( 3/4\" )."
  },
  {
    "id": "p-0530",
    "name": "LLAVE BANQUETA EN BCE. P/POLIDUCTO",
    "category": "fittings",
    "icon": "pipe",
    "price": "",
    "unit": "",
    "desc": "Familia de productos LLAVE BANQUETA EN BCE. P/POLIDUCTO. Medidas disponibles: ( 1/2\" ), ( 3/4\" )."
  },
  {
    "id": "p-0531",
    "name": "LLAVE BANQUETA EN BRONCE P-AL-P",
    "category": "fittings",
    "icon": "pipe",
    "price": "",
    "unit": "",
    "desc": "Familia de productos LLAVE BANQUETA EN BRONCE P-AL-P. Medidas disponibles: ( 1/2\" ), ( 3/4\" )."
  },
  {
    "id": "p-0532",
    "name": "LLAVE BANQUETA EN BRONCE P-AL-P CON SUJETADOR",
    "category": "fittings",
    "icon": "pipe",
    "price": "",
    "unit": "",
    "desc": "Familia de productos LLAVE BANQUETA EN BRONCE P-AL-P CON SUJETADOR. Medidas disponibles: ( 1/2\" )."
  },
  {
    "id": "p-0533",
    "name": "LLAVE BOLA CON CAPUCHON EN BCE. P-AL-P",
    "category": "fittings",
    "icon": "pipe",
    "price": "",
    "unit": "",
    "desc": "Familia de productos LLAVE BOLA CON CAPUCHON EN BCE. P-AL-P. Medidas disponibles: ( 1/2\" )."
  },
  {
    "id": "p-0534",
    "name": "LLAVE DE INSERCION EN BCE. P/POLIDUCTO",
    "category": "fittings",
    "icon": "pipe",
    "price": "",
    "unit": "",
    "desc": "Familia de productos LLAVE DE INSERCION EN BCE. P/POLIDUCTO. Medidas disponibles: ( 1/2\" ), ( 3/4\" )."
  },
  {
    "id": "p-0535",
    "name": "LLAVE DE INSERCION EN BRONCE P-AL-P",
    "category": "fittings",
    "icon": "pipe",
    "price": "",
    "unit": "",
    "desc": "Familia de productos LLAVE DE INSERCION EN BRONCE P-AL-P. Medidas disponibles: ( 1/2\" ), ( 3/4\" )."
  },
  {
    "id": "p-0536",
    "name": "LLAVE DE SEGURIDAD P/VALV. LIMITADORA",
    "category": "fittings",
    "icon": "pipe",
    "price": "",
    "unit": "",
    "desc": "Familia de productos LLAVE DE SEGURIDAD P/VALV. LIMITADORA."
  },
  {
    "id": "p-0537",
    "name": "LLAVE INSERCION CONO P/TUBO DE COBRE",
    "category": "tuberia",
    "icon": "pipe",
    "price": "",
    "unit": "",
    "desc": "Familia de productos LLAVE INSERCION CONO P/TUBO DE COBRE. Medidas disponibles: 3/4."
  },
  {
    "id": "p-0538",
    "name": "LLAVE LIMITADORA ROSC. DE FLUJO O CORTE C/SIST. LOCK BCE",
    "category": "fittings",
    "icon": "pipe",
    "price": "",
    "unit": "",
    "desc": "Familia de productos LLAVE LIMITADORA ROSC. DE FLUJO O CORTE C/SIST. LOCK BCE. Medidas disponibles: (1/2\")."
  },
  {
    "id": "p-0539",
    "name": "LUBRICANTE PARA P.V.C. 787",
    "category": "fittings",
    "icon": "pipe",
    "price": "",
    "unit": "",
    "desc": "Familia de productos LUBRICANTE PARA P.V.C. 787. Medidas disponibles: ( 1/2 LTO ), ( 1LTO.)."
  },
  {
    "id": "p-0540",
    "name": "LUBRICANTE PARA P.V.C. DE GALON 787",
    "category": "fittings",
    "icon": "pipe",
    "price": "",
    "unit": "",
    "desc": "Familia de productos LUBRICANTE PARA P.V.C. DE GALON 787. Medidas disponibles: ( 4 LTS )."
  },
  {
    "id": "p-0541",
    "name": "MANERALES PARA BOMBA DE PRUEBA HIDROSTATICA",
    "category": "fittings",
    "icon": "pipe",
    "price": "",
    "unit": "",
    "desc": "Familia de productos MANERALES PARA BOMBA DE PRUEBA HIDROSTATICA."
  },
  {
    "id": "p-0542",
    "name": "MANGUERA P-AL-P AZUL 13mm",
    "category": "fittings",
    "icon": "pipe",
    "price": "",
    "unit": "",
    "desc": "Familia de productos MANGUERA P-AL-P AZUL 13mm. Medidas disponibles: ( 1/2\" )."
  },
  {
    "id": "p-0543",
    "name": "MANGUERA P-AL-P AZUL 19mm",
    "category": "fittings",
    "icon": "pipe",
    "price": "",
    "unit": "",
    "desc": "Familia de productos MANGUERA P-AL-P AZUL 19mm. Medidas disponibles: ( 3/4\" )."
  },
  {
    "id": "p-0544",
    "name": "MANGUERA P-AL-P AZUL 25MM",
    "category": "fittings",
    "icon": "pipe",
    "price": "",
    "unit": "",
    "desc": "Familia de productos MANGUERA P-AL-P AZUL 25MM. Medidas disponibles: ( 1\" )."
  },
  {
    "id": "p-0545",
    "name": "MANGUERA P-AL-P AZUL 25mm",
    "category": "fittings",
    "icon": "pipe",
    "price": "",
    "unit": "",
    "desc": "Familia de productos MANGUERA P-AL-P AZUL 25mm. Medidas disponibles: (1\")."
  },
  {
    "id": "p-0546",
    "name": "MANGUERA PARA ASPERSOR SWING-PIPE CON 30MTS",
    "category": "riego",
    "icon": "sprinkler",
    "price": "",
    "unit": "",
    "desc": "Familia de productos MANGUERA PARA ASPERSOR SWING-PIPE CON 30MTS. Medidas disponibles: (1/2\")."
  },
  {
    "id": "p-0547",
    "name": "MANGUERA POLIDUCTO RD-11 LISO",
    "category": "fittings",
    "icon": "pipe",
    "price": "",
    "unit": "",
    "desc": "Familia de productos MANGUERA POLIDUCTO RD-11 LISO. Medidas disponibles: ( 2\" )."
  },
  {
    "id": "p-0548",
    "name": "MANGUERA POLIDUCTO RD-9 13mm",
    "category": "fittings",
    "icon": "pipe",
    "price": "",
    "unit": "",
    "desc": "Familia de productos MANGUERA POLIDUCTO RD-9 13mm. Medidas disponibles: ( 1/2\" )."
  },
  {
    "id": "p-0549",
    "name": "MANGUERA POLIDUCTO RD-9 19mm",
    "category": "fittings",
    "icon": "pipe",
    "price": "",
    "unit": "",
    "desc": "Familia de productos MANGUERA POLIDUCTO RD-9 19mm. Medidas disponibles: ( 3/4\" )."
  },
  {
    "id": "p-0550",
    "name": "MANGUERA POLIDUCTO RD-9 25mm",
    "category": "fittings",
    "icon": "pipe",
    "price": "",
    "unit": "",
    "desc": "Familia de productos MANGUERA POLIDUCTO RD-9 25mm. Medidas disponibles: ( 1\" ), (1\")."
  },
  {
    "id": "p-0551",
    "name": "MANGUERA POLIDUCTO RD-9 EXTREMOS BRIDADOS",
    "category": "fittings",
    "icon": "bolt",
    "price": "",
    "unit": "",
    "desc": "Familia de productos MANGUERA POLIDUCTO RD-9 EXTREMOS BRIDADOS. Medidas disponibles: ( 2\" )."
  },
  {
    "id": "p-0552",
    "name": "MANGUERA POLIDUCTO RD-9 LISO",
    "category": "fittings",
    "icon": "pipe",
    "price": "",
    "unit": "",
    "desc": "Familia de productos MANGUERA POLIDUCTO RD-9 LISO. Medidas disponibles: ( 2\" )."
  },
  {
    "id": "p-0553",
    "name": "MANGUERA POLIETILENO NEGRO PARA 73 LBS",
    "category": "fittings",
    "icon": "pipe",
    "price": "",
    "unit": "",
    "desc": "Familia de productos MANGUERA POLIETILENO NEGRO PARA 73 LBS. Medidas disponibles: (1\")."
  },
  {
    "id": "p-0554",
    "name": "MANOMETRO C/GLICERINA SALIDA RANGO 0 a 7 KG/CM2",
    "category": "fittings",
    "icon": "pipe",
    "price": "",
    "unit": "",
    "desc": "Familia de productos MANOMETRO C/GLICERINA SALIDA RANGO 0 a 7 KG/CM2. Medidas disponibles: ( 1/4\" )."
  },
  {
    "id": "p-0555",
    "name": "MANOMETRO TIPO BOURDON DE CARATULA 2.1/2\" RANGO 0 A 14 KGS/CMS2 ROSCA INFERIOR SECO",
    "category": "fittings",
    "icon": "pipe",
    "price": "",
    "unit": "",
    "desc": "Familia de productos MANOMETRO TIPO BOURDON DE CARATULA 2.1/2\" RANGO 0 A 14 KGS/CMS2 ROSCA INFERIOR SECO."
  },
  {
    "id": "p-0556",
    "name": "MANOMETRO TIPO BOURDON RANGO 0-14 KGS/CMS2 R.I. SECO",
    "category": "fittings",
    "icon": "pipe",
    "price": "",
    "unit": "",
    "desc": "Familia de productos MANOMETRO TIPO BOURDON RANGO 0-14 KGS/CMS2 R.I. SECO. Medidas disponibles: (2\")."
  },
  {
    "id": "p-0557",
    "name": "MARCO CON TAPA ABIERTO EN POLIETILENO STD",
    "category": "alcantarillado",
    "icon": "drain",
    "price": "",
    "unit": "",
    "desc": "Familia de productos MARCO CON TAPA ABIERTO EN POLIETILENO STD."
  },
  {
    "id": "p-0558",
    "name": "MARCO CON TAPA CFE DE 110KG. SIN BISAGRA 150KGS",
    "category": "alcantarillado",
    "icon": "drain",
    "price": "",
    "unit": "",
    "desc": "Familia de productos MARCO CON TAPA CFE DE 110KG. SIN BISAGRA 150KGS."
  },
  {
    "id": "p-0559",
    "name": "MARCO CON TAPA CIEGA DUCTIL AP DE 50 X 50 CMS",
    "category": "alcantarillado",
    "icon": "drain",
    "price": "",
    "unit": "",
    "desc": "Familia de productos MARCO CON TAPA CIEGA DUCTIL AP DE 50 X 50 CMS."
  },
  {
    "id": "p-0560",
    "name": "MARCO CON TAPA CIEGA EN FO.FO. 110 KGS",
    "category": "alcantarillado",
    "icon": "drain",
    "price": "",
    "unit": "",
    "desc": "Familia de productos MARCO CON TAPA CIEGA EN FO.FO. 110 KGS."
  },
  {
    "id": "p-0561",
    "name": "MARCO CON TAPA CIEGA EN FO.FO. STD",
    "category": "alcantarillado",
    "icon": "drain",
    "price": "",
    "unit": "",
    "desc": "Familia de productos MARCO CON TAPA CIEGA EN FO.FO. STD."
  },
  {
    "id": "p-0562",
    "name": "MARCO CON TAPA CIEGA EN FOFO PESADO",
    "category": "alcantarillado",
    "icon": "drain",
    "price": "",
    "unit": "",
    "desc": "Familia de productos MARCO CON TAPA CIEGA EN FOFO PESADO."
  },
  {
    "id": "p-0563",
    "name": "MARCO CON TAPA CIEGA EN POLIETILENO STD",
    "category": "alcantarillado",
    "icon": "drain",
    "price": "",
    "unit": "",
    "desc": "Familia de productos MARCO CON TAPA CIEGA EN POLIETILENO STD."
  },
  {
    "id": "p-0564",
    "name": "MARCO CON TAPA DE POLICONCRETO",
    "category": "alcantarillado",
    "icon": "drain",
    "price": "",
    "unit": "",
    "desc": "Familia de productos MARCO CON TAPA DE POLICONCRETO."
  },
  {
    "id": "p-0565",
    "name": "MEDIDOR DE CHORRO MULTIPLE DE FO.FO. PARA A/T",
    "category": "fittings",
    "icon": "pipe",
    "price": "",
    "unit": "",
    "desc": "Familia de productos MEDIDOR DE CHORRO MULTIPLE DE FO.FO. PARA A/T. Medidas disponibles: (3/4)."
  },
  {
    "id": "p-0566",
    "name": "MEDIDOR DE FLUJO TIPO DOMIC. BERM",
    "category": "fittings",
    "icon": "pipe",
    "price": "",
    "unit": "",
    "desc": "Familia de productos MEDIDOR DE FLUJO TIPO DOMIC. BERM. Medidas disponibles: ( 11/4\" )."
  },
  {
    "id": "p-0567",
    "name": "MEDIDOR DE FLUJO TIPO DOMIC. CUERPO DE BCE",
    "category": "fittings",
    "icon": "pipe",
    "price": "",
    "unit": "",
    "desc": "Familia de productos MEDIDOR DE FLUJO TIPO DOMIC. CUERPO DE BCE. Medidas disponibles: ( 2\" )."
  },
  {
    "id": "p-0568",
    "name": "MEDIDOR DE FLUJO TIPO DOMIC. CUERPO DE BCE. MCA INTECNIKA",
    "category": "fittings",
    "icon": "pipe",
    "price": "",
    "unit": "",
    "desc": "Familia de productos MEDIDOR DE FLUJO TIPO DOMIC. CUERPO DE BCE. MCA INTECNIKA. Medidas disponibles: ( 3/4\" )."
  },
  {
    "id": "p-0569",
    "name": "MEDIDOR DE FLUJO TIPO DOMIC. CUERPO DE BCE. ROSC",
    "category": "fittings",
    "icon": "pipe",
    "price": "",
    "unit": "",
    "desc": "Familia de productos MEDIDOR DE FLUJO TIPO DOMIC. CUERPO DE BCE. ROSC. Medidas disponibles: ( 11/2\" )."
  },
  {
    "id": "p-0570",
    "name": "MEDIDOR DE FLUJO TIPO DOMIC. CUERPO DE FO.FO",
    "category": "fittings",
    "icon": "pipe",
    "price": "",
    "unit": "",
    "desc": "Familia de productos MEDIDOR DE FLUJO TIPO DOMIC. CUERPO DE FO.FO. Medidas disponibles: ( 3/4\" )."
  },
  {
    "id": "p-0571",
    "name": "MEDIDOR DE FLUJO TIPO DOMIC. CUERPO DE FOFO",
    "category": "fittings",
    "icon": "pipe",
    "price": "",
    "unit": "",
    "desc": "Familia de productos MEDIDOR DE FLUJO TIPO DOMIC. CUERPO DE FOFO. Medidas disponibles: ( 2\" )."
  },
  {
    "id": "p-0572",
    "name": "MEDIDOR DE FLUJO TIPO DOMIC. DE FO.FO",
    "category": "fittings",
    "icon": "pipe",
    "price": "",
    "unit": "",
    "desc": "Familia de productos MEDIDOR DE FLUJO TIPO DOMIC. DE FO.FO. Medidas disponibles: (1\"), (11/2\")."
  },
  {
    "id": "p-0573",
    "name": "MEDIDOR DE FLUJO TIPO DOMIC. DE PLASTICO",
    "category": "fittings",
    "icon": "pipe",
    "price": "",
    "unit": "",
    "desc": "Familia de productos MEDIDOR DE FLUJO TIPO DOMIC. DE PLASTICO. Medidas disponibles: ( 1\" ), ( 3/4\" ), (11/2\"), (11/4)."
  },
  {
    "id": "p-0574",
    "name": "MEDIDOR DE FLUJO TIPO DOMIC. DE PLASTICO INTENIKA DE DOBLE CHORRO",
    "category": "fittings",
    "icon": "pipe",
    "price": "",
    "unit": "",
    "desc": "Familia de productos MEDIDOR DE FLUJO TIPO DOMIC. DE PLASTICO INTENIKA DE DOBLE CHORRO. Medidas disponibles: ( 1/2\" )."
  },
  {
    "id": "p-0575",
    "name": "MEDIDOR DE FLUJO TIPO DOMIC. EN BRONCE",
    "category": "fittings",
    "icon": "pipe",
    "price": "",
    "unit": "",
    "desc": "Familia de productos MEDIDOR DE FLUJO TIPO DOMIC. EN BRONCE. Medidas disponibles: ( 1\" )."
  },
  {
    "id": "p-0576",
    "name": "MEDIDOR DE FLUJO TIPO DOMIC. EN BRONCE MCA INTECNIKA",
    "category": "fittings",
    "icon": "pipe",
    "price": "",
    "unit": "",
    "desc": "Familia de productos MEDIDOR DE FLUJO TIPO DOMIC. EN BRONCE MCA INTECNIKA. Medidas disponibles: ( 1/2\" )."
  },
  {
    "id": "p-0577",
    "name": "MEDIDOR DE FLUJO TIPO DOMIC. EN FO.FO MCA INTECNIKA",
    "category": "fittings",
    "icon": "pipe",
    "price": "",
    "unit": "",
    "desc": "Familia de productos MEDIDOR DE FLUJO TIPO DOMIC. EN FO.FO MCA INTECNIKA. Medidas disponibles: ( 1/2\" )."
  },
  {
    "id": "p-0578",
    "name": "MEDIDOR DE FLUJO TIPO MC CROMETER",
    "category": "fittings",
    "icon": "pipe",
    "price": "",
    "unit": "",
    "desc": "Familia de productos MEDIDOR DE FLUJO TIPO MC CROMETER. Medidas disponibles: ( 10\" ), ( 12\" ), ( 4\" ), ( 6\" ), ( 8\" )."
  },
  {
    "id": "p-0579",
    "name": "MEDIDOR DE FLUJO TIPO MC. CROMETER",
    "category": "fittings",
    "icon": "pipe",
    "price": "",
    "unit": "",
    "desc": "Familia de productos MEDIDOR DE FLUJO TIPO MC. CROMETER. Medidas disponibles: ( 2\" ), ( 3\" )."
  },
  {
    "id": "p-0580",
    "name": "MEDIDOR DE FLUJO TIPO PALETA BRIDADO",
    "category": "fittings",
    "icon": "bolt",
    "price": "",
    "unit": "",
    "desc": "Familia de productos MEDIDOR DE FLUJO TIPO PALETA BRIDADO. Medidas disponibles: (2\"), (3\"), (8\")."
  },
  {
    "id": "p-0581",
    "name": "MEDIDOR DE FLUJO TIPO PALETA HIERRO DUCTIL BRIDADA 100MM",
    "category": "fittings",
    "icon": "bolt",
    "price": "",
    "unit": "",
    "desc": "Familia de productos MEDIDOR DE FLUJO TIPO PALETA HIERRO DUCTIL BRIDADA 100MM. Medidas disponibles: (4\")."
  },
  {
    "id": "p-0582",
    "name": "MEDIDOR DE FLUJO TIPO PROPELA ECON",
    "category": "fittings",
    "icon": "pipe",
    "price": "",
    "unit": "",
    "desc": "Familia de productos MEDIDOR DE FLUJO TIPO PROPELA ECON. Medidas disponibles: ( 10\" ), ( 12\" ), ( 3\" ), ( 4\" ), ( 6\" ), ( 8\" )."
  },
  {
    "id": "p-0583",
    "name": "MEDIDOR DE FLUJO TIPO TURBINA BERM",
    "category": "fittings",
    "icon": "pipe",
    "price": "",
    "unit": "",
    "desc": "Familia de productos MEDIDOR DE FLUJO TIPO TURBINA BERM. Medidas disponibles: ( 21/2\" ), (11/2\")."
  },
  {
    "id": "p-0584",
    "name": "MEDIDOR DE FLUJO TIPO TURBINA INTECNIKA",
    "category": "fittings",
    "icon": "pipe",
    "price": "",
    "unit": "",
    "desc": "Familia de productos MEDIDOR DE FLUJO TIPO TURBINA INTECNIKA. Medidas disponibles: ( 2\" ), ( 3\" ), ( 4\" ), ( 8\" )."
  },
  {
    "id": "p-0585",
    "name": "MEDIDOR DE FLUJO TIPO TURBINA INTERNIKA",
    "category": "fittings",
    "icon": "pipe",
    "price": "",
    "unit": "",
    "desc": "Familia de productos MEDIDOR DE FLUJO TIPO TURBINA INTERNIKA. Medidas disponibles: ( 6\" )."
  },
  {
    "id": "p-0586",
    "name": "MEDIDOR DE FLUJO TIPO TURBINA MCA. INTECNIKA",
    "category": "fittings",
    "icon": "pipe",
    "price": "",
    "unit": "",
    "desc": "Familia de productos MEDIDOR DE FLUJO TIPO TURBINA MCA. INTECNIKA. Medidas disponibles: ( 10\" )."
  },
  {
    "id": "p-0587",
    "name": "MEDIDOR DE FLUJO TIPO TURBINA MODELO WSP BRIDADO",
    "category": "fittings",
    "icon": "bolt",
    "price": "",
    "unit": "",
    "desc": "Familia de productos MEDIDOR DE FLUJO TIPO TURBINA MODELO WSP BRIDADO. Medidas disponibles: ( 4\" )."
  },
  {
    "id": "p-0588",
    "name": "MEDIDOR DE FUJO TIPO PALETA BRIDADO",
    "category": "fittings",
    "icon": "bolt",
    "price": "",
    "unit": "",
    "desc": "Familia de productos MEDIDOR DE FUJO TIPO PALETA BRIDADO. Medidas disponibles: ( 6\" )."
  },
  {
    "id": "p-0589",
    "name": "NIPLE DE BRONCE 1/2\" X 2\"",
    "category": "fittings",
    "icon": "pipe",
    "price": "",
    "unit": "",
    "desc": "Familia de productos NIPLE DE BRONCE 1/2\" X 2\"."
  },
  {
    "id": "p-0590",
    "name": "NIPLE DE P.V.C. EN CED 80 ROSCADO",
    "category": "fittings",
    "icon": "pipe",
    "price": "",
    "unit": "",
    "desc": "Familia de productos NIPLE DE P.V.C. EN CED 80 ROSCADO. Medidas disponibles: (1\" X 4\" ), (1\" X 5\" ), (2\" X 4\" ), (3/4\" X 2\" )."
  },
  {
    "id": "p-0591",
    "name": "NIPLE DE P.V.C. EN CED.80 ROSCADO",
    "category": "fittings",
    "icon": "pipe",
    "price": "",
    "unit": "",
    "desc": "Familia de productos NIPLE DE P.V.C. EN CED.80 ROSCADO. Medidas disponibles: ( 1\"), (2\"X2\")."
  },
  {
    "id": "p-0592",
    "name": "NIPLE DE P.V.C. ROSCA CORRIDA C-80",
    "category": "fittings",
    "icon": "pipe",
    "price": "",
    "unit": "",
    "desc": "Familia de productos NIPLE DE P.V.C. ROSCA CORRIDA C-80. Medidas disponibles: (1/2)."
  },
  {
    "id": "p-0593",
    "name": "NIPLE DE P.V.C. ROSCA MACHO CED.80",
    "category": "fittings",
    "icon": "pipe",
    "price": "",
    "unit": "",
    "desc": "Familia de productos NIPLE DE P.V.C. ROSCA MACHO CED.80. Medidas disponibles: ( 1/2\" x 2\" )."
  },
  {
    "id": "p-0594",
    "name": "NIPLE ELEVADOR 1/2\" X 6\" RECORTABLE",
    "category": "fittings",
    "icon": "pipe",
    "price": "",
    "unit": "",
    "desc": "Familia de productos NIPLE ELEVADOR 1/2\" X 6\" RECORTABLE."
  },
  {
    "id": "p-0595",
    "name": "NIPLE GALV C/C ROSC CED-40",
    "category": "fittings",
    "icon": "pipe",
    "price": "",
    "unit": "",
    "desc": "Familia de productos NIPLE GALV C/C ROSC CED-40. Medidas disponibles: (10X 1 1/2\"), (12X 1 1/2\"), (4 X 2\"), (4X1 1/2\"), (5 X 1\"), (8\" X 2\"), (8X 1 1/2\")."
  },
  {
    "id": "p-0596",
    "name": "NIPLE GALVANIZADO",
    "category": "fittings",
    "icon": "pipe",
    "price": "",
    "unit": "",
    "desc": "Familia de productos NIPLE GALVANIZADO. Medidas disponibles: 1/2\" X 3\"."
  },
  {
    "id": "p-0597",
    "name": "NIPLE GALVANIZADO ROSCA CORRIDA",
    "category": "fittings",
    "icon": "pipe",
    "price": "",
    "unit": "",
    "desc": "Familia de productos NIPLE GALVANIZADO ROSCA CORRIDA. Medidas disponibles: ( 3/4\" )."
  },
  {
    "id": "p-0598",
    "name": "NIPLE GALVANIZADO ROSCA CORRIDA STD",
    "category": "fittings",
    "icon": "pipe",
    "price": "",
    "unit": "",
    "desc": "Familia de productos NIPLE GALVANIZADO ROSCA CORRIDA STD. Medidas disponibles: ( 2\" )."
  },
  {
    "id": "p-0599",
    "name": "NIPLE NEGRO C/C ROSC CED-40",
    "category": "fittings",
    "icon": "pipe",
    "price": "",
    "unit": "",
    "desc": "Familia de productos NIPLE NEGRO C/C ROSC CED-40. Medidas disponibles: 12 X 4\"."
  },
  {
    "id": "p-0600",
    "name": "NIPLE P.V.C. ROSCA CORRIDA CED-80",
    "category": "fittings",
    "icon": "pipe",
    "price": "",
    "unit": "",
    "desc": "Familia de productos NIPLE P.V.C. ROSCA CORRIDA CED-80. Medidas disponibles: (3/4\")."
  },
  {
    "id": "p-0601",
    "name": "NO LLAVE BANQUETA EN BCE. 2 ROSCAS NO",
    "category": "fittings",
    "icon": "pipe",
    "price": "",
    "unit": "",
    "desc": "Familia de productos NO LLAVE BANQUETA EN BCE. 2 ROSCAS NO. Medidas disponibles: (1/2)."
  },
  {
    "id": "p-0602",
    "name": "NUDO DE INSERCION EN BCE. P/POLIDUCTO",
    "category": "fittings",
    "icon": "pipe",
    "price": "",
    "unit": "",
    "desc": "Familia de productos NUDO DE INSERCION EN BCE. P/POLIDUCTO. Medidas disponibles: ( 1/2\" ), ( 3/4\" )."
  },
  {
    "id": "p-0603",
    "name": "NUDO DE INSERCION EN LATON P-AL-P",
    "category": "fittings",
    "icon": "pipe",
    "price": "",
    "unit": "",
    "desc": "Familia de productos NUDO DE INSERCION EN LATON P-AL-P. Medidas disponibles: ( 1/2\" ), ( 3/4\" )."
  },
  {
    "id": "p-0604",
    "name": "NUDO DE LATON PEALPE 25MM",
    "category": "fittings",
    "icon": "pipe",
    "price": "",
    "unit": "",
    "desc": "Familia de productos NUDO DE LATON PEALPE 25MM. Medidas disponibles: (1\")."
  },
  {
    "id": "p-0605",
    "name": "NUDO INSERCION EN BRONCE P-AL-P",
    "category": "fittings",
    "icon": "pipe",
    "price": "",
    "unit": "",
    "desc": "Familia de productos NUDO INSERCION EN BRONCE P-AL-P. Medidas disponibles: ( 1\" ), ( 1/2\" ), ( 3/4\" )."
  },
  {
    "id": "p-0606",
    "name": "OPERADOR DE ENGRANE PARA VALVULA",
    "category": "valvulas",
    "icon": "valve",
    "price": "",
    "unit": "",
    "desc": "Familia de productos OPERADOR DE ENGRANE PARA VALVULA. Medidas disponibles: ( 10\" ), ( 2\", 2.5\", 3\" ), ( 6\" ), ( 8\" ), (12\"), (4\")."
  },
  {
    "id": "p-0607",
    "name": "PICHANCHA EXPULSORA DE AIRE EN BCE. ROSCADA",
    "category": "valvulas",
    "icon": "valve",
    "price": "",
    "unit": "",
    "desc": "Familia de productos PICHANCHA EXPULSORA DE AIRE EN BCE. ROSCADA. Medidas disponibles: ( 3\" ), ( 4\" )."
  },
  {
    "id": "p-0608",
    "name": "PIEZAS ESPECIALES DE FO.FO",
    "category": "fittings",
    "icon": "pipe",
    "price": "",
    "unit": "",
    "desc": "Familia de productos PIEZAS ESPECIALES DE FO.FO. Medidas disponibles: (EXCLUYENDO EXTREMIDADES)."
  },
  {
    "id": "p-0609",
    "name": "PRIMER P68 1 GAL MOR-LIG",
    "category": "fittings",
    "icon": "pipe",
    "price": "",
    "unit": "",
    "desc": "Familia de productos PRIMER P68 1 GAL MOR-LIG."
  },
  {
    "id": "p-0610",
    "name": "PRIMER P68 DE 1 LTO",
    "category": "fittings",
    "icon": "pipe",
    "price": "",
    "unit": "",
    "desc": "Familia de productos PRIMER P68 DE 1 LTO. Medidas disponibles: ( MORADO )."
  },
  {
    "id": "p-0611",
    "name": "PRIMER P68 DE 1/2 LTO",
    "category": "fittings",
    "icon": "pipe",
    "price": "",
    "unit": "",
    "desc": "Familia de productos PRIMER P68 DE 1/2 LTO. Medidas disponibles: ( MORADO )."
  },
  {
    "id": "p-0612",
    "name": "PRIMER PARA P.V.C. DE GALON P68",
    "category": "fittings",
    "icon": "pipe",
    "price": "",
    "unit": "",
    "desc": "Familia de productos PRIMER PARA P.V.C. DE GALON P68. Medidas disponibles: ( 4 LTS )."
  },
  {
    "id": "p-0613",
    "name": "PRIMER-P68 DE 1/2 LTO MOR",
    "category": "fittings",
    "icon": "pipe",
    "price": "",
    "unit": "",
    "desc": "Familia de productos PRIMER-P68 DE 1/2 LTO MOR."
  },
  {
    "id": "p-0614",
    "name": "RED. CAMPANA GALVANIZADO",
    "category": "fittings",
    "icon": "pipe",
    "price": "",
    "unit": "",
    "desc": "Familia de productos RED. CAMPANA GALVANIZADO. Medidas disponibles: (11/2 X 1\")."
  },
  {
    "id": "p-0615",
    "name": "REDUCCION BUSH. DE 3/4 X 1/2 RR C-40",
    "category": "fittings",
    "icon": "pipe",
    "price": "",
    "unit": "",
    "desc": "Familia de productos REDUCCION BUSH. DE 3/4 X 1/2 RR C-40."
  },
  {
    "id": "p-0616",
    "name": "REDUCCION BUSH. DE 3/4 X 1/2 RR C-80",
    "category": "fittings",
    "icon": "pipe",
    "price": "",
    "unit": "",
    "desc": "Familia de productos REDUCCION BUSH. DE 3/4 X 1/2 RR C-80."
  },
  {
    "id": "p-0617",
    "name": "REDUCCION BUSH. DE 3X1 C-40",
    "category": "fittings",
    "icon": "pipe",
    "price": "",
    "unit": "",
    "desc": "Familia de productos REDUCCION BUSH. DE 3X1 C-40."
  },
  {
    "id": "p-0618",
    "name": "REDUCCION BUSH. PVC CEDULA 40",
    "category": "fittings",
    "icon": "pipe",
    "price": "",
    "unit": "",
    "desc": "Familia de productos REDUCCION BUSH. PVC CEDULA 40. Medidas disponibles: (1\"  ESP X 1/2\" ROS/INT)."
  },
  {
    "id": "p-0619",
    "name": "REDUCCION BUSH. ROS-ROS C-40",
    "category": "fittings",
    "icon": "pipe",
    "price": "",
    "unit": "",
    "desc": "Familia de productos REDUCCION BUSH. ROS-ROS C-40. Medidas disponibles: (2 X 1 1/2)."
  },
  {
    "id": "p-0620",
    "name": "REDUCCION BUSH. ROSCA-ROSCA C-40",
    "category": "fittings",
    "icon": "pipe",
    "price": "",
    "unit": "",
    "desc": "Familia de productos REDUCCION BUSH. ROSCA-ROSCA C-40. Medidas disponibles: (1\"X3/4\"), (3/4\" X 1/2\")."
  },
  {
    "id": "p-0621",
    "name": "REDUCCION BUSH. RR C-80",
    "category": "fittings",
    "icon": "pipe",
    "price": "",
    "unit": "",
    "desc": "Familia de productos REDUCCION BUSH. RR C-80. Medidas disponibles: (1 1/2\" X 1\"), (2 X 1 1/2)."
  },
  {
    "id": "p-0622",
    "name": "REDUCCION BUSH.PVC ROSCA-ROSCA C-40",
    "category": "fittings",
    "icon": "pipe",
    "price": "",
    "unit": "",
    "desc": "Familia de productos REDUCCION BUSH.PVC ROSCA-ROSCA C-40. Medidas disponibles: (1\" X 1/2)."
  },
  {
    "id": "p-0623",
    "name": "REDUCCION BUSHIG DE C.P.V.C. C-80 P/CEM",
    "category": "fittings",
    "icon": "pipe",
    "price": "",
    "unit": "",
    "desc": "Familia de productos REDUCCION BUSHIG DE C.P.V.C. C-80 P/CEM. Medidas disponibles: (11/2X3/4\"), (2X1/2\")."
  },
  {
    "id": "p-0624",
    "name": "REDUCCION BUSHIG DE C.P.V.C. P/CEM",
    "category": "fittings",
    "icon": "pipe",
    "price": "",
    "unit": "",
    "desc": "Familia de productos REDUCCION BUSHIG DE C.P.V.C. P/CEM. Medidas disponibles: ( 1\" a 1/2\" ), ( 1\" a 3/4\" ), ( 3/4\" X 1/2\" )."
  },
  {
    "id": "p-0625",
    "name": "REDUCCION BUSHING C-80",
    "category": "fittings",
    "icon": "pipe",
    "price": "",
    "unit": "",
    "desc": "Familia de productos REDUCCION BUSHING C-80. Medidas disponibles: (11/2 A 1/2), (11/2 a 3/4)."
  },
  {
    "id": "p-0626",
    "name": "REDUCCION BUSHING C.P.V.C",
    "category": "fittings",
    "icon": "pipe",
    "price": "",
    "unit": "",
    "desc": "Familia de productos REDUCCION BUSHING C.P.V.C. Medidas disponibles: (3a2)."
  },
  {
    "id": "p-0627",
    "name": "REDUCCION BUSHING CED 40",
    "category": "fittings",
    "icon": "pipe",
    "price": "",
    "unit": "",
    "desc": "Familia de productos REDUCCION BUSHING CED 40. Medidas disponibles: (12\" A 6\")."
  },
  {
    "id": "p-0628",
    "name": "REDUCCION BUSHING CED 80",
    "category": "fittings",
    "icon": "pipe",
    "price": "",
    "unit": "",
    "desc": "Familia de productos REDUCCION BUSHING CED 80. Medidas disponibles: (3 A 21/2)."
  },
  {
    "id": "p-0629",
    "name": "REDUCCION BUSHING CED. 80",
    "category": "fittings",
    "icon": "pipe",
    "price": "",
    "unit": "",
    "desc": "Familia de productos REDUCCION BUSHING CED. 80. Medidas disponibles: (21/2 A 1\")."
  },
  {
    "id": "p-0630",
    "name": "REDUCCION BUSHING CED.40",
    "category": "fittings",
    "icon": "pipe",
    "price": "",
    "unit": "",
    "desc": "Familia de productos REDUCCION BUSHING CED.40. Medidas disponibles: ( 1\" a 1/2\" ), ( 1\" a 3/4\" ), ( 10\" a 6\" ), ( 10\" a 8\" ), ( 11/2\" a 1\" ), ( 11/2\" a 1/2\" ), ( 11/2\" a 11/4\" ), ( 11/2\" a 3/4\" ), ( 11/4\" a 1\" ), ( 11/4\" a 1/2\" ), ( 11/4\" a 3/4\" ), ( 12\" a 10\" ), ( 12\" a 8\" ), ( 2\" a 1\" ), ( 2\" a 1/2\" ), ( 2\" a 11/2\" ), ( 2\" a 11/4\" ), ( 2\" a 3/4\" ), ( 21/2\" a 1\" ), ( 21/2\" a 1/2\" ), ( 21/2\" a 11/2\" ), ( 21/2\" a 2\" ), ( 3  X 11/4\" ), ( 3\" a 2\" ), ( 3\" a 21/2\" ), ( 3\" x 11/2\" ), ( 4\" a 2\" ), ( 4\" a 21/2\" ), ( 4\" a 3\" ), ( 6\" a 2\" ), ( 6\" a 21/2\" ), ( 6\" a 3\" ), ( 6\" a 4\" ), ( 8\" a 4\" ), ( 8\" a 6\" ), ( 8\" x 2\" ), (3\"a1\")."
  },
  {
    "id": "p-0631",
    "name": "REDUCCION BUSHING CED.80",
    "category": "fittings",
    "icon": "pipe",
    "price": "",
    "unit": "",
    "desc": "Familia de productos REDUCCION BUSHING CED.80. Medidas disponibles: ( 1\" a 1/2\" ), ( 1\" a 3/4\" ), ( 11/2\" a 1\" ), ( 11/2\" a 1/2\" ), ( 11/4\" a 1\" ), ( 11/4\" a 3/4\" ), ( 2\" a 1\" ), ( 2\" a 1/2\" ), ( 2\" a 3/4\" ), ( 2\" x 11/2\" ), ( 21/2\" a 2\" ), ( 3\" a 11/2\" ), ( 3\" a 2\" ), ( 4\" a 2\" ), ( 4\" a 21/2\" ), ( 4\" a 3\" ), ( 6\" a 2\" ), ( 6\" a 3\" ), ( 6\" a 4\" ), ( 8\" a 4\" ), ( 8\" a 6\" ), (10\" X 6\"), (10\" X 8\"), (12\" A 10\"), (12\" A 8\"), (8\" X 3\"), (8\" X 4\"), (8\" X 6\")."
  },
  {
    "id": "p-0632",
    "name": "REDUCCION BUSHING CPVC C-80",
    "category": "fittings",
    "icon": "pipe",
    "price": "",
    "unit": "",
    "desc": "Familia de productos REDUCCION BUSHING CPVC C-80. Medidas disponibles: (1X3/4)."
  },
  {
    "id": "p-0633",
    "name": "REDUCCION BUSHING DE C.P.V.C",
    "category": "fittings",
    "icon": "pipe",
    "price": "",
    "unit": "",
    "desc": "Familia de productos REDUCCION BUSHING DE C.P.V.C. Medidas disponibles: ( 2\" a 1/2\" ), (2 X 1)."
  },
  {
    "id": "p-0634",
    "name": "REDUCCION BUSHING DE C.P.V.C. 80 P/CEM",
    "category": "fittings",
    "icon": "pipe",
    "price": "",
    "unit": "",
    "desc": "Familia de productos REDUCCION BUSHING DE C.P.V.C. 80 P/CEM. Medidas disponibles: ( 3/4\" a 1/2\" )."
  },
  {
    "id": "p-0635",
    "name": "REDUCCION BUSHING DE C.P.V.C. P/CEM",
    "category": "fittings",
    "icon": "pipe",
    "price": "",
    "unit": "",
    "desc": "Familia de productos REDUCCION BUSHING DE C.P.V.C. P/CEM. Medidas disponibles: (1-1/2X1-1/4)."
  },
  {
    "id": "p-0636",
    "name": "REDUCCION BUSHING DE P.V.C. ROSC/ROSC. C-80",
    "category": "fittings",
    "icon": "pipe",
    "price": "",
    "unit": "",
    "desc": "Familia de productos REDUCCION BUSHING DE P.V.C. ROSC/ROSC. C-80. Medidas disponibles: (1 a 1/2)."
  },
  {
    "id": "p-0637",
    "name": "REDUCCION BUSHING EN CED.40",
    "category": "fittings",
    "icon": "pipe",
    "price": "",
    "unit": "",
    "desc": "Familia de productos REDUCCION BUSHING EN CED.40. Medidas disponibles: ( 3/4\" a 1/2\" )."
  },
  {
    "id": "p-0638",
    "name": "REDUCCION BUSHING EN CED.80",
    "category": "fittings",
    "icon": "pipe",
    "price": "",
    "unit": "",
    "desc": "Familia de productos REDUCCION BUSHING EN CED.80. Medidas disponibles: ( 6\" a 3\" ), (3 A 3/4), (3/4 A 1/2)."
  },
  {
    "id": "p-0639",
    "name": "REDUCCION BUSHING EN CPVC C-80",
    "category": "fittings",
    "icon": "pipe",
    "price": "",
    "unit": "",
    "desc": "Familia de productos REDUCCION BUSHING EN CPVC C-80. Medidas disponibles: (1X1/2)."
  },
  {
    "id": "p-0640",
    "name": "REDUCCION BUSHING GALVANIZADO",
    "category": "fittings",
    "icon": "pipe",
    "price": "",
    "unit": "",
    "desc": "Familia de productos REDUCCION BUSHING GALVANIZADO. Medidas disponibles: (1 1/2\" X 1\"), (2\" X 1\")."
  },
  {
    "id": "p-0641",
    "name": "REDUCCION BUSHING PVC C-80",
    "category": "fittings",
    "icon": "pipe",
    "price": "",
    "unit": "",
    "desc": "Familia de productos REDUCCION BUSHING PVC C-80. Medidas disponibles: (21/2 a 11/2)."
  },
  {
    "id": "p-0642",
    "name": "REDUCCION CAMP. DE P.V.C. ALCANTARILLADO",
    "category": "alcantarillado",
    "icon": "drain",
    "price": "",
    "unit": "",
    "desc": "Familia de productos REDUCCION CAMP. DE P.V.C. ALCANTARILLADO. Medidas disponibles: ( 8\" x 2\" ), ( 8\" x 4\" ), ( 8\" x 6\" )."
  },
  {
    "id": "p-0643",
    "name": "REDUCCION CAMP. DE P.V.C. MET. E ING",
    "category": "fittings",
    "icon": "pipe",
    "price": "",
    "unit": "",
    "desc": "Familia de productos REDUCCION CAMP. DE P.V.C. MET. E ING. Medidas disponibles: (6\" X 2\"), (6\" X 3\")."
  },
  {
    "id": "p-0644",
    "name": "REDUCCION CAMP. DE P.V.C. S/ING",
    "category": "fittings",
    "icon": "pipe",
    "price": "",
    "unit": "",
    "desc": "Familia de productos REDUCCION CAMP. DE P.V.C. S/ING. Medidas disponibles: (10\" X 4\")."
  },
  {
    "id": "p-0645",
    "name": "REDUCCION CAMP. DE P.V.C. S/MET",
    "category": "fittings",
    "icon": "pipe",
    "price": "",
    "unit": "",
    "desc": "Familia de productos REDUCCION CAMP. DE P.V.C. S/MET. Medidas disponibles: (18\" X 14\"), (18\" X 16\")."
  },
  {
    "id": "p-0646",
    "name": "REDUCCION CAMP. DE P.V.C. S/MET-ING",
    "category": "fittings",
    "icon": "pipe",
    "price": "",
    "unit": "",
    "desc": "Familia de productos REDUCCION CAMP. DE P.V.C. S/MET-ING. Medidas disponibles: ( 10\" x 4\" ), ( 10\" x 6\" ), ( 10\" x 8\" ), ( 6\" x 4\" )."
  },
  {
    "id": "p-0647",
    "name": "REDUCCION CAMP. DE P.V.C. S/METRICO",
    "category": "alcantarillado",
    "icon": "drain",
    "price": "",
    "unit": "",
    "desc": "Familia de productos REDUCCION CAMP. DE P.V.C. S/METRICO. Medidas disponibles: ( 10\" x 6\" ), ( 10\" x 8\" ), ( 12\" x 10\" ), ( 12\" x 4\" ), ( 12\" x 6\" ), ( 12\" x 8\" ), ( 14\" x 10\" ), ( 14\" x 12\" ), ( 14\" x 4\" ), ( 14\" x 6\" ), ( 14\" x 8\" ), ( 16\" x 10\" ), ( 16\" x 12\" ), ( 16\" x 14\" ), ( 16\" x 8\" ), ( 18\" a 10\" ), ( 18\" a 12\" ), ( 8\" a 3\" ), ( 8\" x 6\" )."
  },
  {
    "id": "p-0648",
    "name": "REDUCCION CAMP. DE P.V.C. S/METRICO-ING",
    "category": "alcantarillado",
    "icon": "drain",
    "price": "",
    "unit": "",
    "desc": "Familia de productos REDUCCION CAMP. DE P.V.C. S/METRICO-ING. Medidas disponibles: ( 8\" x 4\" )."
  },
  {
    "id": "p-0649",
    "name": "REDUCCION CAMP. DE PVC. S/METRICO",
    "category": "alcantarillado",
    "icon": "drain",
    "price": "",
    "unit": "",
    "desc": "Familia de productos REDUCCION CAMP. DE PVC. S/METRICO. Medidas disponibles: (16\" X 6\")."
  },
  {
    "id": "p-0650",
    "name": "REDUCCION CAMP.-ESP DE P.V.C. S/METRICO",
    "category": "alcantarillado",
    "icon": "drain",
    "price": "",
    "unit": "",
    "desc": "Familia de productos REDUCCION CAMP.-ESP DE P.V.C. S/METRICO. Medidas disponibles: ( 8\" a 2\" )."
  },
  {
    "id": "p-0651",
    "name": "REDUCCION CONCENTRICA AC SOLD. C-40 16\" X 12\"",
    "category": "fittings",
    "icon": "pipe",
    "price": "",
    "unit": "",
    "desc": "Familia de productos REDUCCION CONCENTRICA AC SOLD. C-40 16\" X 12\"."
  },
  {
    "id": "p-0652",
    "name": "REDUCCION CONCENTRICA AC.SOLD.C-40 6\"X4\"",
    "category": "fittings",
    "icon": "pipe",
    "price": "",
    "unit": "",
    "desc": "Familia de productos REDUCCION CONCENTRICA AC.SOLD.C-40 6\"X4\"."
  },
  {
    "id": "p-0653",
    "name": "REDUCCION DE P.V.C. ABOCINADA",
    "category": "fittings",
    "icon": "pipe",
    "price": "",
    "unit": "",
    "desc": "Familia de productos REDUCCION DE P.V.C. ABOCINADA. Medidas disponibles: (16\" a 15\")."
  },
  {
    "id": "p-0654",
    "name": "REDUCCION DE P.V.C. ABOSINADA AME-MET",
    "category": "fittings",
    "icon": "pipe",
    "price": "",
    "unit": "",
    "desc": "Familia de productos REDUCCION DE P.V.C. ABOSINADA AME-MET. Medidas disponibles: (15\" X 10\")."
  },
  {
    "id": "p-0655",
    "name": "REDUCCION DE P.V.C. ABOSINADA S/AMERICANO - METRICO",
    "category": "fittings",
    "icon": "pipe",
    "price": "",
    "unit": "",
    "desc": "Familia de productos REDUCCION DE P.V.C. ABOSINADA S/AMERICANO - METRICO. Medidas disponibles: ( 12\" a 10\" ), ( 12\" a 6\" )."
  },
  {
    "id": "p-0656",
    "name": "REDUCCION DE P.V.C. ABOSINADA S/METRICO",
    "category": "alcantarillado",
    "icon": "drain",
    "price": "",
    "unit": "",
    "desc": "Familia de productos REDUCCION DE P.V.C. ABOSINADA S/METRICO. Medidas disponibles: ( 12\" a 6\" ), ( 12\" a 8\" ), (18\" A 14\")."
  },
  {
    "id": "p-0657",
    "name": "REDUCCION DE P.V.C. ALC",
    "category": "fittings",
    "icon": "pipe",
    "price": "",
    "unit": "",
    "desc": "Familia de productos REDUCCION DE P.V.C. ALC. Medidas disponibles: ( 10\" x 4\" ), ( 10\" x 6\" ), ( 10\" x 8\" ), ( 12\" x 10\" ), ( 12\" x 4\" ), ( 12\" x 6\" ), ( 12\" x 8\" ), ( 6\" x 4\" ), ( 8\" x 4\" ), ( 8\" x 6\" )."
  },
  {
    "id": "p-0658",
    "name": "REDUCCION DE P.V.C. BUSHING C-80",
    "category": "fittings",
    "icon": "pipe",
    "price": "",
    "unit": "",
    "desc": "Familia de productos REDUCCION DE P.V.C. BUSHING C-80. Medidas disponibles: ( 21/2\" X 11/4\"), (2\"X11/4\")."
  },
  {
    "id": "p-0659",
    "name": "REDUCCION DE P.V.C. CAMP. METRICA E INGLES",
    "category": "fittings",
    "icon": "pipe",
    "price": "",
    "unit": "",
    "desc": "Familia de productos REDUCCION DE P.V.C. CAMP. METRICA E INGLES. Medidas disponibles: (100 X 2\"), (100 X 2.1/2\")."
  },
  {
    "id": "p-0660",
    "name": "REDUCCION DE P.V.C. CAMP. METRICA METRICA",
    "category": "fittings",
    "icon": "pipe",
    "price": "",
    "unit": "",
    "desc": "Familia de productos REDUCCION DE P.V.C. CAMP. METRICA METRICA. Medidas disponibles: (160X 100)."
  },
  {
    "id": "p-0661",
    "name": "REDUCCION DE P.V.C. CAMP. S/ING",
    "category": "fittings",
    "icon": "pipe",
    "price": "",
    "unit": "",
    "desc": "Familia de productos REDUCCION DE P.V.C. CAMP. S/ING. Medidas disponibles: ( 2\" X 11/2\" ), ( 21/2\" a 2\" ), ( 3\" x 2\" ), ( 3\" x 21/2\" ), ( 4\" x 2\" ), ( 4\" x 21/2\" ), ( 4\" x 3\" ), ( 6\" x 3\" ), ( 6\" x 4\" ), ( 8\" x 3\" ), ( 8\" x 6\" )."
  },
  {
    "id": "p-0662",
    "name": "REDUCCION DE P.V.C. CAMP. S/ING-MET",
    "category": "fittings",
    "icon": "pipe",
    "price": "",
    "unit": "",
    "desc": "Familia de productos REDUCCION DE P.V.C. CAMP. S/ING-MET. Medidas disponibles: ( 8\" x 6\" )."
  },
  {
    "id": "p-0663",
    "name": "REDUCCION DE P.V.C. CAMP. S/INGLES",
    "category": "fittings",
    "icon": "pipe",
    "price": "",
    "unit": "",
    "desc": "Familia de productos REDUCCION DE P.V.C. CAMP. S/INGLES. Medidas disponibles: ( 8\" x 4\" )."
  },
  {
    "id": "p-0664",
    "name": "REDUCCION DE P.V.C. CAMP. S/MET-ING",
    "category": "fittings",
    "icon": "pipe",
    "price": "",
    "unit": "",
    "desc": "Familia de productos REDUCCION DE P.V.C. CAMP. S/MET-ING. Medidas disponibles: ( 4\" a 2\" ), ( 6\" x 21/2\" )."
  },
  {
    "id": "p-0665",
    "name": "REDUCCION DE P.V.C. CAMP. S/METRICO",
    "category": "alcantarillado",
    "icon": "drain",
    "price": "",
    "unit": "",
    "desc": "Familia de productos REDUCCION DE P.V.C. CAMP. S/METRICO. Medidas disponibles: ( 20\" x 16\" ), ( 20\" x 18\" ), ( 20\" x 8\" ), ( 24\" x 10\" ), ( 24\" x 16\" ), ( 24\" x 18\" ), ( 24\" x 20\" )."
  },
  {
    "id": "p-0666",
    "name": "REDUCCION DE P.V.C. DE 10\"P.I.P. X 6\"MET.CEM/CAMP",
    "category": "fittings",
    "icon": "pipe",
    "price": "",
    "unit": "",
    "desc": "Familia de productos REDUCCION DE P.V.C. DE 10\"P.I.P. X 6\"MET.CEM/CAMP."
  },
  {
    "id": "p-0667",
    "name": "REDUCCION DE P.V.C. DE 450mm. a 315mm. CEM",
    "category": "fittings",
    "icon": "pipe",
    "price": "",
    "unit": "",
    "desc": "Familia de productos REDUCCION DE P.V.C. DE 450mm. a 315mm. CEM."
  },
  {
    "id": "p-0668",
    "name": "REDUCCION DE P.V.C. DE CAMPANA S/AMERICANO - METRICO",
    "category": "fittings",
    "icon": "pipe",
    "price": "",
    "unit": "",
    "desc": "Familia de productos REDUCCION DE P.V.C. DE CAMPANA S/AMERICANO - METRICO. Medidas disponibles: ( 12\" a 10\" )."
  },
  {
    "id": "p-0669",
    "name": "REDUCCION DE P.V.C. P/CEM",
    "category": "fittings",
    "icon": "pipe",
    "price": "",
    "unit": "",
    "desc": "Familia de productos REDUCCION DE P.V.C. P/CEM. Medidas disponibles: (14\" X 10\")."
  },
  {
    "id": "p-0670",
    "name": "REDUCCION DE P.V.C. PIP-MET CEMENTAR",
    "category": "fittings",
    "icon": "pipe",
    "price": "",
    "unit": "",
    "desc": "Familia de productos REDUCCION DE P.V.C. PIP-MET CEMENTAR. Medidas disponibles: (15\" X 14\")."
  },
  {
    "id": "p-0671",
    "name": "REDUCCION DE P.V.C. S/MET",
    "category": "fittings",
    "icon": "pipe",
    "price": "",
    "unit": "",
    "desc": "Familia de productos REDUCCION DE P.V.C. S/MET. Medidas disponibles: (30\" X 24\")."
  },
  {
    "id": "p-0672",
    "name": "REDUCCION DE P.V.C. S/METRICO ABOSINADA",
    "category": "alcantarillado",
    "icon": "drain",
    "price": "",
    "unit": "",
    "desc": "Familia de productos REDUCCION DE P.V.C. S/METRICO ABOSINADA. Medidas disponibles: ( 10\" a 6\" ), ( 14\" a 10\" ), ( 16\" a 12\" ), (16\"X10\")."
  },
  {
    "id": "p-0673",
    "name": "REDUCCION DE P.V.C. SANIT. ANGER",
    "category": "tuberia",
    "icon": "pipe",
    "price": "",
    "unit": "",
    "desc": "Familia de productos REDUCCION DE P.V.C. SANIT. ANGER. Medidas disponibles: ( 2\" a 11/2\" ), ( 3\" X 11/2\" ), ( 3\" x 2\" ), ( 4\" x 2\" ), ( 4\" x 3\" ), ( 6\" x 4\" )."
  },
  {
    "id": "p-0674",
    "name": "REDUCCION DE P.V.C. SIETEMA AMERICANO ABOSINADA",
    "category": "fittings",
    "icon": "pipe",
    "price": "",
    "unit": "",
    "desc": "Familia de productos REDUCCION DE P.V.C. SIETEMA AMERICANO ABOSINADA. Medidas disponibles: ( 8\" a 6\" )."
  },
  {
    "id": "p-0675",
    "name": "REDUCCION DE P.V.C. SIST. AMERICANO-METRICO ABOCINADA",
    "category": "fittings",
    "icon": "pipe",
    "price": "",
    "unit": "",
    "desc": "Familia de productos REDUCCION DE P.V.C. SIST. AMERICANO-METRICO ABOCINADA. Medidas disponibles: (15\" a 12\")."
  },
  {
    "id": "p-0676",
    "name": "REDUCCION DE P.V.C. SISTEMA AMERICANO ABOSINADA",
    "category": "fittings",
    "icon": "pipe",
    "price": "",
    "unit": "",
    "desc": "Familia de productos REDUCCION DE P.V.C. SISTEMA AMERICANO ABOSINADA. Medidas disponibles: ( 15\" a 8\" )."
  },
  {
    "id": "p-0677",
    "name": "REDUCCION DE PVC ESPIGA-CAMPANA DE 6 X 4 S/I",
    "category": "fittings",
    "icon": "pipe",
    "price": "",
    "unit": "",
    "desc": "Familia de productos REDUCCION DE PVC ESPIGA-CAMPANA DE 6 X 4 S/I."
  },
  {
    "id": "p-0678",
    "name": "REDUCCION EN ACERO SOLDABLE",
    "category": "fittings",
    "icon": "pipe",
    "price": "",
    "unit": "",
    "desc": "Familia de productos REDUCCION EN ACERO SOLDABLE. Medidas disponibles: ( 10\" a 4\" ), ( 10\" a 6\" )."
  },
  {
    "id": "p-0679",
    "name": "REDUCCION EN ACERO SOLDALE",
    "category": "fittings",
    "icon": "pipe",
    "price": "",
    "unit": "",
    "desc": "Familia de productos REDUCCION EN ACERO SOLDALE. Medidas disponibles: ( 6\" a 4\" )."
  },
  {
    "id": "p-0680",
    "name": "REDUCCION EN FO.FO. BRIDADA",
    "category": "fittings",
    "icon": "bolt",
    "price": "",
    "unit": "",
    "desc": "Familia de productos REDUCCION EN FO.FO. BRIDADA. Medidas disponibles: ( 10\" x 3\" ), ( 10\" x 4\" ), ( 10\" x 6\" ), ( 10\" x 8\" ), ( 12\" X 8\" ), ( 12\" x 10\" ), ( 12\" x 4\" ), ( 12\" x 6\" ), ( 14\" X 8\" ), ( 16\" X 10\" ), ( 16\" X 12\" ), ( 16\" X 14\" ), ( 16\" X 6\" ), ( 16\" X 8\" ), ( 21/2\" x 2\" ), ( 24\" x 18\" ), ( 24\" x 20\" ), ( 3\" x 2\" ), ( 3\" x 21/2\" ), ( 4\" x 2\" ), ( 4\" x 21/2\" ), ( 4\" x 3\" ), ( 6\" X 4\" ), ( 6\" x 2\" ), ( 6\" x 21/2\" ), ( 6\" x 3\" ), ( 8\" x 21/2\" ), ( 8\" x 3\" ), ( 8\" x 4\" ), ( 8\" x 6\" ), (14 X 12\"), (14 X 4\"), (20\" X 10\"), (20\" X 12\"), (20\" X 14\"), (20\" X 16\"), (20\" X 18\"), (20\" X 6\")."
  },
  {
    "id": "p-0681",
    "name": "REDUCCION EN FOFO BRIDADA",
    "category": "fittings",
    "icon": "bolt",
    "price": "",
    "unit": "",
    "desc": "Familia de productos REDUCCION EN FOFO BRIDADA. Medidas disponibles: (14\" X 6\"), (18\" X 12\"), 18\" X 8\"."
  },
  {
    "id": "p-0682",
    "name": "REDUCCION EN FOFO. BRIDADA",
    "category": "fittings",
    "icon": "bolt",
    "price": "",
    "unit": "",
    "desc": "Familia de productos REDUCCION EN FOFO. BRIDADA. Medidas disponibles: (14\" X 10\"), (14\" X 12\")."
  },
  {
    "id": "p-0683",
    "name": "REDUCCION EN P.V.C. ABOCINADA IPS - PIP",
    "category": "fittings",
    "icon": "pipe",
    "price": "",
    "unit": "",
    "desc": "Familia de productos REDUCCION EN P.V.C. ABOCINADA IPS - PIP. Medidas disponibles: ( 8\" X 6\" )."
  },
  {
    "id": "p-0684",
    "name": "REDUCCION EN P.V.C. ABOCINADA PIP",
    "category": "fittings",
    "icon": "pipe",
    "price": "",
    "unit": "",
    "desc": "Familia de productos REDUCCION EN P.V.C. ABOCINADA PIP. Medidas disponibles: (10 a 8)."
  },
  {
    "id": "p-0685",
    "name": "REDUCCION EN P.V.C. ABOCINADA PIP-ING",
    "category": "fittings",
    "icon": "pipe",
    "price": "",
    "unit": "",
    "desc": "Familia de productos REDUCCION EN P.V.C. ABOCINADA PIP-ING. Medidas disponibles: (6 A 4)."
  },
  {
    "id": "p-0686",
    "name": "REDUCCION EN P.V.C. MET-MET ABOCINADA",
    "category": "fittings",
    "icon": "pipe",
    "price": "",
    "unit": "",
    "desc": "Familia de productos REDUCCION EN P.V.C. MET-MET ABOCINADA. Medidas disponibles: (10A8)."
  },
  {
    "id": "p-0687",
    "name": "REDUCCION EN P.V.C. S/ING-MET. ABOSINADA",
    "category": "fittings",
    "icon": "pipe",
    "price": "",
    "unit": "",
    "desc": "Familia de productos REDUCCION EN P.V.C. S/ING-MET. ABOSINADA. Medidas disponibles: ( 8\" a 6\" )."
  },
  {
    "id": "p-0688",
    "name": "REDUCCION EN P.V.C. S/INGLES ABOCINADA",
    "category": "fittings",
    "icon": "pipe",
    "price": "",
    "unit": "",
    "desc": "Familia de productos REDUCCION EN P.V.C. S/INGLES ABOCINADA. Medidas disponibles: ( 8\"X6\")."
  },
  {
    "id": "p-0689",
    "name": "REDUCCION EN P.V.C. S/INGLES ABOSINADA",
    "category": "fittings",
    "icon": "pipe",
    "price": "",
    "unit": "",
    "desc": "Familia de productos REDUCCION EN P.V.C. S/INGLES ABOSINADA. Medidas disponibles: ( 4\" a 3\" ), ( 8\" A 4\" )."
  },
  {
    "id": "p-0690",
    "name": "REDUCCION EN P.V.C. S/MET ABOSINADA",
    "category": "fittings",
    "icon": "pipe",
    "price": "",
    "unit": "",
    "desc": "Familia de productos REDUCCION EN P.V.C. S/MET ABOSINADA. Medidas disponibles: ( 8\" A 4\" )."
  },
  {
    "id": "p-0691",
    "name": "REDUCCION EN P.V.C. S/MET-ING ABOCINADA",
    "category": "fittings",
    "icon": "pipe",
    "price": "",
    "unit": "",
    "desc": "Familia de productos REDUCCION EN P.V.C. S/MET-ING ABOCINADA. Medidas disponibles: (10\"a4\")."
  },
  {
    "id": "p-0692",
    "name": "REDUCCION EN P.V.C. S/METRICO ABOCINADA",
    "category": "alcantarillado",
    "icon": "drain",
    "price": "",
    "unit": "",
    "desc": "Familia de productos REDUCCION EN P.V.C. S/METRICO ABOCINADA. Medidas disponibles: ( 12\" a 10\" ), ( 12\" a 2\" ), ( 6\" a 2\" ), ( 6\" a 4\" ), ( 8\" a 2\" ), ( 8\" a 6\" )."
  },
  {
    "id": "p-0693",
    "name": "REDUCCION EN P.V.C. S/METRICO ABOSINADA",
    "category": "alcantarillado",
    "icon": "drain",
    "price": "",
    "unit": "",
    "desc": "Familia de productos REDUCCION EN P.V.C. S/METRICO ABOSINADA. Medidas disponibles: ( 6\" a 3\" )."
  },
  {
    "id": "p-0694",
    "name": "REDUCCION EN P.V.C. S/PIP-MET. ABOSINADA",
    "category": "fittings",
    "icon": "pipe",
    "price": "",
    "unit": "",
    "desc": "Familia de productos REDUCCION EN P.V.C. S/PIP-MET. ABOSINADA. Medidas disponibles: ( 10\" a 200mm)."
  },
  {
    "id": "p-0695",
    "name": "REDUCCION EN P.V.C. SISTEMA INGLES ABOCINADA",
    "category": "fittings",
    "icon": "pipe",
    "price": "",
    "unit": "",
    "desc": "Familia de productos REDUCCION EN P.V.C. SISTEMA INGLES ABOCINADA. Medidas disponibles: (10\"X8\")."
  },
  {
    "id": "p-0696",
    "name": "REDUCCION FO.FO. BRIDADA 630 X 200MM",
    "category": "fittings",
    "icon": "bolt",
    "price": "",
    "unit": "",
    "desc": "Familia de productos REDUCCION FO.FO. BRIDADA 630 X 200MM. Medidas disponibles: (24\" X 8\")."
  },
  {
    "id": "p-0697",
    "name": "REDUCCION Fo.Fo. BRIDADA",
    "category": "fittings",
    "icon": "bolt",
    "price": "",
    "unit": "",
    "desc": "Familia de productos REDUCCION Fo.Fo. BRIDADA. Medidas disponibles: (12\" X 3\")."
  },
  {
    "id": "p-0698",
    "name": "REDUCCION P.V.C. ABOCINADA HIDRAULICA",
    "category": "fittings",
    "icon": "pipe",
    "price": "",
    "unit": "",
    "desc": "Familia de productos REDUCCION P.V.C. ABOCINADA HIDRAULICA. Medidas disponibles: (15\" X 14\")."
  },
  {
    "id": "p-0699",
    "name": "REDUCCION P.V.C. ABOCINADO SISTEMA METRICO",
    "category": "alcantarillado",
    "icon": "drain",
    "price": "",
    "unit": "",
    "desc": "Familia de productos REDUCCION P.V.C. ABOCINADO SISTEMA METRICO. Medidas disponibles: (14 A 12\")."
  },
  {
    "id": "p-0700",
    "name": "REDUCCION P.V.C. TIPO CAMPANA CEMENTAR C-40",
    "category": "fittings",
    "icon": "pipe",
    "price": "",
    "unit": "",
    "desc": "Familia de productos REDUCCION P.V.C. TIPO CAMPANA CEMENTAR C-40. Medidas disponibles: (8 X 2\")."
  },
  {
    "id": "p-0701",
    "name": "REDUCCION PPR TER-FUS",
    "category": "fittings",
    "icon": "pipe",
    "price": "",
    "unit": "",
    "desc": "Familia de productos REDUCCION PPR TER-FUS. Medidas disponibles: ( 1\" X 1/2\"), ( 1\" X 3/4\"), ( 11/2\" X 1\"), ( 11/2\" X 11/4\"), ( 11/4\" X 1\"), ( 3/4\" X 1/2\")."
  },
  {
    "id": "p-0702",
    "name": "REDUCCION SANITARIA DE P.V.C",
    "category": "fittings",
    "icon": "pipe",
    "price": "",
    "unit": "",
    "desc": "Familia de productos REDUCCION SANITARIA DE P.V.C. Medidas disponibles: ( 4\" a 2\" ), ( 6\" a 4\" ), (3\" X 2\"), (4\" A 3\")."
  },
  {
    "id": "p-0703",
    "name": "REDUCCION SANITARIA DE P.V.C. CE",
    "category": "fittings",
    "icon": "pipe",
    "price": "",
    "unit": "",
    "desc": "Familia de productos REDUCCION SANITARIA DE P.V.C. CE. Medidas disponibles: (2 a 11/2)."
  },
  {
    "id": "p-0704",
    "name": "REDUCCION SANITARIA DE P.V.C. CEMENTAR",
    "category": "fittings",
    "icon": "pipe",
    "price": "",
    "unit": "",
    "desc": "Familia de productos REDUCCION SANITARIA DE P.V.C. CEMENTAR. Medidas disponibles: (8\" X 6\")."
  },
  {
    "id": "p-0705",
    "name": "REDUCCION SANITARIA DE PVC CEM-4X3",
    "category": "fittings",
    "icon": "pipe",
    "price": "",
    "unit": "",
    "desc": "Familia de productos REDUCCION SANITARIA DE PVC CEM-4X3."
  },
  {
    "id": "p-0706",
    "name": "REGISTRO TELESCOPICO EN FO.FO. DE 61 A 92 cm",
    "category": "fittings",
    "icon": "pipe",
    "price": "",
    "unit": "",
    "desc": "Familia de productos REGISTRO TELESCOPICO EN FO.FO. DE 61 A 92 cm."
  },
  {
    "id": "p-0707",
    "name": "REGISTRO TELESCOPICO EN FO.FO. DE 92 A 122 cm",
    "category": "fittings",
    "icon": "pipe",
    "price": "",
    "unit": "",
    "desc": "Familia de productos REGISTRO TELESCOPICO EN FO.FO. DE 92 A 122 cm."
  },
  {
    "id": "p-0708",
    "name": "REJILLA CON BISAGRA EN FO.FO",
    "category": "fittings",
    "icon": "pipe",
    "price": "",
    "unit": "",
    "desc": "Familia de productos REJILLA CON BISAGRA EN FO.FO. Medidas disponibles: ( 40cm x 60cm )."
  },
  {
    "id": "p-0709",
    "name": "REJILLA CON BISAGRA EN FO.FO. PESADA",
    "category": "fittings",
    "icon": "pipe",
    "price": "",
    "unit": "",
    "desc": "Familia de productos REJILLA CON BISAGRA EN FO.FO. PESADA. Medidas disponibles: ( 40cm x 60cm )."
  },
  {
    "id": "p-0710",
    "name": "REJILLA CON BISAGRA EN P.A.D. 40X60",
    "category": "fittings",
    "icon": "pipe",
    "price": "",
    "unit": "",
    "desc": "Familia de productos REJILLA CON BISAGRA EN P.A.D. 40X60."
  },
  {
    "id": "p-0711",
    "name": "REJILLA CON BRISAGRA EN FO.FO. PESADA",
    "category": "fittings",
    "icon": "pipe",
    "price": "",
    "unit": "",
    "desc": "Familia de productos REJILLA CON BRISAGRA EN FO.FO. PESADA. Medidas disponibles: ( 50cm. x 50cm. )."
  },
  {
    "id": "p-0712",
    "name": "REJILLA CROMADA STD",
    "category": "fittings",
    "icon": "pipe",
    "price": "",
    "unit": "",
    "desc": "Familia de productos REJILLA CROMADA STD."
  },
  {
    "id": "p-0713",
    "name": "RONDANA PLANA",
    "category": "fittings",
    "icon": "pipe",
    "price": "",
    "unit": "",
    "desc": "Familia de productos RONDANA PLANA. Medidas disponibles: (1/2\")."
  },
  {
    "id": "p-0714",
    "name": "RX ADAP SAN GAL ESPIGA110-110MM",
    "category": "fittings",
    "icon": "pipe",
    "price": "",
    "unit": "",
    "desc": "Familia de productos RX ADAP SAN GAL ESPIGA110-110MM."
  },
  {
    "id": "p-0715",
    "name": "SACABOCADOS PARA TUBO NOVAFORT",
    "category": "tuberia",
    "icon": "pipe",
    "price": "",
    "unit": "",
    "desc": "Familia de productos SACABOCADOS PARA TUBO NOVAFORT. Medidas disponibles: ( 8\" x 4\" )."
  },
  {
    "id": "p-0716",
    "name": "SERVICIOS ADMINISTRATIVOS",
    "category": "fittings",
    "icon": "pipe",
    "price": "",
    "unit": "",
    "desc": "Familia de productos SERVICIOS ADMINISTRATIVOS."
  },
  {
    "id": "p-0717",
    "name": "SERVICIOS DE ENTREGA DE MERCANCIA",
    "category": "fittings",
    "icon": "pipe",
    "price": "",
    "unit": "",
    "desc": "Familia de productos SERVICIOS DE ENTREGA DE MERCANCIA."
  },
  {
    "id": "p-0718",
    "name": "SILETA HID. DE P.V.C. S/MET-ING",
    "category": "fittings",
    "icon": "pipe",
    "price": "",
    "unit": "",
    "desc": "Familia de productos SILETA HID. DE P.V.C. S/MET-ING. Medidas disponibles: ( 10\" x 1\" )."
  },
  {
    "id": "p-0719",
    "name": "SILLETA CON CASQUILLO P/NOVAFORT",
    "category": "alcantarillado",
    "icon": "drain",
    "price": "",
    "unit": "",
    "desc": "Familia de productos SILLETA CON CASQUILLO P/NOVAFORT. Medidas disponibles: ( 4\" )."
  },
  {
    "id": "p-0720",
    "name": "SILLETA CON CASQUILLO PARA NOVAFORT",
    "category": "alcantarillado",
    "icon": "drain",
    "price": "",
    "unit": "",
    "desc": "Familia de productos SILLETA CON CASQUILLO PARA NOVAFORT. Medidas disponibles: ( 6\" )."
  },
  {
    "id": "p-0721",
    "name": "SILLETA DE P.V.C. ALCANTARILLADO",
    "category": "alcantarillado",
    "icon": "drain",
    "price": "",
    "unit": "",
    "desc": "Familia de productos SILLETA DE P.V.C. ALCANTARILLADO. Medidas disponibles: ( 10\" x 4\" ), ( 10\" x 6\" ), ( 10\" x 8\" ), ( 12\" x 10\" ), ( 12\" x 6\" ), ( 12\" x 8\" ), ( 16\" a 4\" ), ( 18\" a 4\" ), ( 18\" a 6\" ), ( 6\" x 4\" ), ( 6\" x 6\" ), ( 8\" x 4\" ), ( 8\" x 6\" ), ( 8\" x 8\" ), (12\" X 4\")."
  },
  {
    "id": "p-0722",
    "name": "SILLETA DE P.V.C. EN P.A.D",
    "category": "alcantarillado",
    "icon": "drain",
    "price": "",
    "unit": "",
    "desc": "Familia de productos SILLETA DE P.V.C. EN P.A.D. Medidas disponibles: ( 8\" x 4\" )."
  },
  {
    "id": "p-0723",
    "name": "SILLETA DE P.V.C. NOVAFORT",
    "category": "alcantarillado",
    "icon": "drain",
    "price": "",
    "unit": "",
    "desc": "Familia de productos SILLETA DE P.V.C. NOVAFORT. Medidas disponibles: (8 A 4)."
  },
  {
    "id": "p-0724",
    "name": "SILLETA DE P.V.C. NOVAFORT BI/C",
    "category": "alcantarillado",
    "icon": "drain",
    "price": "",
    "unit": "",
    "desc": "Familia de productos SILLETA DE P.V.C. NOVAFORT BI/C. Medidas disponibles: ( 8\" x 6\" )."
  },
  {
    "id": "p-0725",
    "name": "SILLETA DE PVC ALCANTARILLADA",
    "category": "alcantarillado",
    "icon": "drain",
    "price": "",
    "unit": "",
    "desc": "Familia de productos SILLETA DE PVC ALCANTARILLADA. Medidas disponibles: (14\" X 6\")."
  },
  {
    "id": "p-0726",
    "name": "SILLETA HID DE P.V.C. S/MET-IMG",
    "category": "alcantarillado",
    "icon": "drain",
    "price": "",
    "unit": "",
    "desc": "Familia de productos SILLETA HID DE P.V.C. S/MET-IMG. Medidas disponibles: ( 20\" x 3\" )."
  },
  {
    "id": "p-0727",
    "name": "SILLETA HID. DE P.V.C",
    "category": "alcantarillado",
    "icon": "drain",
    "price": "",
    "unit": "",
    "desc": "Familia de productos SILLETA HID. DE P.V.C. Medidas disponibles: ( 14\" x 4\" )."
  },
  {
    "id": "p-0728",
    "name": "SILLETA HID. DE P.V.C. S/ ING",
    "category": "alcantarillado",
    "icon": "drain",
    "price": "",
    "unit": "",
    "desc": "Familia de productos SILLETA HID. DE P.V.C. S/ ING. Medidas disponibles: (6 X 6)."
  },
  {
    "id": "p-0729",
    "name": "SILLETA HID. DE P.V.C. S/ INGLES",
    "category": "alcantarillado",
    "icon": "drain",
    "price": "",
    "unit": "",
    "desc": "Familia de productos SILLETA HID. DE P.V.C. S/ INGLES. Medidas disponibles: (3\"X3\")."
  },
  {
    "id": "p-0730",
    "name": "SILLETA HID. DE P.V.C. S/ING",
    "category": "alcantarillado",
    "icon": "drain",
    "price": "",
    "unit": "",
    "desc": "Familia de productos SILLETA HID. DE P.V.C. S/ING. Medidas disponibles: (4\"X3\")."
  },
  {
    "id": "p-0731",
    "name": "SILLETA HID. DE P.V.C. S/INGLES",
    "category": "alcantarillado",
    "icon": "drain",
    "price": "",
    "unit": "",
    "desc": "Familia de productos SILLETA HID. DE P.V.C. S/INGLES. Medidas disponibles: ( 3\" x 2\" ), ( 4\" x 11/4\" ), ( 4\" x 2\" ), ( 4\" x 4\" ), ( 6\" x 3\" ), (3\" X 3/4\")."
  },
  {
    "id": "p-0732",
    "name": "SILLETA HID. DE P.V.C. S/MET",
    "category": "alcantarillado",
    "icon": "drain",
    "price": "",
    "unit": "",
    "desc": "Familia de productos SILLETA HID. DE P.V.C. S/MET. Medidas disponibles: ( 18\" x 14\" ), (10\" X 6\")."
  },
  {
    "id": "p-0733",
    "name": "SILLETA HID. DE P.V.C. S/MET-ING",
    "category": "alcantarillado",
    "icon": "drain",
    "price": "",
    "unit": "",
    "desc": "Familia de productos SILLETA HID. DE P.V.C. S/MET-ING. Medidas disponibles: ( 10\" X 3\"), ( 10\" x 2\" ), ( 12\" x 2\" ), ( 12\" x 3\" ), ( 12\" x 4\" ), ( 16\" a 2\" ), ( 16\" x 1\" ), ( 16\" x 4\" ), ( 18\" x 1 1/2\" ), ( 18\" x 2\" ), ( 24\" x 2\" ), ( 6\" x 1 1/2\" ), ( 6\" x 2\" ), ( 6\" x 3\" ), ( 6\" x 4\" ), ( 8\" a 3\" ), ( 8\" x 1/2\" ), ( 8\" x 11/2\" ), ( 8\" x 11/4\" ), ( 8\" x 2\" ), ( 8\" x 4\" ), (10 X 4\"), (10\"X21/2\"), (12 X 1), (14\"X2\"), (14\"X3\"), (6 X 3/4\" )."
  },
  {
    "id": "p-0734",
    "name": "SILLETA HID. DE P.V.C. S/METRICO",
    "category": "alcantarillado",
    "icon": "drain",
    "price": "",
    "unit": "",
    "desc": "Familia de productos SILLETA HID. DE P.V.C. S/METRICO. Medidas disponibles: ( 10\" x 10\" ), ( 12\" x 12\" ), ( 8\" x 6\" )."
  },
  {
    "id": "p-0735",
    "name": "SILLETA HID. DE P.V.C. S/PIP-ING",
    "category": "alcantarillado",
    "icon": "drain",
    "price": "",
    "unit": "",
    "desc": "Familia de productos SILLETA HID. DE P.V.C. S/PIP-ING. Medidas disponibles: ( 8\" x 4\" )."
  },
  {
    "id": "p-0736",
    "name": "SILLETA HID. DE P.V.C. SMET-ING",
    "category": "alcantarillado",
    "icon": "drain",
    "price": "",
    "unit": "",
    "desc": "Familia de productos SILLETA HID. DE P.V.C. SMET-ING. Medidas disponibles: ( 8\" x 1\" )."
  },
  {
    "id": "p-0737",
    "name": "SILLETA HID. DE PVC",
    "category": "alcantarillado",
    "icon": "drain",
    "price": "",
    "unit": "",
    "desc": "Familia de productos SILLETA HID. DE PVC. Medidas disponibles: (10\" X 11/2\"), (12\" X 11/2\")."
  },
  {
    "id": "p-0738",
    "name": "SILLETA HID. DE PVC S/ MET",
    "category": "alcantarillado",
    "icon": "drain",
    "price": "",
    "unit": "",
    "desc": "Familia de productos SILLETA HID. DE PVC S/ MET. Medidas disponibles: (8 X 8)."
  },
  {
    "id": "p-0739",
    "name": "SILLETA HID. DE PVC S/MET",
    "category": "alcantarillado",
    "icon": "drain",
    "price": "",
    "unit": "",
    "desc": "Familia de productos SILLETA HID. DE PVC S/MET. Medidas disponibles: (14\" X 8\"), (16 X 12)."
  },
  {
    "id": "p-0740",
    "name": "SILLETA HID. DE PVC S/MET-ING",
    "category": "alcantarillado",
    "icon": "drain",
    "price": "",
    "unit": "",
    "desc": "Familia de productos SILLETA HID. DE PVC S/MET-ING. Medidas disponibles: (16\" a 3\")."
  },
  {
    "id": "p-0741",
    "name": "SILLETA HID. DE PVC S/PIP-ING",
    "category": "alcantarillado",
    "icon": "drain",
    "price": "",
    "unit": "",
    "desc": "Familia de productos SILLETA HID. DE PVC S/PIP-ING. Medidas disponibles: (15\" X 3\")."
  },
  {
    "id": "p-0742",
    "name": "SILLETA HID.DE P.V.C. S/MET-ING",
    "category": "alcantarillado",
    "icon": "drain",
    "price": "",
    "unit": "",
    "desc": "Familia de productos SILLETA HID.DE P.V.C. S/MET-ING. Medidas disponibles: (15\"A 2\")."
  },
  {
    "id": "p-0743",
    "name": "SILLETA HIDRAULICA DE P.V.C. S/AME-MET",
    "category": "alcantarillado",
    "icon": "drain",
    "price": "",
    "unit": "",
    "desc": "Familia de productos SILLETA HIDRAULICA DE P.V.C. S/AME-MET. Medidas disponibles: (15\" X 6\" )."
  },
  {
    "id": "p-0744",
    "name": "SOLDADURA PARA P.V.C. EN BARILLA",
    "category": "fittings",
    "icon": "pipe",
    "price": "",
    "unit": "",
    "desc": "Familia de productos SOLDADURA PARA P.V.C. EN BARILLA."
  },
  {
    "id": "p-0745",
    "name": "SUJETADOR NEGRO PARA MANGUERA DE POLIETILENO",
    "category": "fittings",
    "icon": "pipe",
    "price": "",
    "unit": "",
    "desc": "Familia de productos SUJETADOR NEGRO PARA MANGUERA DE POLIETILENO. Medidas disponibles: ( 1/2\" )."
  },
  {
    "id": "p-0746",
    "name": "SUMINISTRO DE PIEZAS FIERRO FUNDIDO 4\" A 12\"",
    "category": "fittings",
    "icon": "pipe",
    "price": "",
    "unit": "",
    "desc": "Familia de productos SUMINISTRO DE PIEZAS FIERRO FUNDIDO 4\" A 12\"."
  },
  {
    "id": "p-0747",
    "name": "TAPA C.P.V.C. CEDULA 80 ROSCA HEMBRA",
    "category": "fittings",
    "icon": "pipe",
    "price": "",
    "unit": "",
    "desc": "Familia de productos TAPA C.P.V.C. CEDULA 80 ROSCA HEMBRA. Medidas disponibles: ( 2\" )."
  },
  {
    "id": "p-0748",
    "name": "TAPA CEMENTAR S-25",
    "category": "fittings",
    "icon": "pipe",
    "price": "",
    "unit": "",
    "desc": "Familia de productos TAPA CEMENTAR S-25. Medidas disponibles: (4)."
  },
  {
    "id": "p-0749",
    "name": "TAPA CIEGA FO.FO. PARA BRIDA 600MM",
    "category": "fittings",
    "icon": "bolt",
    "price": "",
    "unit": "",
    "desc": "Familia de productos TAPA CIEGA FO.FO. PARA BRIDA 600MM. Medidas disponibles: (24\")."
  },
  {
    "id": "p-0750",
    "name": "TAPA CIEGA PARA BRIDA EN FO.FO",
    "category": "fittings",
    "icon": "bolt",
    "price": "",
    "unit": "",
    "desc": "Familia de productos TAPA CIEGA PARA BRIDA EN FO.FO. Medidas disponibles: ( 10\" ), ( 12\" ), ( 14\" ), ( 2\" ), ( 20\"), ( 21/2\" ), ( 3\" ), ( 4\" ), ( 6\" ), ( 8\" ), (16\")."
  },
  {
    "id": "p-0751",
    "name": "TAPA CIEGA PARA BRIDA EN P.V.C. CED.80",
    "category": "fittings",
    "icon": "bolt",
    "price": "",
    "unit": "",
    "desc": "Familia de productos TAPA CIEGA PARA BRIDA EN P.V.C. CED.80. Medidas disponibles: ( 8\" )."
  },
  {
    "id": "p-0752",
    "name": "TAPA DE C.P.V.C. CED80 PARA CEMENTAR",
    "category": "fittings",
    "icon": "pipe",
    "price": "",
    "unit": "",
    "desc": "Familia de productos TAPA DE C.P.V.C. CED80 PARA CEMENTAR. Medidas disponibles: ( 2\" )."
  },
  {
    "id": "p-0753",
    "name": "TAPA DE C.P.V.C. PARA CEMENTAR",
    "category": "fittings",
    "icon": "pipe",
    "price": "",
    "unit": "",
    "desc": "Familia de productos TAPA DE C.P.V.C. PARA CEMENTAR. Medidas disponibles: ( 1/2\" ), ( 3/4\" )."
  },
  {
    "id": "p-0754",
    "name": "TAPA DE P.V.C. EN S-25 INSERCION",
    "category": "fittings",
    "icon": "pipe",
    "price": "",
    "unit": "",
    "desc": "Familia de productos TAPA DE P.V.C. EN S-25 INSERCION. Medidas disponibles: ( 6\" ), (4\"), (8\")."
  },
  {
    "id": "p-0755",
    "name": "TAPA DE P.V.C. INSERCION SANIT",
    "category": "tuberia",
    "icon": "pipe",
    "price": "",
    "unit": "",
    "desc": "Familia de productos TAPA DE P.V.C. INSERCION SANIT. Medidas disponibles: ( 11/2\" ), ( 2\" ), ( 3\" ), ( 4\" ), ( 6\" ), ( 8\" )."
  },
  {
    "id": "p-0756",
    "name": "TAPA DE P.V.C. P/CEMENTAR EN CED-80",
    "category": "fittings",
    "icon": "pipe",
    "price": "",
    "unit": "",
    "desc": "Familia de productos TAPA DE P.V.C. P/CEMENTAR EN CED-80. Medidas disponibles: ( 6\" )."
  },
  {
    "id": "p-0757",
    "name": "TAPA DE P.V.C. P/CEMENTAR EN CED.40",
    "category": "fittings",
    "icon": "pipe",
    "price": "",
    "unit": "",
    "desc": "Familia de productos TAPA DE P.V.C. P/CEMENTAR EN CED.40. Medidas disponibles: ( 2\" ), ( 21/2\" ), ( 3\" ), ( 4\" ), ( 6\" ), ( 8\" ), (10)."
  },
  {
    "id": "p-0758",
    "name": "TAPA DE P.V.C. P/CEMENTAR EN CED.80",
    "category": "fittings",
    "icon": "pipe",
    "price": "",
    "unit": "",
    "desc": "Familia de productos TAPA DE P.V.C. P/CEMENTAR EN CED.80. Medidas disponibles: ( 1\" ), ( 1/2\" ), ( 10\" ), ( 11/2\" ), ( 2\" ), ( 3\" ), ( 4\" ), ( 8\" )."
  },
  {
    "id": "p-0759",
    "name": "TAPA DE P.V.C. P/CEMENTAR SISTEMA AMERICANO",
    "category": "fittings",
    "icon": "pipe",
    "price": "",
    "unit": "",
    "desc": "Familia de productos TAPA DE P.V.C. P/CEMENTAR SISTEMA AMERICANO. Medidas disponibles: (6\")."
  },
  {
    "id": "p-0760",
    "name": "TAPA DE P.V.C. P/CEMENTAR SISTEMA INGLES",
    "category": "fittings",
    "icon": "pipe",
    "price": "",
    "unit": "",
    "desc": "Familia de productos TAPA DE P.V.C. P/CEMENTAR SISTEMA INGLES. Medidas disponibles: (6\")."
  },
  {
    "id": "p-0761",
    "name": "TAPA DE P.V.C. PARA CEMENTAR",
    "category": "fittings",
    "icon": "pipe",
    "price": "",
    "unit": "",
    "desc": "Familia de productos TAPA DE P.V.C. PARA CEMENTAR. Medidas disponibles: (20\")."
  },
  {
    "id": "p-0762",
    "name": "TAPA DE P.V.C. PARA CEMENTAR EN CED. 80",
    "category": "fittings",
    "icon": "pipe",
    "price": "",
    "unit": "",
    "desc": "Familia de productos TAPA DE P.V.C. PARA CEMENTAR EN CED. 80. Medidas disponibles: (3/4)."
  },
  {
    "id": "p-0763",
    "name": "TAPA DE P.V.C. PARA CEMENTAR EN CED.40",
    "category": "fittings",
    "icon": "pipe",
    "price": "",
    "unit": "",
    "desc": "Familia de productos TAPA DE P.V.C. PARA CEMENTAR EN CED.40. Medidas disponibles: ( 1\" ), ( 3/4\" ), (1/2\"), (11/2\"), (11/4\")."
  },
  {
    "id": "p-0764",
    "name": "TAPA DE P.V.C. PARA CEMENTAR EN S-25",
    "category": "fittings",
    "icon": "pipe",
    "price": "",
    "unit": "",
    "desc": "Familia de productos TAPA DE P.V.C. PARA CEMENTAR EN S-25. Medidas disponibles: ( 24\" ), ( 8\" )."
  },
  {
    "id": "p-0765",
    "name": "TAPA DE P.V.C. PARA CEMENTAR EN SISTEMA AMERICANO",
    "category": "fittings",
    "icon": "pipe",
    "price": "",
    "unit": "",
    "desc": "Familia de productos TAPA DE P.V.C. PARA CEMENTAR EN SISTEMA AMERICANO. Medidas disponibles: ( 8\" )."
  },
  {
    "id": "p-0766",
    "name": "TAPA DE P.V.C. PARA CEMENTAR EN SISTEMA METRICO",
    "category": "alcantarillado",
    "icon": "drain",
    "price": "",
    "unit": "",
    "desc": "Familia de productos TAPA DE P.V.C. PARA CEMENTAR EN SISTEMA METRICO. Medidas disponibles: ( 10\" ), ( 12\" ), ( 8\" ), (14\"), (6)."
  },
  {
    "id": "p-0767",
    "name": "TAPA DE P.V.C. PARA CEMENTAR S/METRICO",
    "category": "alcantarillado",
    "icon": "drain",
    "price": "",
    "unit": "",
    "desc": "Familia de productos TAPA DE P.V.C. PARA CEMENTAR S/METRICO. Medidas disponibles: ( 16\" ), ( 18\" )."
  },
  {
    "id": "p-0768",
    "name": "TAPA DE P.V.C. PARA CEMENTAR SISTEMA METRICO",
    "category": "alcantarillado",
    "icon": "drain",
    "price": "",
    "unit": "",
    "desc": "Familia de productos TAPA DE P.V.C. PARA CEMENTAR SISTEMA METRICO. Medidas disponibles: ( 24\" )."
  },
  {
    "id": "p-0769",
    "name": "TAPA DE P.V.C. ROSCADA C-80",
    "category": "fittings",
    "icon": "pipe",
    "price": "",
    "unit": "",
    "desc": "Familia de productos TAPA DE P.V.C. ROSCADA C-80. Medidas disponibles: (3\")."
  },
  {
    "id": "p-0770",
    "name": "TAPA DE P.V.C. ROSCADA CED-40",
    "category": "fittings",
    "icon": "pipe",
    "price": "",
    "unit": "",
    "desc": "Familia de productos TAPA DE P.V.C. ROSCADA CED-40. Medidas disponibles: ( 2\" ), ( 3\")."
  },
  {
    "id": "p-0771",
    "name": "TAPA DE P.V.C. ROSCADA CED.40",
    "category": "fittings",
    "icon": "pipe",
    "price": "",
    "unit": "",
    "desc": "Familia de productos TAPA DE P.V.C. ROSCADA CED.40. Medidas disponibles: ( 1\" ), ( 1/2\" ), ( 11/2\" ), ( 11/4\" ), ( 3/4\" ), ( 4\" )."
  },
  {
    "id": "p-0772",
    "name": "TAPA DE P.V.C. ROSCADA CED.80",
    "category": "fittings",
    "icon": "pipe",
    "price": "",
    "unit": "",
    "desc": "Familia de productos TAPA DE P.V.C. ROSCADA CED.80. Medidas disponibles: ( 4\" )."
  },
  {
    "id": "p-0773",
    "name": "TAPA DE P.V.C. ROSCADA CEDULA 40",
    "category": "fittings",
    "icon": "pipe",
    "price": "",
    "unit": "",
    "desc": "Familia de productos TAPA DE P.V.C. ROSCADA CEDULA 40. Medidas disponibles: (6\")."
  },
  {
    "id": "p-0774",
    "name": "TAPA DE PVC DE 15\" PIP P/CEMENTAR",
    "category": "fittings",
    "icon": "pipe",
    "price": "",
    "unit": "",
    "desc": "Familia de productos TAPA DE PVC DE 15\" PIP P/CEMENTAR."
  },
  {
    "id": "p-0775",
    "name": "TAPA ESPECIAL DE 16\" CON SALIDA",
    "category": "fittings",
    "icon": "pipe",
    "price": "",
    "unit": "",
    "desc": "Familia de productos TAPA ESPECIAL DE 16\" CON SALIDA. Medidas disponibles: 2\"."
  },
  {
    "id": "p-0776",
    "name": "TAPA ESPECIAL DE 18\" CON SALIDA",
    "category": "fittings",
    "icon": "pipe",
    "price": "",
    "unit": "",
    "desc": "Familia de productos TAPA ESPECIAL DE 18\" CON SALIDA. Medidas disponibles: 2\"."
  },
  {
    "id": "p-0777",
    "name": "TAPA PARA ALFALFERA NACIONAL",
    "category": "fittings",
    "icon": "pipe",
    "price": "",
    "unit": "",
    "desc": "Familia de productos TAPA PARA ALFALFERA NACIONAL. Medidas disponibles: ( 12\" )."
  },
  {
    "id": "p-0778",
    "name": "TAPA PARA BROCAL CIEGO DE 115KG",
    "category": "alcantarillado",
    "icon": "drain",
    "price": "",
    "unit": "",
    "desc": "Familia de productos TAPA PARA BROCAL CIEGO DE 115KG."
  },
  {
    "id": "p-0779",
    "name": "TAPA PARA CEMENTAR DE 6\" EN S-25",
    "category": "fittings",
    "icon": "pipe",
    "price": "",
    "unit": "",
    "desc": "Familia de productos TAPA PARA CEMENTAR DE 6\" EN S-25."
  },
  {
    "id": "p-0780",
    "name": "TAPA PARA TUBO CORRUGADO ABOCINADA",
    "category": "tuberia",
    "icon": "pipe",
    "price": "",
    "unit": "",
    "desc": "Familia de productos TAPA PARA TUBO CORRUGADO ABOCINADA. Medidas disponibles: (6\"), (8\")."
  },
  {
    "id": "p-0781",
    "name": "TAPON CACHUCHA GALVANIZADO HEMBRA",
    "category": "fittings",
    "icon": "pipe",
    "price": "",
    "unit": "",
    "desc": "Familia de productos TAPON CACHUCHA GALVANIZADO HEMBRA. Medidas disponibles: 3/4\"."
  },
  {
    "id": "p-0782",
    "name": "TAPON DE C.P.V.C. MACHO ECON",
    "category": "fittings",
    "icon": "pipe",
    "price": "",
    "unit": "",
    "desc": "Familia de productos TAPON DE C.P.V.C. MACHO ECON. Medidas disponibles: ( 1/2\" )."
  },
  {
    "id": "p-0783",
    "name": "TAPON DE P.V.C. ABOC. S/ING",
    "category": "fittings",
    "icon": "pipe",
    "price": "",
    "unit": "",
    "desc": "Familia de productos TAPON DE P.V.C. ABOC. S/ING. Medidas disponibles: (12\")."
  },
  {
    "id": "p-0784",
    "name": "TAPON DE P.V.C. C/CAMPANA S/METRICO",
    "category": "alcantarillado",
    "icon": "drain",
    "price": "",
    "unit": "",
    "desc": "Familia de productos TAPON DE P.V.C. C/CAMPANA S/METRICO. Medidas disponibles: ( 18\" ), ( 20\" ), ( 6\" ), ( 8\" ), (24\")."
  },
  {
    "id": "p-0785",
    "name": "TAPON DE P.V.C. CAMP. ALCANTARILLADO",
    "category": "alcantarillado",
    "icon": "drain",
    "price": "",
    "unit": "",
    "desc": "Familia de productos TAPON DE P.V.C. CAMP. ALCANTARILLADO. Medidas disponibles: ( 10\" ), ( 12\" ), ( 14\" ), ( 4\" ), ( 6\" ), ( 8\" )."
  },
  {
    "id": "p-0786",
    "name": "TAPON DE P.V.C. CAMP. S/INGLES",
    "category": "fittings",
    "icon": "pipe",
    "price": "",
    "unit": "",
    "desc": "Familia de productos TAPON DE P.V.C. CAMP. S/INGLES. Medidas disponibles: ( 2\" ), ( 21/2\" ), ( 3\" ), ( 4\" ), ( 6\" ), ( 8\" )."
  },
  {
    "id": "p-0787",
    "name": "TAPON DE P.V.C. CAMPANA S/METRICO",
    "category": "alcantarillado",
    "icon": "drain",
    "price": "",
    "unit": "",
    "desc": "Familia de productos TAPON DE P.V.C. CAMPANA S/METRICO. Medidas disponibles: ( 10\" ), ( 12\" ), ( 14\" ), ( 16\" ), (4\")."
  },
  {
    "id": "p-0788",
    "name": "TAPON DE P.V.C. ESP. S/INGLES",
    "category": "fittings",
    "icon": "pipe",
    "price": "",
    "unit": "",
    "desc": "Familia de productos TAPON DE P.V.C. ESP. S/INGLES. Medidas disponibles: ( 2\" ), ( 21/2\" ), ( 3\" ), ( 4\" ), ( 6\" ), ( 8\" )."
  },
  {
    "id": "p-0789",
    "name": "TAPON DE P.V.C. ESPIGA S/METRICO",
    "category": "alcantarillado",
    "icon": "drain",
    "price": "",
    "unit": "",
    "desc": "Familia de productos TAPON DE P.V.C. ESPIGA S/METRICO. Medidas disponibles: ( 10\" ), ( 12\" ), ( 14\" ), ( 16\" ), ( 6\" ), ( 8\" )."
  },
  {
    "id": "p-0790",
    "name": "TAPON DE P.V.C. MACHO CED.40",
    "category": "fittings",
    "icon": "pipe",
    "price": "",
    "unit": "",
    "desc": "Familia de productos TAPON DE P.V.C. MACHO CED.40. Medidas disponibles: ( 1\" ), ( 1/2\" ), ( 11/2\" ), ( 11/4\" ), ( 2\" ), ( 21/2\" ), ( 3\" ), ( 3/4\" ), ( 4\" )."
  },
  {
    "id": "p-0791",
    "name": "TAPON DE P.V.C. MACHO CED.80",
    "category": "fittings",
    "icon": "pipe",
    "price": "",
    "unit": "",
    "desc": "Familia de productos TAPON DE P.V.C. MACHO CED.80. Medidas disponibles: ( 11/4\" )."
  },
  {
    "id": "p-0792",
    "name": "TAPON DE P.V.C. MACHO EN CED.40 HID",
    "category": "fittings",
    "icon": "pipe",
    "price": "",
    "unit": "",
    "desc": "Familia de productos TAPON DE P.V.C. MACHO EN CED.40 HID. Medidas disponibles: ( 1\" )."
  },
  {
    "id": "p-0793",
    "name": "TAPON DE P.V.C. P.I.P. P/CEM",
    "category": "fittings",
    "icon": "pipe",
    "price": "",
    "unit": "",
    "desc": "Familia de productos TAPON DE P.V.C. P.I.P. P/CEM. Medidas disponibles: (15\")."
  },
  {
    "id": "p-0794",
    "name": "TAPON DE PVC DE 10\" PIP-CEM",
    "category": "fittings",
    "icon": "pipe",
    "price": "",
    "unit": "",
    "desc": "Familia de productos TAPON DE PVC DE 10\" PIP-CEM."
  },
  {
    "id": "p-0795",
    "name": "TAPON DE PVC DE 12\" PIP-CEM",
    "category": "fittings",
    "icon": "pipe",
    "price": "",
    "unit": "",
    "desc": "Familia de productos TAPON DE PVC DE 12\" PIP-CEM."
  },
  {
    "id": "p-0796",
    "name": "TAPON EN PPR TERMOFUSIONADO",
    "category": "fittings",
    "icon": "pipe",
    "price": "",
    "unit": "",
    "desc": "Familia de productos TAPON EN PPR TERMOFUSIONADO. Medidas disponibles: (1\"), (1/2\"), (3/4\")."
  },
  {
    "id": "p-0797",
    "name": "TAPON FINAL DE LINEA EN ALUMINIO",
    "category": "fittings",
    "icon": "pipe",
    "price": "",
    "unit": "",
    "desc": "Familia de productos TAPON FINAL DE LINEA EN ALUMINIO. Medidas disponibles: ( 2\" ), ( 3\" ), ( 4\" )."
  },
  {
    "id": "p-0798",
    "name": "TAPON GALVANIZADO HEMBRA",
    "category": "fittings",
    "icon": "pipe",
    "price": "",
    "unit": "",
    "desc": "Familia de productos TAPON GALVANIZADO HEMBRA. Medidas disponibles: 1/2\"."
  },
  {
    "id": "p-0799",
    "name": "TAPON MACHO C-40",
    "category": "fittings",
    "icon": "pipe",
    "price": "",
    "unit": "",
    "desc": "Familia de productos TAPON MACHO C-40. Medidas disponibles: (3/4)."
  },
  {
    "id": "p-0800",
    "name": "TAPON MACHO GALVANIZADO",
    "category": "fittings",
    "icon": "pipe",
    "price": "",
    "unit": "",
    "desc": "Familia de productos TAPON MACHO GALVANIZADO. Medidas disponibles: 1/2\"."
  },
  {
    "id": "p-0801",
    "name": "TAPON MACHO ROSC. DE P.V.C. C-80",
    "category": "fittings",
    "icon": "pipe",
    "price": "",
    "unit": "",
    "desc": "Familia de productos TAPON MACHO ROSC. DE P.V.C. C-80. Medidas disponibles: (3\")."
  },
  {
    "id": "p-0802",
    "name": "TAPON MACHO ROSC. DE P.V.C. CED-40",
    "category": "fittings",
    "icon": "pipe",
    "price": "",
    "unit": "",
    "desc": "Familia de productos TAPON MACHO ROSC. DE P.V.C. CED-40. Medidas disponibles: ( 3\" )."
  },
  {
    "id": "p-0803",
    "name": "TAPON MACHO ROSC. DE P.V.C. CED.40",
    "category": "fittings",
    "icon": "pipe",
    "price": "",
    "unit": "",
    "desc": "Familia de productos TAPON MACHO ROSC. DE P.V.C. CED.40. Medidas disponibles: ( 1\" ), ( 1/2\" ), ( 11/2\" ), ( 11/4\" ), ( 2\" ), ( 21/2\" ), ( 3/4\" )."
  },
  {
    "id": "p-0804",
    "name": "TAPON MACHO ROSCADO DE P.V.C. C-80",
    "category": "fittings",
    "icon": "pipe",
    "price": "",
    "unit": "",
    "desc": "Familia de productos TAPON MACHO ROSCADO DE P.V.C. C-80. Medidas disponibles: (1\"), (11/2\"), (4\")."
  },
  {
    "id": "p-0805",
    "name": "TEE ABOCINADA DE P.V.C. METRICA",
    "category": "fittings",
    "icon": "tee",
    "price": "",
    "unit": "",
    "desc": "Familia de productos TEE ABOCINADA DE P.V.C. METRICA. Medidas disponibles: (10 X 2\")."
  },
  {
    "id": "p-0806",
    "name": "TEE ABOCINADA EN PVC",
    "category": "fittings",
    "icon": "tee",
    "price": "",
    "unit": "",
    "desc": "Familia de productos TEE ABOCINADA EN PVC. Medidas disponibles: (8\" X 3\")."
  },
  {
    "id": "p-0807",
    "name": "TEE ABOCINADA EN PVC SITEMA METRICA E INGLES",
    "category": "fittings",
    "icon": "tee",
    "price": "",
    "unit": "",
    "desc": "Familia de productos TEE ABOCINADA EN PVC SITEMA METRICA E INGLES. Medidas disponibles: (8 X 2\")."
  },
  {
    "id": "p-0808",
    "name": "TEE CAMP. DE P.V.C",
    "category": "fittings",
    "icon": "tee",
    "price": "",
    "unit": "",
    "desc": "Familia de productos TEE CAMP. DE P.V.C. Medidas disponibles: (12\"X2\"), (8\" X 3\"), (8\"X21/2\")."
  },
  {
    "id": "p-0809",
    "name": "TEE CAMP. DE P.V.C. METRICA E INGLES",
    "category": "fittings",
    "icon": "tee",
    "price": "",
    "unit": "",
    "desc": "Familia de productos TEE CAMP. DE P.V.C. METRICA E INGLES. Medidas disponibles: (100 X 2.1/2\"), (100\" X 2\")."
  },
  {
    "id": "p-0810",
    "name": "TEE CAMP. DE P.V.C. S/ING",
    "category": "fittings",
    "icon": "tee",
    "price": "",
    "unit": "",
    "desc": "Familia de productos TEE CAMP. DE P.V.C. S/ING. Medidas disponibles: (10\" X 10\")."
  },
  {
    "id": "p-0811",
    "name": "TEE CAMP. DE P.V.C. S/MET",
    "category": "fittings",
    "icon": "tee",
    "price": "",
    "unit": "",
    "desc": "Familia de productos TEE CAMP. DE P.V.C. S/MET. Medidas disponibles: (8\"X2\")."
  },
  {
    "id": "p-0812",
    "name": "TEE CAMP. DE P.V.C. S/MET CL-10",
    "category": "fittings",
    "icon": "tee",
    "price": "",
    "unit": "",
    "desc": "Familia de productos TEE CAMP. DE P.V.C. S/MET CL-10. Medidas disponibles: (8\"X2\")."
  },
  {
    "id": "p-0813",
    "name": "TEE CAMP. DE P.V.C. S/MET-ING",
    "category": "fittings",
    "icon": "tee",
    "price": "",
    "unit": "",
    "desc": "Familia de productos TEE CAMP. DE P.V.C. S/MET-ING. Medidas disponibles: ( 10\" x 4\" ), ( 14\" x 2\" ), ( 14\" x 4\" ), ( 6\" x 2\" ), ( 6\" x 4\" ), (6\" X 3\")."
  },
  {
    "id": "p-0814",
    "name": "TEE CAMP. DE P.V.C. S/MET.-ING",
    "category": "fittings",
    "icon": "tee",
    "price": "",
    "unit": "",
    "desc": "Familia de productos TEE CAMP. DE P.V.C. S/MET.-ING. Medidas disponibles: ( 8\" x 4\" )."
  },
  {
    "id": "p-0815",
    "name": "TEE CAMP. DE P.V.C. S/METRICO",
    "category": "alcantarillado",
    "icon": "tee",
    "price": "",
    "unit": "",
    "desc": "Familia de productos TEE CAMP. DE P.V.C. S/METRICO. Medidas disponibles: ( 10\" x 10\" ), ( 10\" x 3\" ), ( 10\" x 6\" ), ( 10\" x 8\" ), ( 12 x 6\" ), ( 12\" X 10\" ), ( 12\" x 12\" ), ( 12\" x 4\" ), ( 12\" x 8\" ), ( 14\" X 14\" ), ( 14\" x 10\" ), ( 14\" x 12\" ), ( 14\" x 6\" ), ( 14\" x 8\" ), ( 16\" X 16\" ), ( 16\" x 10\" ), ( 16\" x 12\" ), ( 16\" x 14\" ), ( 16\" x 2\" ), ( 16\" x 8\" ), ( 18\" x 12\" ), ( 24\" x 18\" ), ( 24\" x 24\" ), ( 24\" x 6\" ), ( 6\" x 6\" ), ( 8\" x 6\" ), ( 8\" x 8\" ), (10\"X2\"), (100 X 100\"), (12 X 3\"), (16\" X 3\"), (16\" X 6\" ), (18\" X 2\"), (18\" X 4\")."
  },
  {
    "id": "p-0816",
    "name": "TEE CAMP. ESP. DE P.V.C. S/MET-ING",
    "category": "fittings",
    "icon": "tee",
    "price": "",
    "unit": "",
    "desc": "Familia de productos TEE CAMP. ESP. DE P.V.C. S/MET-ING. Medidas disponibles: ( 8\" x 6\" )."
  },
  {
    "id": "p-0817",
    "name": "TEE CAMPANA DE PVC",
    "category": "fittings",
    "icon": "tee",
    "price": "",
    "unit": "",
    "desc": "Familia de productos TEE CAMPANA DE PVC. Medidas disponibles: (12X2), 18\" X 18\"."
  },
  {
    "id": "p-0818",
    "name": "TEE CAMPANA P.V.C. S/METRICA",
    "category": "fittings",
    "icon": "tee",
    "price": "",
    "unit": "",
    "desc": "Familia de productos TEE CAMPANA P.V.C. S/METRICA. Medidas disponibles: (18 X 18\"), (18 X 6\"), (20X 10\"), (20X 3\"), (20X 4\"), (24 X 4\")."
  },
  {
    "id": "p-0819",
    "name": "TEE DE C.P.V.C",
    "category": "fittings",
    "icon": "tee",
    "price": "",
    "unit": "",
    "desc": "Familia de productos TEE DE C.P.V.C. Medidas disponibles: 2 X2."
  },
  {
    "id": "p-0820",
    "name": "TEE DE C.P.V.C PARA CEMENTAR",
    "category": "fittings",
    "icon": "tee",
    "price": "",
    "unit": "",
    "desc": "Familia de productos TEE DE C.P.V.C PARA CEMENTAR. Medidas disponibles: (11/2)."
  },
  {
    "id": "p-0821",
    "name": "TEE DE C.P.V.C. CED-80",
    "category": "fittings",
    "icon": "tee",
    "price": "",
    "unit": "",
    "desc": "Familia de productos TEE DE C.P.V.C. CED-80. Medidas disponibles: (4\")."
  },
  {
    "id": "p-0822",
    "name": "TEE DE C.P.V.C. P/CEMENTAR",
    "category": "fittings",
    "icon": "tee",
    "price": "",
    "unit": "",
    "desc": "Familia de productos TEE DE C.P.V.C. P/CEMENTAR. Medidas disponibles: ( 1/2\" x 1/2\" )."
  },
  {
    "id": "p-0823",
    "name": "TEE DE C.P.V.C. PARA CEMENTAR",
    "category": "fittings",
    "icon": "tee",
    "price": "",
    "unit": "",
    "desc": "Familia de productos TEE DE C.P.V.C. PARA CEMENTAR. Medidas disponibles: ( 1\" x 1\" ), ( 3/4\" x 3/4\" )."
  },
  {
    "id": "p-0824",
    "name": "TEE DE P.V.C. ABOCINADA PIP",
    "category": "fittings",
    "icon": "tee",
    "price": "",
    "unit": "",
    "desc": "Familia de productos TEE DE P.V.C. ABOCINADA PIP. Medidas disponibles: (15\" X 15\")."
  },
  {
    "id": "p-0825",
    "name": "TEE DE P.V.C. ABOCINADA PIP-MET",
    "category": "fittings",
    "icon": "tee",
    "price": "",
    "unit": "",
    "desc": "Familia de productos TEE DE P.V.C. ABOCINADA PIP-MET. Medidas disponibles: (15\" X 10\"), (15\" X 12\"), (15\" X 8\")."
  },
  {
    "id": "p-0826",
    "name": "TEE DE P.V.C. ABOCINADO SIST. METRICO",
    "category": "fittings",
    "icon": "tee",
    "price": "",
    "unit": "",
    "desc": "Familia de productos TEE DE P.V.C. ABOCINADO SIST. METRICO. Medidas disponibles: (100 X 2\")."
  },
  {
    "id": "p-0827",
    "name": "TEE DE P.V.C. ABOSINADA METRICA",
    "category": "fittings",
    "icon": "tee",
    "price": "",
    "unit": "",
    "desc": "Familia de productos TEE DE P.V.C. ABOSINADA METRICA. Medidas disponibles: (16\" X 4\"), (16\" X 6\")."
  },
  {
    "id": "p-0828",
    "name": "TEE DE P.V.C. ABOSINADA S/AMERICANO",
    "category": "fittings",
    "icon": "tee",
    "price": "",
    "unit": "",
    "desc": "Familia de productos TEE DE P.V.C. ABOSINADA S/AMERICANO. Medidas disponibles: ( 10\" x 4\" )."
  },
  {
    "id": "p-0829",
    "name": "TEE DE P.V.C. ABOSINADA S/INGLES",
    "category": "fittings",
    "icon": "tee",
    "price": "",
    "unit": "",
    "desc": "Familia de productos TEE DE P.V.C. ABOSINADA S/INGLES. Medidas disponibles: ( 10\" x 4\" )."
  },
  {
    "id": "p-0830",
    "name": "TEE DE P.V.C. ABOSINADA S/METRICO",
    "category": "alcantarillado",
    "icon": "tee",
    "price": "",
    "unit": "",
    "desc": "Familia de productos TEE DE P.V.C. ABOSINADA S/METRICO. Medidas disponibles: (18\" X 10\")."
  },
  {
    "id": "p-0831",
    "name": "TEE DE P.V.C. ABOSINADA S/METRICO PARA CEMENTAR",
    "category": "alcantarillado",
    "icon": "tee",
    "price": "",
    "unit": "",
    "desc": "Familia de productos TEE DE P.V.C. ABOSINADA S/METRICO PARA CEMENTAR. Medidas disponibles: ( 10\" x 8\" )."
  },
  {
    "id": "p-0832",
    "name": "TEE DE P.V.C. CAMP S/INGLES",
    "category": "fittings",
    "icon": "tee",
    "price": "",
    "unit": "",
    "desc": "Familia de productos TEE DE P.V.C. CAMP S/INGLES. Medidas disponibles: (10\" X 10\" )."
  },
  {
    "id": "p-0833",
    "name": "TEE DE P.V.C. CAMP. ALC",
    "category": "fittings",
    "icon": "tee",
    "price": "",
    "unit": "",
    "desc": "Familia de productos TEE DE P.V.C. CAMP. ALC. Medidas disponibles: ( 10\" X 8\" ), ( 10\" x 10\" ), ( 10\" x 4\" ), ( 10\" x 6\" ), ( 12\" x 10\" ), ( 12\" x 12\" ), ( 12\" x 4\" ), ( 12\" x 6\" ), ( 12\" x 8\" ), ( 4\" x 4\" ), ( 6\" x 3\" ), ( 6\" x 4\" ), ( 6\" x 6\" ), ( 8\" x 4\" ), ( 8\" x 6\" ), ( 8\" x 8\" )."
  },
  {
    "id": "p-0834",
    "name": "TEE DE P.V.C. CAMP. S/INGLES",
    "category": "fittings",
    "icon": "tee",
    "price": "",
    "unit": "",
    "desc": "Familia de productos TEE DE P.V.C. CAMP. S/INGLES. Medidas disponibles: ( 2\" x 2\" ), ( 21/2\" x 21/2\" ), ( 21/2\" x2\" ), ( 3\" x 2\" ), ( 3\" x 21/2\" ), ( 3\" x 3\" ), ( 4\" x 21/2\" ), ( 4\" x 3\" ), ( 4\" x 4\" ), ( 6\" x 2\" ), ( 6\" x 21/2\" ), ( 6\" x 3\" ), ( 6\" x 4\" ), ( 6\" x 6\" ), ( 8\" x 2\" ), ( 8\" x 3\" ), ( 8\" x 4\" ), ( 8\" x 6\" ), ( 8\" x 8\" ), (10\" X 6\" ), (4\" X 2\" )."
  },
  {
    "id": "p-0835",
    "name": "TEE DE P.V.C. CAMPANA",
    "category": "fittings",
    "icon": "tee",
    "price": "",
    "unit": "",
    "desc": "Familia de productos TEE DE P.V.C. CAMPANA. Medidas disponibles: (12X3)."
  },
  {
    "id": "p-0836",
    "name": "TEE DE P.V.C. CED-80",
    "category": "fittings",
    "icon": "tee",
    "price": "",
    "unit": "",
    "desc": "Familia de productos TEE DE P.V.C. CED-80. Medidas disponibles: (1\" a 1/2\")."
  },
  {
    "id": "p-0837",
    "name": "TEE DE P.V.C. CEM-ROS CED-40",
    "category": "fittings",
    "icon": "tee",
    "price": "",
    "unit": "",
    "desc": "Familia de productos TEE DE P.V.C. CEM-ROS CED-40. Medidas disponibles: ( 3/4\" )."
  },
  {
    "id": "p-0838",
    "name": "TEE DE P.V.C. CEM-ROS EN CED.40",
    "category": "fittings",
    "icon": "tee",
    "price": "",
    "unit": "",
    "desc": "Familia de productos TEE DE P.V.C. CEM-ROS EN CED.40. Medidas disponibles: ( 1 ), ( 11/2\" ), ( 11/4\" ), ( 2\" )."
  },
  {
    "id": "p-0839",
    "name": "TEE DE P.V.C. CEM.-ROS. CED.40",
    "category": "fittings",
    "icon": "tee",
    "price": "",
    "unit": "",
    "desc": "Familia de productos TEE DE P.V.C. CEM.-ROS. CED.40. Medidas disponibles: ( 1/2\" )."
  },
  {
    "id": "p-0840",
    "name": "TEE DE P.V.C. CON ELEVADOR S/METRICO",
    "category": "alcantarillado",
    "icon": "tee",
    "price": "",
    "unit": "",
    "desc": "Familia de productos TEE DE P.V.C. CON ELEVADOR S/METRICO. Medidas disponibles: ( 10\" x 10\" )."
  },
  {
    "id": "p-0841",
    "name": "TEE DE P.V.C. DE 12\" PIP CEM",
    "category": "fittings",
    "icon": "tee",
    "price": "",
    "unit": "",
    "desc": "Familia de productos TEE DE P.V.C. DE 12\" PIP CEM."
  },
  {
    "id": "p-0842",
    "name": "TEE DE P.V.C. DE 12\" PIP X 200 ABOC-CEM CL-5",
    "category": "fittings",
    "icon": "tee",
    "price": "",
    "unit": "",
    "desc": "Familia de productos TEE DE P.V.C. DE 12\" PIP X 200 ABOC-CEM CL-5."
  },
  {
    "id": "p-0843",
    "name": "TEE DE P.V.C. DE 8\" PIP X 6\"MET.CEM/CAMP",
    "category": "fittings",
    "icon": "tee",
    "price": "",
    "unit": "",
    "desc": "Familia de productos TEE DE P.V.C. DE 8\" PIP X 6\"MET.CEM/CAMP."
  },
  {
    "id": "p-0844",
    "name": "TEE DE P.V.C. DE 8\"PIP X 4\" IPS P/CEM",
    "category": "fittings",
    "icon": "tee",
    "price": "",
    "unit": "",
    "desc": "Familia de productos TEE DE P.V.C. DE 8\"PIP X 4\" IPS P/CEM."
  },
  {
    "id": "p-0845",
    "name": "TEE DE P.V.C. EN CED. 80",
    "category": "fittings",
    "icon": "tee",
    "price": "",
    "unit": "",
    "desc": "Familia de productos TEE DE P.V.C. EN CED. 80. Medidas disponibles: (11/4)."
  },
  {
    "id": "p-0846",
    "name": "TEE DE P.V.C. EN CED.40",
    "category": "fittings",
    "icon": "tee",
    "price": "",
    "unit": "",
    "desc": "Familia de productos TEE DE P.V.C. EN CED.40. Medidas disponibles: ( 1\" ), ( 1/2\" ), ( 10\" ), ( 11/2\" ), ( 11/4\" ), ( 12\" ), ( 2\" ), ( 21/2\" ), ( 3\" ), ( 3/4\" ), ( 4\" ), ( 6\" ), ( 8\" )."
  },
  {
    "id": "p-0847",
    "name": "TEE DE P.V.C. EN CED.80",
    "category": "fittings",
    "icon": "tee",
    "price": "",
    "unit": "",
    "desc": "Familia de productos TEE DE P.V.C. EN CED.80. Medidas disponibles: ( 1\" ), ( 1/2\" ), ( 10\" x 10\" ), ( 11/2\" ), ( 2\" ), ( 3\" ), ( 3/4\" ), ( 4\" ), ( 6\" ), ( 8\" ), (21/2)."
  },
  {
    "id": "p-0848",
    "name": "TEE DE P.V.C. ESPECIAL",
    "category": "fittings",
    "icon": "tee",
    "price": "",
    "unit": "",
    "desc": "Familia de productos TEE DE P.V.C. ESPECIAL. Medidas disponibles: ( 8\" x 8\" x 10\" )."
  },
  {
    "id": "p-0849",
    "name": "TEE DE P.V.C. ESPECIAL ABOSINADA 6X3 PIP-ING",
    "category": "fittings",
    "icon": "tee",
    "price": "",
    "unit": "",
    "desc": "Familia de productos TEE DE P.V.C. ESPECIAL ABOSINADA 6X3 PIP-ING."
  },
  {
    "id": "p-0850",
    "name": "TEE DE P.V.C. ESPECIAL CEM-CAM. 10X10",
    "category": "fittings",
    "icon": "tee",
    "price": "",
    "unit": "",
    "desc": "Familia de productos TEE DE P.V.C. ESPECIAL CEM-CAM. 10X10."
  },
  {
    "id": "p-0851",
    "name": "TEE DE P.V.C. ESPECIAL CON 3 CAMP/ANILLO",
    "category": "fittings",
    "icon": "tee",
    "price": "",
    "unit": "",
    "desc": "Familia de productos TEE DE P.V.C. ESPECIAL CON 3 CAMP/ANILLO. Medidas disponibles: ( 12\" x 12\" )."
  },
  {
    "id": "p-0852",
    "name": "TEE DE P.V.C. ESPECIAL CON 3 CAMPANAS",
    "category": "fittings",
    "icon": "tee",
    "price": "",
    "unit": "",
    "desc": "Familia de productos TEE DE P.V.C. ESPECIAL CON 3 CAMPANAS. Medidas disponibles: ( 6\" x 6\" )."
  },
  {
    "id": "p-0853",
    "name": "TEE DE P.V.C. ESPECIAL MET. CAMP/CEM",
    "category": "fittings",
    "icon": "tee",
    "price": "",
    "unit": "",
    "desc": "Familia de productos TEE DE P.V.C. ESPECIAL MET. CAMP/CEM. Medidas disponibles: (10X10)."
  },
  {
    "id": "p-0854",
    "name": "TEE DE P.V.C. ESPECIAL S/METRICO ABOSINADA",
    "category": "alcantarillado",
    "icon": "tee",
    "price": "",
    "unit": "",
    "desc": "Familia de productos TEE DE P.V.C. ESPECIAL S/METRICO ABOSINADA. Medidas disponibles: ( 6\" x 6\" x 8\" )."
  },
  {
    "id": "p-0855",
    "name": "TEE DE P.V.C. ESPIGA",
    "category": "fittings",
    "icon": "tee",
    "price": "",
    "unit": "",
    "desc": "Familia de productos TEE DE P.V.C. ESPIGA. Medidas disponibles: (2\" X 2\")."
  },
  {
    "id": "p-0856",
    "name": "TEE DE P.V.C. P/CEM",
    "category": "fittings",
    "icon": "tee",
    "price": "",
    "unit": "",
    "desc": "Familia de productos TEE DE P.V.C. P/CEM. Medidas disponibles: (14\" X 10\")."
  },
  {
    "id": "p-0857",
    "name": "TEE DE P.V.C. ROSCAR C-80",
    "category": "fittings",
    "icon": "tee",
    "price": "",
    "unit": "",
    "desc": "Familia de productos TEE DE P.V.C. ROSCAR C-80. Medidas disponibles: (1/2)."
  },
  {
    "id": "p-0858",
    "name": "TEE DE P.V.C. S/MET CL-10",
    "category": "fittings",
    "icon": "tee",
    "price": "",
    "unit": "",
    "desc": "Familia de productos TEE DE P.V.C. S/MET CL-10. Medidas disponibles: ( 20\"X20\")."
  },
  {
    "id": "p-0859",
    "name": "TEE DE P.V.C. SANIT DOBLE C/C",
    "category": "fittings",
    "icon": "tee",
    "price": "",
    "unit": "",
    "desc": "Familia de productos TEE DE P.V.C. SANIT DOBLE C/C. Medidas disponibles: ( 11/2\" x 11/2\" )."
  },
  {
    "id": "p-0860",
    "name": "TEE DE P.V.C. SANIT. DOBLE C/C",
    "category": "tuberia",
    "icon": "tee",
    "price": "",
    "unit": "",
    "desc": "Familia de productos TEE DE P.V.C. SANIT. DOBLE C/C. Medidas disponibles: ( 2\" x 2\" ), ( 3\" X 3\" ), ( 3\" x 2\" ), ( 6\" x 4\" ), ( 6\" x 6\" )."
  },
  {
    "id": "p-0861",
    "name": "TEE DE P.V.C. SANIT. ECONOMICA CEM",
    "category": "tuberia",
    "icon": "tee",
    "price": "",
    "unit": "",
    "desc": "Familia de productos TEE DE P.V.C. SANIT. ECONOMICA CEM. Medidas disponibles: ( 2\" x 2\" ), ( 4\" x 2\" ), ( 4\" x 4\" )."
  },
  {
    "id": "p-0862",
    "name": "TEE DE P.V.C. SANIT. NORMA CEM",
    "category": "tuberia",
    "icon": "tee",
    "price": "",
    "unit": "",
    "desc": "Familia de productos TEE DE P.V.C. SANIT. NORMA CEM. Medidas disponibles: ( 8\" x 8\" )."
  },
  {
    "id": "p-0863",
    "name": "TEE DE P.V.C. SANIT. SENC. 3 CAMP",
    "category": "tuberia",
    "icon": "tee",
    "price": "",
    "unit": "",
    "desc": "Familia de productos TEE DE P.V.C. SANIT. SENC. 3 CAMP. Medidas disponibles: ( 4\" x 2\" ), ( 4\" x 4\" )."
  },
  {
    "id": "p-0864",
    "name": "TEE DE P.V.C. SANIT. SENC. 3/CAMP",
    "category": "tuberia",
    "icon": "tee",
    "price": "",
    "unit": "",
    "desc": "Familia de productos TEE DE P.V.C. SANIT. SENC. 3/CAMP. Medidas disponibles: ( 2\" x 2\" )."
  },
  {
    "id": "p-0865",
    "name": "TEE DE P.V.C. SANIT. SENC. C/C",
    "category": "tuberia",
    "icon": "tee",
    "price": "",
    "unit": "",
    "desc": "Familia de productos TEE DE P.V.C. SANIT. SENC. C/C. Medidas disponibles: ( 11/2\" x 11/2\" ), ( 2\" x 11/2\" ), ( 3\" x 2\" ), ( 3\" x 3\" ), ( 4\" x 3\" ), ( 6\" x 4\" )."
  },
  {
    "id": "p-0866",
    "name": "TEE DE P.V.C. SANIT. SENC. C/C SL-2\"",
    "category": "tuberia",
    "icon": "tee",
    "price": "",
    "unit": "",
    "desc": "Familia de productos TEE DE P.V.C. SANIT. SENC. C/C SL-2\". Medidas disponibles: ( 4\" x 4\" )."
  },
  {
    "id": "p-0867",
    "name": "TEE DE P.V.C. SANIT. SENC. P/C",
    "category": "tuberia",
    "icon": "tee",
    "price": "",
    "unit": "",
    "desc": "Familia de productos TEE DE P.V.C. SANIT. SENC. P/C. Medidas disponibles: ( 6\" x 6\" )."
  },
  {
    "id": "p-0868",
    "name": "TEE DE PPR TERMOFUSIONADO",
    "category": "fittings",
    "icon": "tee",
    "price": "",
    "unit": "",
    "desc": "Familia de productos TEE DE PPR TERMOFUSIONADO. Medidas disponibles: (1\"), (1/2\"), (11/2\"), (11/4\"), (2\"), (3/4\")."
  },
  {
    "id": "p-0869",
    "name": "TEE DE PPR TERMOFUSIONADO ROSC. INTERIOR",
    "category": "fittings",
    "icon": "tee",
    "price": "",
    "unit": "",
    "desc": "Familia de productos TEE DE PPR TERMOFUSIONADO ROSC. INTERIOR. Medidas disponibles: (1/2\")."
  },
  {
    "id": "p-0870",
    "name": "TEE DE PVC ABOSINADA",
    "category": "fittings",
    "icon": "tee",
    "price": "",
    "unit": "",
    "desc": "Familia de productos TEE DE PVC ABOSINADA. Medidas disponibles: (10\" X 3\")."
  },
  {
    "id": "p-0871",
    "name": "TEE DE PVC CEM. DE 10\"PIP X 2\" IPS",
    "category": "fittings",
    "icon": "tee",
    "price": "",
    "unit": "",
    "desc": "Familia de productos TEE DE PVC CEM. DE 10\"PIP X 2\" IPS."
  },
  {
    "id": "p-0872",
    "name": "TEE DE PVC CEM. DE 8\"PIP X 2 IPS",
    "category": "fittings",
    "icon": "tee",
    "price": "",
    "unit": "",
    "desc": "Familia de productos TEE DE PVC CEM. DE 8\"PIP X 2 IPS."
  },
  {
    "id": "p-0873",
    "name": "TEE DE PVC SANIT. ECONOMICA CEM",
    "category": "tuberia",
    "icon": "tee",
    "price": "",
    "unit": "",
    "desc": "Familia de productos TEE DE PVC SANIT. ECONOMICA CEM. Medidas disponibles: (3X3)."
  },
  {
    "id": "p-0874",
    "name": "TEE EN C.P.V.C",
    "category": "fittings",
    "icon": "tee",
    "price": "",
    "unit": "",
    "desc": "Familia de productos TEE EN C.P.V.C. Medidas disponibles: ( 1/2\" x 1/2\" )."
  },
  {
    "id": "p-0875",
    "name": "TEE EN C.P.V.C. CED-80",
    "category": "fittings",
    "icon": "tee",
    "price": "",
    "unit": "",
    "desc": "Familia de productos TEE EN C.P.V.C. CED-80. Medidas disponibles: (1\"), (1/2)."
  },
  {
    "id": "p-0876",
    "name": "TEE EN FO.FO BRIDADA",
    "category": "fittings",
    "icon": "tee",
    "price": "",
    "unit": "",
    "desc": "Familia de productos TEE EN FO.FO BRIDADA. Medidas disponibles: (14\" X 14\"), (14\" X 4\"), (14\" X 8\"), (16\" X 10\"), (16\" X 8\")."
  },
  {
    "id": "p-0877",
    "name": "TEE EN FO.FO. BRIDADA",
    "category": "fittings",
    "icon": "tee",
    "price": "",
    "unit": "",
    "desc": "Familia de productos TEE EN FO.FO. BRIDADA. Medidas disponibles: ( 10\" x 10\" ), ( 10\" x 21/2\" ), ( 10\" x 3\" ), ( 10\" x 4\" ), ( 10\" x 6\" ), ( 10\" x 8\" ), ( 12\" x 10\" ), ( 12\" x 12\" ), ( 12\" x 3\" ), ( 12\" x 4\" ), ( 12\" x 6\" ), ( 12\" x 8\" ), ( 16\" x 12\" ), ( 16\" x 16\" ), ( 16\" x 4\" ), ( 16\" x 6\" ), ( 18\" x 16\" ), ( 18\" x 6\" ), ( 18\" x 8\" ), ( 2\" x 2\" ), ( 20\" x 16\" ), ( 21/2\" x 2\" ), ( 21/2\" x 21/2\" ), ( 3\" x 2\" ), ( 3\" x 21/2\" ), ( 3\" x 3\" ), ( 4\" x 2\" ), ( 4\" x 21/2\" ), ( 4\" x 3\" ), ( 4\" x 4\" ), ( 6\" x 2\" ), ( 6\" x 21/2\" ), ( 6\" x 3\" ), ( 6\" x 4\" ), ( 6\" x 6\" ), ( 8\" x 2\" ), ( 8\" x 21/2\" ), ( 8\" x 3\" ), ( 8\" x 4\" ), ( 8\" x 6\" ), ( 8\" x 8\" ), (10\" X 2\"), (18\" X 12\"), (18\" X 18\")."
  },
  {
    "id": "p-0878",
    "name": "TEE EN P.V.C ABOCINADA S/METRICO",
    "category": "alcantarillado",
    "icon": "tee",
    "price": "",
    "unit": "",
    "desc": "Familia de productos TEE EN P.V.C ABOCINADA S/METRICO. Medidas disponibles: (10 X 12\")."
  },
  {
    "id": "p-0879",
    "name": "TEE EN P.V.C. ABOCINADA MET/ING",
    "category": "fittings",
    "icon": "tee",
    "price": "",
    "unit": "",
    "desc": "Familia de productos TEE EN P.V.C. ABOCINADA MET/ING. Medidas disponibles: (6\"a 2\")."
  },
  {
    "id": "p-0880",
    "name": "TEE EN P.V.C. ABOCINADA PIP",
    "category": "fittings",
    "icon": "tee",
    "price": "",
    "unit": "",
    "desc": "Familia de productos TEE EN P.V.C. ABOCINADA PIP. Medidas disponibles: 6 X 6."
  },
  {
    "id": "p-0881",
    "name": "TEE EN P.V.C. ABOCINADA S/AME-ING",
    "category": "fittings",
    "icon": "tee",
    "price": "",
    "unit": "",
    "desc": "Familia de productos TEE EN P.V.C. ABOCINADA S/AME-ING. Medidas disponibles: (12\"X4\")."
  },
  {
    "id": "p-0882",
    "name": "TEE EN P.V.C. ABOCINADA S/M",
    "category": "fittings",
    "icon": "tee",
    "price": "",
    "unit": "",
    "desc": "Familia de productos TEE EN P.V.C. ABOCINADA S/M. Medidas disponibles: (18\" X 6\")."
  },
  {
    "id": "p-0883",
    "name": "TEE EN P.V.C. ABOCINADA S/MET-ING",
    "category": "fittings",
    "icon": "tee",
    "price": "",
    "unit": "",
    "desc": "Familia de productos TEE EN P.V.C. ABOCINADA S/MET-ING. Medidas disponibles: ( 10\" x 3\" ), ( 10\" x 4\" ), ( 6\" x 4\" )."
  },
  {
    "id": "p-0884",
    "name": "TEE EN P.V.C. ABOCINADA S/METRICO",
    "category": "alcantarillado",
    "icon": "tee",
    "price": "",
    "unit": "",
    "desc": "Familia de productos TEE EN P.V.C. ABOCINADA S/METRICO. Medidas disponibles: ( 8\" x 4\" ), ( 8\" x 8\" ), (10\"X6\"), (18\"X18\"), (24\" X 18\"), (8 A 6)."
  },
  {
    "id": "p-0885",
    "name": "TEE EN P.V.C. ABOCINADA SISTEMA METRICO",
    "category": "alcantarillado",
    "icon": "tee",
    "price": "",
    "unit": "",
    "desc": "Familia de productos TEE EN P.V.C. ABOCINADA SISTEMA METRICO. Medidas disponibles: (8\" X 2\"), (8\" X 3\")."
  },
  {
    "id": "p-0886",
    "name": "TEE EN P.V.C. ABOSINADA",
    "category": "fittings",
    "icon": "tee",
    "price": "",
    "unit": "",
    "desc": "Familia de productos TEE EN P.V.C. ABOSINADA. Medidas disponibles: (14\" X 8\")."
  },
  {
    "id": "p-0887",
    "name": "TEE EN P.V.C. ABOSINADA S/AME-ING",
    "category": "fittings",
    "icon": "tee",
    "price": "",
    "unit": "",
    "desc": "Familia de productos TEE EN P.V.C. ABOSINADA S/AME-ING. Medidas disponibles: ( 6\" x 2\" )."
  },
  {
    "id": "p-0888",
    "name": "TEE EN P.V.C. ABOSINADA S/AMERICANO",
    "category": "fittings",
    "icon": "tee",
    "price": "",
    "unit": "",
    "desc": "Familia de productos TEE EN P.V.C. ABOSINADA S/AMERICANO. Medidas disponibles: ( 8\" x 8\" )."
  },
  {
    "id": "p-0889",
    "name": "TEE EN P.V.C. ABOSINADA S/ING-ING",
    "category": "fittings",
    "icon": "tee",
    "price": "",
    "unit": "",
    "desc": "Familia de productos TEE EN P.V.C. ABOSINADA S/ING-ING. Medidas disponibles: (6\" a 2\")."
  },
  {
    "id": "p-0890",
    "name": "TEE EN P.V.C. ABOSINADA S/MET-ING",
    "category": "fittings",
    "icon": "tee",
    "price": "",
    "unit": "",
    "desc": "Familia de productos TEE EN P.V.C. ABOSINADA S/MET-ING. Medidas disponibles: ( 12\" x 3\" ), ( 16\" a 3\" ), ( 6\" a 3\" )."
  },
  {
    "id": "p-0891",
    "name": "TEE EN P.V.C. ABOSINADA S/METRICA",
    "category": "fittings",
    "icon": "tee",
    "price": "",
    "unit": "",
    "desc": "Familia de productos TEE EN P.V.C. ABOSINADA S/METRICA. Medidas disponibles: (14\" X 2\"), (14\" X 3\"), (14\" X 4\")."
  },
  {
    "id": "p-0892",
    "name": "TEE EN P.V.C. ABOSINADA S/METRICO",
    "category": "alcantarillado",
    "icon": "tee",
    "price": "",
    "unit": "",
    "desc": "Familia de productos TEE EN P.V.C. ABOSINADA S/METRICO. Medidas disponibles: ( 10\" x 10\" ), ( 10\" x 10\" x 12\" ), ( 12\" x 10\" ), ( 12\" x 12\" ), ( 16\" x 12\" ), ( 16\" x 16\" ), ( 6\" x 6\" ), (10\" X 8\"), (14\" X 10\"), (14\" X 14\")."
  },
  {
    "id": "p-0893",
    "name": "TEE EN P.V.C. METRICA-INGLES",
    "category": "fittings",
    "icon": "tee",
    "price": "",
    "unit": "",
    "desc": "Familia de productos TEE EN P.V.C. METRICA-INGLES. Medidas disponibles: (4X21/2)."
  },
  {
    "id": "p-0894",
    "name": "TEE EN P.V.C. ROSCAR C-80",
    "category": "fittings",
    "icon": "tee",
    "price": "",
    "unit": "",
    "desc": "Familia de productos TEE EN P.V.C. ROSCAR C-80. Medidas disponibles: (1/2)."
  },
  {
    "id": "p-0895",
    "name": "TEE EN PVC. ABOCINADA S/MET-ING",
    "category": "fittings",
    "icon": "tee",
    "price": "",
    "unit": "",
    "desc": "Familia de productos TEE EN PVC. ABOCINADA S/MET-ING. Medidas disponibles: (12\"X2\")."
  },
  {
    "id": "p-0896",
    "name": "TEE FINAL DE LINEA EN ALUMINIO",
    "category": "fittings",
    "icon": "tee",
    "price": "",
    "unit": "",
    "desc": "Familia de productos TEE FINAL DE LINEA EN ALUMINIO. Medidas disponibles: ( 3\" x 3\" ), ( 4\" x 4\" )."
  },
  {
    "id": "p-0897",
    "name": "TEE FO.FO. BRIDADA",
    "category": "fittings",
    "icon": "tee",
    "price": "",
    "unit": "",
    "desc": "Familia de productos TEE FO.FO. BRIDADA. Medidas disponibles: (24\" X 16\"), (24\" X 20\"), (24\" X 24\")."
  },
  {
    "id": "p-0898",
    "name": "TEE FO.FO. BRIDADA 615MM X 200MM",
    "category": "fittings",
    "icon": "tee",
    "price": "",
    "unit": "",
    "desc": "Familia de productos TEE FO.FO. BRIDADA 615MM X 200MM. Medidas disponibles: (24 X 8\")."
  },
  {
    "id": "p-0899",
    "name": "TEE FO.FO. BRIDADA 615MM X 250MM",
    "category": "fittings",
    "icon": "tee",
    "price": "",
    "unit": "",
    "desc": "Familia de productos TEE FO.FO. BRIDADA 615MM X 250MM. Medidas disponibles: (24\" X 10\")."
  },
  {
    "id": "p-0900",
    "name": "TEE Fo.Fo. BRIDADA",
    "category": "fittings",
    "icon": "tee",
    "price": "",
    "unit": "",
    "desc": "Familia de productos TEE Fo.Fo. BRIDADA. Medidas disponibles: 24\" X 12\", 24\" X 6\"."
  },
  {
    "id": "p-0901",
    "name": "TEE GALVANIZADA ROSCA STD",
    "category": "fittings",
    "icon": "tee",
    "price": "",
    "unit": "",
    "desc": "Familia de productos TEE GALVANIZADA ROSCA STD. Medidas disponibles: ( 2\" x 2\" ), ( 4\" x 4\" )."
  },
  {
    "id": "p-0902",
    "name": "TEE MIXTA DE P.V.C",
    "category": "fittings",
    "icon": "tee",
    "price": "",
    "unit": "",
    "desc": "Familia de productos TEE MIXTA DE P.V.C. Medidas disponibles: ( 10\" PIP x 10\" PIP. x 8\" MET. ), (8\" PIP X 8\" PIP.X 8 MET)."
  },
  {
    "id": "p-0903",
    "name": "TEE MIXTA DE P.V.C. AMER-MET",
    "category": "fittings",
    "icon": "tee",
    "price": "",
    "unit": "",
    "desc": "Familia de productos TEE MIXTA DE P.V.C. AMER-MET. Medidas disponibles: ( 15\" x 3\" )."
  },
  {
    "id": "p-0904",
    "name": "TEE MIXTA DE P.V.C. MET-ING",
    "category": "fittings",
    "icon": "tee",
    "price": "",
    "unit": "",
    "desc": "Familia de productos TEE MIXTA DE P.V.C. MET-ING. Medidas disponibles: ( 10\" x 6\" ), ( 10\" x 8\" ), ( 12\" x 8\" )."
  },
  {
    "id": "p-0905",
    "name": "TEE MIXTA P.V.C. AMER-ING ABOCINADA",
    "category": "fittings",
    "icon": "tee",
    "price": "",
    "unit": "",
    "desc": "Familia de productos TEE MIXTA P.V.C. AMER-ING ABOCINADA. Medidas disponibles: (8\"X3\")."
  },
  {
    "id": "p-0906",
    "name": "TEE P.V.C. ABOCINADA METRICA E ING",
    "category": "fittings",
    "icon": "tee",
    "price": "",
    "unit": "",
    "desc": "Familia de productos TEE P.V.C. ABOCINADA METRICA E ING. Medidas disponibles: (16 X 2\")."
  },
  {
    "id": "p-0907",
    "name": "TEE P.V.C. ABOCINADA PIP",
    "category": "fittings",
    "icon": "tee",
    "price": "",
    "unit": "",
    "desc": "Familia de productos TEE P.V.C. ABOCINADA PIP. Medidas disponibles: (10 X 10 )."
  },
  {
    "id": "p-0908",
    "name": "TEE P.V.C. ABOCINADA S/METRICO",
    "category": "alcantarillado",
    "icon": "tee",
    "price": "",
    "unit": "",
    "desc": "Familia de productos TEE P.V.C. ABOCINADA S/METRICO. Medidas disponibles: (8 X 8 X 10)."
  },
  {
    "id": "p-0909",
    "name": "TEE P.V.C. C-80 ROSCAR",
    "category": "fittings",
    "icon": "tee",
    "price": "",
    "unit": "",
    "desc": "Familia de productos TEE P.V.C. C-80 ROSCAR. Medidas disponibles: (3/4)."
  },
  {
    "id": "p-0910",
    "name": "TEE P.V.C. ESPECIAL CON ADAPTADOR ESPIGA P/RD-9",
    "category": "fittings",
    "icon": "tee",
    "price": "",
    "unit": "",
    "desc": "Familia de productos TEE P.V.C. ESPECIAL CON ADAPTADOR ESPIGA P/RD-9. Medidas disponibles: (1\")."
  },
  {
    "id": "p-0911",
    "name": "TEE P.V.C. INSERCION ESPIGA P/POLIDUCTO",
    "category": "fittings",
    "icon": "tee",
    "price": "",
    "unit": "",
    "desc": "Familia de productos TEE P.V.C. INSERCION ESPIGA P/POLIDUCTO. Medidas disponibles: (3/4\")."
  },
  {
    "id": "p-0912",
    "name": "TEE P.V.C. INSERCION ESPIGA REDUCIDA",
    "category": "fittings",
    "icon": "tee",
    "price": "",
    "unit": "",
    "desc": "Familia de productos TEE P.V.C. INSERCION ESPIGA REDUCIDA. Medidas disponibles: (2\" X2\" X 1/2\")."
  },
  {
    "id": "p-0913",
    "name": "TEE PVC CEMENTAR SIST INGLES",
    "category": "fittings",
    "icon": "tee",
    "price": "",
    "unit": "",
    "desc": "Familia de productos TEE PVC CEMENTAR SIST INGLES. Medidas disponibles: (12\"X8\")."
  },
  {
    "id": "p-0914",
    "name": "TEE PVC HCA MET 355 MM X 250MM CEM ABOCINADA",
    "category": "fittings",
    "icon": "tee",
    "price": "",
    "unit": "",
    "desc": "Familia de productos TEE PVC HCA MET 355 MM X 250MM CEM ABOCINADA. Medidas disponibles: (14\" X 10\")."
  },
  {
    "id": "p-0915",
    "name": "TEE PVC PIP DE 12 X 10 CEMENTAR",
    "category": "fittings",
    "icon": "tee",
    "price": "",
    "unit": "",
    "desc": "Familia de productos TEE PVC PIP DE 12 X 10 CEMENTAR."
  },
  {
    "id": "p-0916",
    "name": "TEE PVC PIP INGLE ABOCINADA",
    "category": "fittings",
    "icon": "tee",
    "price": "",
    "unit": "",
    "desc": "Familia de productos TEE PVC PIP INGLE ABOCINADA. Medidas disponibles: (8 X 2\")."
  },
  {
    "id": "p-0917",
    "name": "TEE RECTA A.C. SOLD. CED 40",
    "category": "fittings",
    "icon": "tee",
    "price": "",
    "unit": "",
    "desc": "Familia de productos TEE RECTA A.C. SOLD. CED 40. Medidas disponibles: (4\")."
  },
  {
    "id": "p-0918",
    "name": "TEE RECTA A.C. SOLD. CED-40 8\"",
    "category": "fittings",
    "icon": "tee",
    "price": "",
    "unit": "",
    "desc": "Familia de productos TEE RECTA A.C. SOLD. CED-40 8\"."
  },
  {
    "id": "p-0919",
    "name": "TEE RED. DE P.V.C. CEM-ROS C-40",
    "category": "fittings",
    "icon": "tee",
    "price": "",
    "unit": "",
    "desc": "Familia de productos TEE RED. DE P.V.C. CEM-ROS C-40. Medidas disponibles: (11/4 A 1/2)."
  },
  {
    "id": "p-0920",
    "name": "TEE RED. DE P.V.C. CEM-ROS CED-40",
    "category": "fittings",
    "icon": "tee",
    "price": "",
    "unit": "",
    "desc": "Familia de productos TEE RED. DE P.V.C. CEM-ROS CED-40. Medidas disponibles: ( 11/2\" a 3/4\" )."
  },
  {
    "id": "p-0921",
    "name": "TEE RED. DE P.V.C. CEM-ROS CED.40",
    "category": "fittings",
    "icon": "tee",
    "price": "",
    "unit": "",
    "desc": "Familia de productos TEE RED. DE P.V.C. CEM-ROS CED.40. Medidas disponibles: ( 1\" a 1/2\" ), ( 11/2\" a 1\" ), ( 11/2\" a 1/2\" ), ( 2\" a 1\"  ), ( 2\" a 1/2\" ), ( 2\" a 11/2\" ), ( 2\" a 3/4\" ), ( 3\" a 2\" ), ( 3/4\" a 1/2\" )."
  },
  {
    "id": "p-0922",
    "name": "TEE RED. DE P.V.C. CEM-ROS- CED.40",
    "category": "fittings",
    "icon": "tee",
    "price": "",
    "unit": "",
    "desc": "Familia de productos TEE RED. DE P.V.C. CEM-ROS- CED.40. Medidas disponibles: ( 4\" a 2\" )."
  },
  {
    "id": "p-0923",
    "name": "TEE RED. DE P.V.C. CEM.CED-80",
    "category": "fittings",
    "icon": "tee",
    "price": "",
    "unit": "",
    "desc": "Familia de productos TEE RED. DE P.V.C. CEM.CED-80. Medidas disponibles: (2\"a3/4\")."
  },
  {
    "id": "p-0924",
    "name": "TEE REDUCIDA DE P.V.C. CED-40",
    "category": "fittings",
    "icon": "tee",
    "price": "",
    "unit": "",
    "desc": "Familia de productos TEE REDUCIDA DE P.V.C. CED-40. Medidas disponibles: ( 3/4\" a 1/2\" )."
  },
  {
    "id": "p-0925",
    "name": "TEE REDUCIDA DE P.V.C. CED. 40",
    "category": "fittings",
    "icon": "tee",
    "price": "",
    "unit": "",
    "desc": "Familia de productos TEE REDUCIDA DE P.V.C. CED. 40. Medidas disponibles: ( 1\" a 3/4 \" )."
  },
  {
    "id": "p-0926",
    "name": "TEE REDUCIDA DE P.V.C. CED.40",
    "category": "fittings",
    "icon": "tee",
    "price": "",
    "unit": "",
    "desc": "Familia de productos TEE REDUCIDA DE P.V.C. CED.40. Medidas disponibles: ( 1\" a 1/2\" ), ( 11/2\" a 1\" ), ( 11/2\" a 1/2\" ), ( 11/2\" a 3/4\" ), ( 2\" a 1\" ), ( 2\" a 1/2\" ), ( 2\" a 11/2\" ), ( 2\" a 3/4\" ), ( 3\" a 1\" ), ( 3\" a 2\" ), ( 3\" a 3/4\" ), ( 3/4\" 1/2\" ), ( 4\" a 1\" ), ( 4\" a 2\" ), ( 6\" a 3\" )."
  },
  {
    "id": "p-0927",
    "name": "TEE REDUCIDA DE P.V.C. CEM-ROS CED.40",
    "category": "fittings",
    "icon": "tee",
    "price": "",
    "unit": "",
    "desc": "Familia de productos TEE REDUCIDA DE P.V.C. CEM-ROS CED.40. Medidas disponibles: ( 1\" a 3/4\" )."
  },
  {
    "id": "p-0928",
    "name": "TEE REF H.M. ROS. NEGRA",
    "category": "fittings",
    "icon": "tee",
    "price": "",
    "unit": "",
    "desc": "Familia de productos TEE REF H.M. ROS. NEGRA. Medidas disponibles: (4\")."
  },
  {
    "id": "p-0929",
    "name": "TEE REVERSIBLE DE ALUMINIO",
    "category": "fittings",
    "icon": "tee",
    "price": "",
    "unit": "",
    "desc": "Familia de productos TEE REVERSIBLE DE ALUMINIO. Medidas disponibles: ( 3\" x 3\" ), ( 4\" x 4\" )."
  },
  {
    "id": "p-0930",
    "name": "TEE WEEY PARA CORRUGADO",
    "category": "fittings",
    "icon": "tee",
    "price": "",
    "unit": "",
    "desc": "Familia de productos TEE WEEY PARA CORRUGADO. Medidas disponibles: (8\" X 4\")."
  },
  {
    "id": "p-0931",
    "name": "TEE WYE PEAD",
    "category": "fittings",
    "icon": "tee",
    "price": "",
    "unit": "",
    "desc": "Familia de productos TEE WYE PEAD. Medidas disponibles: (8 X 6\")."
  },
  {
    "id": "p-0932",
    "name": "TERMOFUSOR 32 mm 600W/120 V C/ TIJERAS",
    "category": "fittings",
    "icon": "pipe",
    "price": "",
    "unit": "",
    "desc": "Familia de productos TERMOFUSOR 32 mm 600W/120 V C/ TIJERAS."
  },
  {
    "id": "p-0933",
    "name": "TIMER PARA EXTERIOR DE 4 ESTACIONES MCA. RAIN BIRD RZX",
    "category": "fittings",
    "icon": "pipe",
    "price": "",
    "unit": "",
    "desc": "Familia de productos TIMER PARA EXTERIOR DE 4 ESTACIONES MCA. RAIN BIRD RZX."
  },
  {
    "id": "p-0934",
    "name": "TINACO MARCA REGIO-PLAS CAP 450LTS",
    "category": "fittings",
    "icon": "pipe",
    "price": "",
    "unit": "",
    "desc": "Familia de productos TINACO MARCA REGIO-PLAS CAP 450LTS."
  },
  {
    "id": "p-0935",
    "name": "TORNILLO CON CTA. MAQUINA",
    "category": "fittings",
    "icon": "bolt",
    "price": "",
    "unit": "",
    "desc": "Familia de productos TORNILLO CON CTA. MAQUINA. Medidas disponibles: ( 3/4\" x 51/2\" )."
  },
  {
    "id": "p-0936",
    "name": "TORNILLO CON TCA. MAQUINA",
    "category": "fittings",
    "icon": "bolt",
    "price": "",
    "unit": "",
    "desc": "Familia de productos TORNILLO CON TCA. MAQUINA. Medidas disponibles: ( 1\" x 41/2\" ), ( 1\" x 7\" ), ( 1/2\" x 1/2\" ), ( 1/2\" x 3 1/2\" ), ( 1/2\" x 4\" ), ( 1/2\" x 41/2\" ), ( 1/2\"x 3\" ), ( 11/8\" x 5\" ), ( 3/4\" X 8\" ), ( 3/4\" x 3\" ), ( 3/4\" x 31/2\" ), ( 3/4\" x 4\" ), ( 3/4\" x 41/2\" ), ( 3/4\" x 6\" ), ( 3/4\" x 61/2\" ), ( 5/8\" x 21/2\" ), ( 5/8\" x 3\" ), ( 5/8\" x 4\" ), ( 5/8\" x 41/2\" ), ( 5/8\" x 5\" ), ( 5/8\" x 51/2\" ), ( 5/8\" x 6\" ), ( 5/8\" x 7\" ), ( 7/8\" x 10\" ), ( 7/8\" x 3\" ), ( 7/8\" x 31/2\" ), ( 7/8\" x 4\" ), ( 7/8\" x 41/2\" ), ( 7/8\" x 6 1/2\" ), ( 7/8\" x 6\" ), ( 7/8\" x 7\" ), ( 7/8\" x 71/2\" ), ( 7/8\" x 8\" ), ( 7/8\" x 9\" ), (1 X 8), (1\" X 2\"), (1\" X 4\"), (1\" X 5\"), (1\" X 51/2\"), (1\" X 6\"), (1\"X10\"), (1\"X9\"), (11/4\" X 51/2\"), (11/8 X 41/2), (3/4 X 7\"), (3/4\"X5\"), (5/8\" X 3.1/2\"), (7/8\" X 5\")."
  },
  {
    "id": "p-0937",
    "name": "TORNILLO CON TUERCA GRADO-5",
    "category": "fittings",
    "icon": "bolt",
    "price": "",
    "unit": "",
    "desc": "Familia de productos TORNILLO CON TUERCA GRADO-5. Medidas disponibles: (3/4 X 3\"), (5/16 X 21/2\"), (5/8 X 4\")."
  },
  {
    "id": "p-0938",
    "name": "TORNILLO CON TUERCA MAQUINA",
    "category": "fittings",
    "icon": "bolt",
    "price": "",
    "unit": "",
    "desc": "Familia de productos TORNILLO CON TUERCA MAQUINA. Medidas disponibles: (1/2 X 3 1/2\")."
  },
  {
    "id": "p-0939",
    "name": "TORNILLO MAQUINA C/ TUERCA",
    "category": "fittings",
    "icon": "bolt",
    "price": "",
    "unit": "",
    "desc": "Familia de productos TORNILLO MAQUINA C/ TUERCA. Medidas disponibles: (5/8 X 8\")."
  },
  {
    "id": "p-0940",
    "name": "TORNILLO MAQUINA CON TUERCA",
    "category": "fittings",
    "icon": "bolt",
    "price": "",
    "unit": "",
    "desc": "Familia de productos TORNILLO MAQUINA CON TUERCA. Medidas disponibles: (1/2\" X 21/2\")."
  },
  {
    "id": "p-0941",
    "name": "TORNILLO PARA ALFALFERA NAC",
    "category": "fittings",
    "icon": "bolt",
    "price": "",
    "unit": "",
    "desc": "Familia de productos TORNILLO PARA ALFALFERA NAC. Medidas disponibles: ( 12\" )."
  },
  {
    "id": "p-0942",
    "name": "TUBERIA DE PEAD DE 30\" 6.10MTS. LONGITUD",
    "category": "tuberia",
    "icon": "pipe",
    "price": "",
    "unit": "",
    "desc": "Familia de productos TUBERIA DE PEAD DE 30\" 6.10MTS. LONGITUD."
  },
  {
    "id": "p-0943",
    "name": "TUBERIA P.V.C. CAMPANA Y ANILLO CLASE 10 EN 630MM",
    "category": "tuberia",
    "icon": "pipe",
    "price": "",
    "unit": "",
    "desc": "Familia de productos TUBERIA P.V.C. CAMPANA Y ANILLO CLASE 10 EN 630MM. Medidas disponibles: (24\")."
  },
  {
    "id": "p-0944",
    "name": "TUBERIA P.V.C. RD-26 EN",
    "category": "tuberia",
    "icon": "pipe",
    "price": "",
    "unit": "",
    "desc": "Familia de productos TUBERIA P.V.C. RD-26 EN. Medidas disponibles: (12\")."
  },
  {
    "id": "p-0945",
    "name": "TUBERIA PAD 18\" SERIE 30 CAMPANA SOLIDO STORMTITE",
    "category": "tuberia",
    "icon": "pipe",
    "price": "",
    "unit": "",
    "desc": "Familia de productos TUBERIA PAD 18\" SERIE 30 CAMPANA SOLIDO STORMTITE. Medidas disponibles: (6.02 ML)."
  },
  {
    "id": "p-0946",
    "name": "TUBERIA POLIETILENO DE 48\" CORRUGADA 6.02 MTS. LONGITUD ALCANTARILLADO NMX-E-241 S32",
    "category": "alcantarillado",
    "icon": "drain",
    "price": "",
    "unit": "",
    "desc": "Familia de productos TUBERIA POLIETILENO DE 48\" CORRUGADA 6.02 MTS. LONGITUD ALCANTARILLADO NMX-E-241 S32."
  },
  {
    "id": "p-0947",
    "name": "TUBO A.C. C/COST A500 E=.250 8\"",
    "category": "tuberia",
    "icon": "pipe",
    "price": "",
    "unit": "",
    "desc": "Familia de productos TUBO A.C. C/COST A500 E=.250 8\"."
  },
  {
    "id": "p-0948",
    "name": "TUBO C.P.V.C CED 80 EXT LISOS",
    "category": "tuberia",
    "icon": "pipe",
    "price": "",
    "unit": "",
    "desc": "Familia de productos TUBO C.P.V.C CED 80 EXT LISOS. Medidas disponibles: (6\")."
  },
  {
    "id": "p-0949",
    "name": "TUBO CORRUGADO NEGRO 10\" X 6.10ML",
    "category": "tuberia",
    "icon": "pipe",
    "price": "",
    "unit": "",
    "desc": "Familia de productos TUBO CORRUGADO NEGRO 10\" X 6.10ML."
  },
  {
    "id": "p-0950",
    "name": "TUBO CORRUGADO NEGRO 15\" X 6.10ML",
    "category": "tuberia",
    "icon": "pipe",
    "price": "",
    "unit": "",
    "desc": "Familia de productos TUBO CORRUGADO NEGRO 15\" X 6.10ML."
  },
  {
    "id": "p-0951",
    "name": "TUBO CORRUGADO NEGRO 18\" X 6.10MTS",
    "category": "tuberia",
    "icon": "pipe",
    "price": "",
    "unit": "",
    "desc": "Familia de productos TUBO CORRUGADO NEGRO 18\" X 6.10MTS."
  },
  {
    "id": "p-0952",
    "name": "TUBO CORRUGADO NEGRO DE 12X6.10ML",
    "category": "tuberia",
    "icon": "pipe",
    "price": "",
    "unit": "",
    "desc": "Familia de productos TUBO CORRUGADO NEGRO DE 12X6.10ML."
  },
  {
    "id": "p-0953",
    "name": "TUBO CORRUGADO NEGRO DE 4\"X 6.10ML",
    "category": "tuberia",
    "icon": "pipe",
    "price": "",
    "unit": "",
    "desc": "Familia de productos TUBO CORRUGADO NEGRO DE 4\"X 6.10ML."
  },
  {
    "id": "p-0954",
    "name": "TUBO CORRUGADO NEGRO DE 6\"X6.10ML",
    "category": "tuberia",
    "icon": "pipe",
    "price": "",
    "unit": "",
    "desc": "Familia de productos TUBO CORRUGADO NEGRO DE 6\"X6.10ML."
  },
  {
    "id": "p-0955",
    "name": "TUBO CORRUGADO NEGRO DE 8\"X 6.10ML",
    "category": "tuberia",
    "icon": "pipe",
    "price": "",
    "unit": "",
    "desc": "Familia de productos TUBO CORRUGADO NEGRO DE 8\"X 6.10ML."
  },
  {
    "id": "p-0956",
    "name": "TUBO CORRUGADO NEGRO ML",
    "category": "tuberia",
    "icon": "pipe",
    "price": "",
    "unit": "",
    "desc": "Familia de productos TUBO CORRUGADO NEGRO ML. Medidas disponibles: (30\" X 6.10)."
  },
  {
    "id": "p-0957",
    "name": "TUBO CORRUGADO P.A.D. CORRUGADO",
    "category": "tuberia",
    "icon": "pipe",
    "price": "",
    "unit": "",
    "desc": "Familia de productos TUBO CORRUGADO P.A.D. CORRUGADO. Medidas disponibles: (36\" X 6.10M.)."
  },
  {
    "id": "p-0958",
    "name": "TUBO CPVC CTS RD13.5",
    "category": "tuberia",
    "icon": "pipe",
    "price": "",
    "unit": "",
    "desc": "Familia de productos TUBO CPVC CTS RD13.5. Medidas disponibles: (1/2\" X 6.10m)."
  },
  {
    "id": "p-0959",
    "name": "TUBO DE C.P.V.C",
    "category": "tuberia",
    "icon": "pipe",
    "price": "",
    "unit": "",
    "desc": "Familia de productos TUBO DE C.P.V.C. Medidas disponibles: 2\" X6.10 MTS.."
  },
  {
    "id": "p-0960",
    "name": "TUBO DE C.P.V.C DE 4\" EN C-80",
    "category": "tuberia",
    "icon": "pipe",
    "price": "",
    "unit": "",
    "desc": "Familia de productos TUBO DE C.P.V.C DE 4\" EN C-80."
  },
  {
    "id": "p-0961",
    "name": "TUBO DE C.P.V.C. DE 3\" EN C-80",
    "category": "tuberia",
    "icon": "pipe",
    "price": "",
    "unit": "",
    "desc": "Familia de productos TUBO DE C.P.V.C. DE 3\" EN C-80."
  },
  {
    "id": "p-0962",
    "name": "TUBO DE C.P.V.C. DE 3.05 MTS",
    "category": "tuberia",
    "icon": "pipe",
    "price": "",
    "unit": "",
    "desc": "Familia de productos TUBO DE C.P.V.C. DE 3.05 MTS. Medidas disponibles: ( 3/4\" ), (1/2\")."
  },
  {
    "id": "p-0963",
    "name": "TUBO DE C.P.V.C. DE 6.10 MTS",
    "category": "tuberia",
    "icon": "pipe",
    "price": "",
    "unit": "",
    "desc": "Familia de productos TUBO DE C.P.V.C. DE 6.10 MTS. Medidas disponibles: ( 1\" ), ( 1/2\" ), ( 3/4\" )."
  },
  {
    "id": "p-0964",
    "name": "TUBO DE C.P.V.C. DE 6.10MTS",
    "category": "tuberia",
    "icon": "pipe",
    "price": "",
    "unit": "",
    "desc": "Familia de productos TUBO DE C.P.V.C. DE 6.10MTS. Medidas disponibles: (1 1/2\")."
  },
  {
    "id": "p-0965",
    "name": "TUBO DE C.P.V.C. EN CED.80",
    "category": "tuberia",
    "icon": "pipe",
    "price": "",
    "unit": "",
    "desc": "Familia de productos TUBO DE C.P.V.C. EN CED.80. Medidas disponibles: ( 1\" ), ( 1/2\" ), ( 11/2\" ), ( 3/4\" )."
  },
  {
    "id": "p-0966",
    "name": "TUBO DE C.P.V.C. EN CED.80 EXT. LISOS",
    "category": "tuberia",
    "icon": "pipe",
    "price": "",
    "unit": "",
    "desc": "Familia de productos TUBO DE C.P.V.C. EN CED.80 EXT. LISOS. Medidas disponibles: ( 2\" )."
  },
  {
    "id": "p-0967",
    "name": "TUBO DE HIERRO DUCTIL AWWA DE 4\" CLASE 350 LONGITUD 5.50MTS",
    "category": "tuberia",
    "icon": "pipe",
    "price": "",
    "unit": "",
    "desc": "Familia de productos TUBO DE HIERRO DUCTIL AWWA DE 4\" CLASE 350 LONGITUD 5.50MTS."
  },
  {
    "id": "p-0968",
    "name": "TUBO DE P.V.C. CED-80 LISO",
    "category": "tuberia",
    "icon": "pipe",
    "price": "",
    "unit": "",
    "desc": "Familia de productos TUBO DE P.V.C. CED-80 LISO. Medidas disponibles: ( 1/2\" ), ( 21/2\" )."
  },
  {
    "id": "p-0969",
    "name": "TUBO DE P.V.C. CED.40 CEMENTAR",
    "category": "tuberia",
    "icon": "pipe",
    "price": "",
    "unit": "",
    "desc": "Familia de productos TUBO DE P.V.C. CED.40 CEMENTAR. Medidas disponibles: ( 1\" ), ( 1/2\" ), ( 10\" ), ( 11/2\" ), ( 11/4\" ), ( 12\" ), ( 2\" ), ( 21/2\" ), ( 3\" ), ( 3/4\" ), ( 4\" ), ( 6\" ), ( 8\" ), (14\")."
  },
  {
    "id": "p-0970",
    "name": "TUBO DE P.V.C. CED.40 CEMENTAR DE 6MTS",
    "category": "tuberia",
    "icon": "pipe",
    "price": "",
    "unit": "",
    "desc": "Familia de productos TUBO DE P.V.C. CED.40 CEMENTAR DE 6MTS. Medidas disponibles: ( 1\" )."
  },
  {
    "id": "p-0971",
    "name": "TUBO DE P.V.C. CED.40 POR 6 MTS CEMENTAR",
    "category": "tuberia",
    "icon": "pipe",
    "price": "",
    "unit": "",
    "desc": "Familia de productos TUBO DE P.V.C. CED.40 POR 6 MTS CEMENTAR. Medidas disponibles: ( 10\" )."
  },
  {
    "id": "p-0972",
    "name": "TUBO DE P.V.C. CED.80 LISO",
    "category": "tuberia",
    "icon": "pipe",
    "price": "",
    "unit": "",
    "desc": "Familia de productos TUBO DE P.V.C. CED.80 LISO. Medidas disponibles: ( 1\" ), ( 10\" ), ( 11/2\" ), ( 11/4\" ), ( 12\" ), ( 14\" ), ( 2\" ), ( 3\" ), ( 3/4\" ), ( 4\" ), ( 6\" ), ( 8\" )."
  },
  {
    "id": "p-0973",
    "name": "TUBO DE P.V.C. CL-10 S/METRICO",
    "category": "alcantarillado",
    "icon": "drain",
    "price": "",
    "unit": "",
    "desc": "Familia de productos TUBO DE P.V.C. CL-10 S/METRICO. Medidas disponibles: ( 10\" ), ( 12\" ), ( 14\" ), ( 16\" ), ( 18\" ), ( 6\" ), ( 8\" )."
  },
  {
    "id": "p-0974",
    "name": "TUBO DE P.V.C. CL-3.5 S/METRICO",
    "category": "alcantarillado",
    "icon": "drain",
    "price": "",
    "unit": "",
    "desc": "Familia de productos TUBO DE P.V.C. CL-3.5 S/METRICO. Medidas disponibles: ( 10\" ), ( 12\" ), ( 6\" ), ( 8\" )."
  },
  {
    "id": "p-0975",
    "name": "TUBO DE P.V.C. CL-3.5 S/METRICO MULTICOMPUERTA ALTO INTERPERISMO",
    "category": "valvulas",
    "icon": "valve",
    "price": "",
    "unit": "",
    "desc": "Familia de productos TUBO DE P.V.C. CL-3.5 S/METRICO MULTICOMPUERTA ALTO INTERPERISMO. Medidas disponibles: ( 8\" )."
  },
  {
    "id": "p-0976",
    "name": "TUBO DE P.V.C. CL-5",
    "category": "tuberia",
    "icon": "pipe",
    "price": "",
    "unit": "",
    "desc": "Familia de productos TUBO DE P.V.C. CL-5. Medidas disponibles: 24\"."
  },
  {
    "id": "p-0977",
    "name": "TUBO DE P.V.C. CL-5 RIEGO 100MM",
    "category": "tuberia",
    "icon": "pipe",
    "price": "",
    "unit": "",
    "desc": "Familia de productos TUBO DE P.V.C. CL-5 RIEGO 100MM. Medidas disponibles: (4\")."
  },
  {
    "id": "p-0978",
    "name": "TUBO DE P.V.C. CL-5 RIEGO S/METRICO",
    "category": "alcantarillado",
    "icon": "drain",
    "price": "",
    "unit": "",
    "desc": "Familia de productos TUBO DE P.V.C. CL-5 RIEGO S/METRICO. Medidas disponibles: (24\")."
  },
  {
    "id": "p-0979",
    "name": "TUBO DE P.V.C. CL-5 S/MET",
    "category": "tuberia",
    "icon": "pipe",
    "price": "",
    "unit": "",
    "desc": "Familia de productos TUBO DE P.V.C. CL-5 S/MET. Medidas disponibles: (20\")."
  },
  {
    "id": "p-0980",
    "name": "TUBO DE P.V.C. CL-5 S/METRICO",
    "category": "alcantarillado",
    "icon": "drain",
    "price": "",
    "unit": "",
    "desc": "Familia de productos TUBO DE P.V.C. CL-5 S/METRICO. Medidas disponibles: ( 10\" ), ( 12\" ), ( 14\" ), ( 16\" ), ( 18\" ), ( 6\" ), ( 8\" )."
  },
  {
    "id": "p-0981",
    "name": "TUBO DE P.V.C. CL-5 S/METRICO RIEGO",
    "category": "alcantarillado",
    "icon": "drain",
    "price": "",
    "unit": "",
    "desc": "Familia de productos TUBO DE P.V.C. CL-5 S/METRICO RIEGO. Medidas disponibles: ( 10\" ), ( 12\" ), ( 6\" ), ( 8\" )."
  },
  {
    "id": "p-0982",
    "name": "TUBO DE P.V.C. CL-5 S/METRICO RIEGO - 0",
    "category": "alcantarillado",
    "icon": "drain",
    "price": "",
    "unit": "",
    "desc": "Familia de productos TUBO DE P.V.C. CL-5 S/METRICO RIEGO - 0. Medidas disponibles: ( 12\" )."
  },
  {
    "id": "p-0983",
    "name": "TUBO DE P.V.C. CL-5 S/METRICO RIEGO 00",
    "category": "alcantarillado",
    "icon": "drain",
    "price": "",
    "unit": "",
    "desc": "Familia de productos TUBO DE P.V.C. CL-5 S/METRICO RIEGO 00. Medidas disponibles: ( 12\" )."
  },
  {
    "id": "p-0984",
    "name": "TUBO DE P.V.C. CL-7 S/ METRICO",
    "category": "tuberia",
    "icon": "pipe",
    "price": "",
    "unit": "",
    "desc": "Familia de productos TUBO DE P.V.C. CL-7 S/ METRICO. Medidas disponibles: ( 8\" )."
  },
  {
    "id": "p-0985",
    "name": "TUBO DE P.V.C. CL-7 S/METRICO",
    "category": "alcantarillado",
    "icon": "drain",
    "price": "",
    "unit": "",
    "desc": "Familia de productos TUBO DE P.V.C. CL-7 S/METRICO. Medidas disponibles: ( 10\" ), ( 12\" ), ( 14\" ), ( 16\" ), ( 18\" ), ( 20\" ), ( 6\" ), (24\"), (4\")."
  },
  {
    "id": "p-0986",
    "name": "TUBO DE P.V.C. CL-7 S/METRICO 6 MTS",
    "category": "alcantarillado",
    "icon": "drain",
    "price": "",
    "unit": "",
    "desc": "Familia de productos TUBO DE P.V.C. CL-7 S/METRICO 6 MTS. Medidas disponibles: ( 16\" )."
  },
  {
    "id": "p-0987",
    "name": "TUBO DE P.V.C. CL-7 S/METRICO RIEGO",
    "category": "alcantarillado",
    "icon": "drain",
    "price": "",
    "unit": "",
    "desc": "Familia de productos TUBO DE P.V.C. CL-7 S/METRICO RIEGO. Medidas disponibles: ( 10\" ), ( 12\" ), ( 6\" ), ( 8\" )."
  },
  {
    "id": "p-0988",
    "name": "TUBO DE P.V.C. CL-7 S/METRICO RIEGO 6 MTS",
    "category": "alcantarillado",
    "icon": "drain",
    "price": "",
    "unit": "",
    "desc": "Familia de productos TUBO DE P.V.C. CL-7 S/METRICO RIEGO 6 MTS. Medidas disponibles: ( 6\" )."
  },
  {
    "id": "p-0989",
    "name": "TUBO DE P.V.C. CL-7 S/METRICO RIEGO DE 6 MTS",
    "category": "alcantarillado",
    "icon": "drain",
    "price": "",
    "unit": "",
    "desc": "Familia de productos TUBO DE P.V.C. CL-7 S/METRICO RIEGO DE 6 MTS. Medidas disponibles: ( 8\" )."
  },
  {
    "id": "p-0990",
    "name": "TUBO DE P.V.C. EN RD-26 C/CAMPANA",
    "category": "tuberia",
    "icon": "pipe",
    "price": "",
    "unit": "",
    "desc": "Familia de productos TUBO DE P.V.C. EN RD-26 C/CAMPANA. Medidas disponibles: ( 11/2\" )."
  },
  {
    "id": "p-0991",
    "name": "TUBO DE P.V.C. NOVAFORT 100mm",
    "category": "tuberia",
    "icon": "pipe",
    "price": "",
    "unit": "",
    "desc": "Familia de productos TUBO DE P.V.C. NOVAFORT 100mm. Medidas disponibles: ( 4\" )."
  },
  {
    "id": "p-0992",
    "name": "TUBO DE P.V.C. NOVAFORT 150mm",
    "category": "tuberia",
    "icon": "pipe",
    "price": "",
    "unit": "",
    "desc": "Familia de productos TUBO DE P.V.C. NOVAFORT 150mm. Medidas disponibles: ( 6\" )."
  },
  {
    "id": "p-0993",
    "name": "TUBO DE P.V.C. NOVAFORT 200mm",
    "category": "tuberia",
    "icon": "pipe",
    "price": "",
    "unit": "",
    "desc": "Familia de productos TUBO DE P.V.C. NOVAFORT 200mm. Medidas disponibles: ( 8\" )."
  },
  {
    "id": "p-0994",
    "name": "TUBO DE P.V.C. NOVAFORT 250mm",
    "category": "tuberia",
    "icon": "pipe",
    "price": "",
    "unit": "",
    "desc": "Familia de productos TUBO DE P.V.C. NOVAFORT 250mm. Medidas disponibles: ( 10\" )."
  },
  {
    "id": "p-0995",
    "name": "TUBO DE P.V.C. NOVAFORT 315mm",
    "category": "tuberia",
    "icon": "pipe",
    "price": "",
    "unit": "",
    "desc": "Familia de productos TUBO DE P.V.C. NOVAFORT 315mm. Medidas disponibles: ( 12\" )."
  },
  {
    "id": "p-0996",
    "name": "TUBO DE P.V.C. NOVAFORT 355mm",
    "category": "tuberia",
    "icon": "pipe",
    "price": "",
    "unit": "",
    "desc": "Familia de productos TUBO DE P.V.C. NOVAFORT 355mm. Medidas disponibles: ( 14\" )."
  },
  {
    "id": "p-0997",
    "name": "TUBO DE P.V.C. NOVAFORT 400mm",
    "category": "tuberia",
    "icon": "pipe",
    "price": "",
    "unit": "",
    "desc": "Familia de productos TUBO DE P.V.C. NOVAFORT 400mm. Medidas disponibles: ( 16\" )."
  },
  {
    "id": "p-0998",
    "name": "TUBO DE P.V.C. NOVAFORT 450mm",
    "category": "tuberia",
    "icon": "pipe",
    "price": "",
    "unit": "",
    "desc": "Familia de productos TUBO DE P.V.C. NOVAFORT 450mm. Medidas disponibles: ( 18\" )."
  },
  {
    "id": "p-0999",
    "name": "TUBO DE P.V.C. RD-13.5 ABOSINADO",
    "category": "tuberia",
    "icon": "pipe",
    "price": "",
    "unit": "",
    "desc": "Familia de productos TUBO DE P.V.C. RD-13.5 ABOSINADO. Medidas disponibles: ( 1/2\" ), ( 3/4\" )."
  },
  {
    "id": "p-1000",
    "name": "TUBO DE P.V.C. RD-21 ABOCINADO",
    "category": "tuberia",
    "icon": "pipe",
    "price": "",
    "unit": "",
    "desc": "Familia de productos TUBO DE P.V.C. RD-21 ABOCINADO. Medidas disponibles: ( 1/2\" ), ( 3/4\" ), (1\")."
  },
  {
    "id": "p-1001",
    "name": "TUBO DE P.V.C. RD-26 ABOCINADO",
    "category": "tuberia",
    "icon": "pipe",
    "price": "",
    "unit": "",
    "desc": "Familia de productos TUBO DE P.V.C. RD-26 ABOCINADO. Medidas disponibles: ( 1\" ), ( 11/2\" ), ( 11/4\" ), ( 2\" ), ( 21/2\" ), ( 3\" ), ( 4\" )."
  },
  {
    "id": "p-1002",
    "name": "TUBO DE P.V.C. RD-26 ABOSINADO",
    "category": "tuberia",
    "icon": "pipe",
    "price": "",
    "unit": "",
    "desc": "Familia de productos TUBO DE P.V.C. RD-26 ABOSINADO. Medidas disponibles: ( 3/4\" )."
  },
  {
    "id": "p-1003",
    "name": "TUBO DE P.V.C. RD-26 LISO",
    "category": "tuberia",
    "icon": "pipe",
    "price": "",
    "unit": "",
    "desc": "Familia de productos TUBO DE P.V.C. RD-26 LISO. Medidas disponibles: ( 3\" )."
  },
  {
    "id": "p-1004",
    "name": "TUBO DE P.V.C. RD-26 S/INGLES",
    "category": "tuberia",
    "icon": "pipe",
    "price": "",
    "unit": "",
    "desc": "Familia de productos TUBO DE P.V.C. RD-26 S/INGLES. Medidas disponibles: ( 2\" ), ( 21/2\" ), ( 3\" ), ( 4\" ), ( 6\" ), ( 8\" )."
  },
  {
    "id": "p-1005",
    "name": "TUBO DE P.V.C. RD-26 S/INGLES 6 MTS",
    "category": "tuberia",
    "icon": "pipe",
    "price": "",
    "unit": "",
    "desc": "Familia de productos TUBO DE P.V.C. RD-26 S/INGLES 6 MTS. Medidas disponibles: ( 2\" )."
  },
  {
    "id": "p-1006",
    "name": "TUBO DE P.V.C. RD-32.5 S/INGLES",
    "category": "tuberia",
    "icon": "pipe",
    "price": "",
    "unit": "",
    "desc": "Familia de productos TUBO DE P.V.C. RD-32.5 S/INGLES. Medidas disponibles: ( 2\" ), ( 21/2\" ), ( 3\" ), ( 4\" ), ( 6\" ), ( 8\" ), (10\")."
  },
  {
    "id": "p-1007",
    "name": "TUBO DE P.V.C. RD-41 ABOCINADO",
    "category": "tuberia",
    "icon": "pipe",
    "price": "",
    "unit": "",
    "desc": "Familia de productos TUBO DE P.V.C. RD-41 ABOCINADO. Medidas disponibles: (2\"), (21/2), (3\"), (4\")."
  },
  {
    "id": "p-1008",
    "name": "TUBO DE P.V.C. RD-41 ABOSINADO",
    "category": "tuberia",
    "icon": "pipe",
    "price": "",
    "unit": "",
    "desc": "Familia de productos TUBO DE P.V.C. RD-41 ABOSINADO. Medidas disponibles: ( 11/2\" ), ( 2\" )."
  },
  {
    "id": "p-1009",
    "name": "TUBO DE P.V.C. RD-41 P/CEM",
    "category": "tuberia",
    "icon": "pipe",
    "price": "",
    "unit": "",
    "desc": "Familia de productos TUBO DE P.V.C. RD-41 P/CEM. Medidas disponibles: (4\")."
  },
  {
    "id": "p-1010",
    "name": "TUBO DE P.V.C. RD-41 S/INGLES",
    "category": "tuberia",
    "icon": "pipe",
    "price": "",
    "unit": "",
    "desc": "Familia de productos TUBO DE P.V.C. RD-41 S/INGLES. Medidas disponibles: ( 2\" ), ( 21/2\" ), ( 3\" ), ( 4\" ), ( 6\" ), ( 8\" ), (10\")."
  },
  {
    "id": "p-1011",
    "name": "TUBO DE P.V.C. RD-41 S/INGLES 6MTS",
    "category": "tuberia",
    "icon": "pipe",
    "price": "",
    "unit": "",
    "desc": "Familia de productos TUBO DE P.V.C. RD-41 S/INGLES 6MTS. Medidas disponibles: ( 4\" )."
  },
  {
    "id": "p-1012",
    "name": "TUBO DE P.V.C. RD-41 S/INGLES DE 6 MTS",
    "category": "tuberia",
    "icon": "pipe",
    "price": "",
    "unit": "",
    "desc": "Familia de productos TUBO DE P.V.C. RD-41 S/INGLES DE 6 MTS. Medidas disponibles: ( 3\" ), ( 6\" ), ( 8\" )."
  },
  {
    "id": "p-1013",
    "name": "TUBO DE P.V.C. RD-51 S/ING",
    "category": "tuberia",
    "icon": "pipe",
    "price": "",
    "unit": "",
    "desc": "Familia de productos TUBO DE P.V.C. RD-51 S/ING. Medidas disponibles: (4\")."
  },
  {
    "id": "p-1014",
    "name": "TUBO DE P.V.C. S-20 ALCANTARILLADO",
    "category": "alcantarillado",
    "icon": "drain",
    "price": "",
    "unit": "",
    "desc": "Familia de productos TUBO DE P.V.C. S-20 ALCANTARILLADO. Medidas disponibles: ( 10\" ), ( 12\" ), ( 14\" ), ( 16\" ), ( 18\" ), ( 24\" ), ( 4\" ), ( 6\" ), ( 8\" )."
  },
  {
    "id": "p-1015",
    "name": "TUBO DE P.V.C. S-25 ALCANTARILLADO",
    "category": "alcantarillado",
    "icon": "drain",
    "price": "",
    "unit": "",
    "desc": "Familia de productos TUBO DE P.V.C. S-25 ALCANTARILLADO. Medidas disponibles: ( 10\" ), ( 12\" ), ( 14\" ), ( 16\" ), ( 18\" ), ( 20\" ), ( 24\" ), ( 4\" ), ( 6\" ), ( 8\" )."
  },
  {
    "id": "p-1016",
    "name": "TUBO DE P.V.C. SANITARIO DE NORM. LISO",
    "category": "tuberia",
    "icon": "pipe",
    "price": "",
    "unit": "",
    "desc": "Familia de productos TUBO DE P.V.C. SANITARIO DE NORM. LISO. Medidas disponibles: ( 11/2\" ), ( 2\" ), ( 3\" ), ( 4\" ), ( 6\" ), ( 8\" )."
  },
  {
    "id": "p-1017",
    "name": "TUBO DE P.V.C. SANITARIO LIJERO LISO",
    "category": "tuberia",
    "icon": "pipe",
    "price": "",
    "unit": "",
    "desc": "Familia de productos TUBO DE P.V.C. SANITARIO LIJERO LISO. Medidas disponibles: ( 4\" )."
  },
  {
    "id": "p-1018",
    "name": "TUBO DE P.V.C. SISTEMA MAERICANO P.I.P",
    "category": "tuberia",
    "icon": "pipe",
    "price": "",
    "unit": "",
    "desc": "Familia de productos TUBO DE P.V.C. SISTEMA MAERICANO P.I.P. Medidas disponibles: ( 15\" )."
  },
  {
    "id": "p-1019",
    "name": "TUBO DE PPR TERMOFUSION 4MTS",
    "category": "tuberia",
    "icon": "pipe",
    "price": "",
    "unit": "",
    "desc": "Familia de productos TUBO DE PPR TERMOFUSION 4MTS. Medidas disponibles: ( 1 \"), ( 11/4 \"), ( 2 \")."
  },
  {
    "id": "p-1020",
    "name": "TUBO DE PVC RD-26 S/ING",
    "category": "tuberia",
    "icon": "pipe",
    "price": "",
    "unit": "",
    "desc": "Familia de productos TUBO DE PVC RD-26 S/ING. Medidas disponibles: (10\")."
  },
  {
    "id": "p-1021",
    "name": "TUBO DE PVC RD-32.5 S/INGLES",
    "category": "tuberia",
    "icon": "pipe",
    "price": "",
    "unit": "",
    "desc": "Familia de productos TUBO DE PVC RD-32.5 S/INGLES. Medidas disponibles: (12\")."
  },
  {
    "id": "p-1022",
    "name": "TUBO EN ACERO EN 1/4 DE ESPESOR",
    "category": "tuberia",
    "icon": "pipe",
    "price": "",
    "unit": "",
    "desc": "Familia de productos TUBO EN ACERO EN 1/4 DE ESPESOR. Medidas disponibles: ( 12\" )."
  },
  {
    "id": "p-1023",
    "name": "TUBO EN ACERO EN CED.40 DE 1/4\" DE ESPESOR",
    "category": "tuberia",
    "icon": "pipe",
    "price": "",
    "unit": "",
    "desc": "Familia de productos TUBO EN ACERO EN CED.40 DE 1/4\" DE ESPESOR. Medidas disponibles: ( 10\" )."
  },
  {
    "id": "p-1024",
    "name": "TUBO LISO A.C. C/COST. A-53 CED-40 4\" X 6.4 mts",
    "category": "tuberia",
    "icon": "pipe",
    "price": "",
    "unit": "",
    "desc": "Familia de productos TUBO LISO A.C. C/COST. A-53 CED-40 4\" X 6.4 mts."
  },
  {
    "id": "p-1025",
    "name": "TUBO LISO A.C. C/cost. a-53 ced-40 3\"",
    "category": "tuberia",
    "icon": "pipe",
    "price": "",
    "unit": "",
    "desc": "Familia de productos TUBO LISO A.C. C/cost. a-53 ced-40 3\"."
  },
  {
    "id": "p-1026",
    "name": "TUBO P.V.C. ALCANTARILLADO SERIE -16.5 CAMPANA",
    "category": "alcantarillado",
    "icon": "drain",
    "price": "",
    "unit": "",
    "desc": "Familia de productos TUBO P.V.C. ALCANTARILLADO SERIE -16.5 CAMPANA. Medidas disponibles: (16\")."
  },
  {
    "id": "p-1027",
    "name": "TUBO P.V.C. ALCANTARILLADO SERIE 16.5 315MM CAMPANA",
    "category": "alcantarillado",
    "icon": "drain",
    "price": "",
    "unit": "",
    "desc": "Familia de productos TUBO P.V.C. ALCANTARILLADO SERIE 16.5 315MM CAMPANA. Medidas disponibles: (12\")."
  },
  {
    "id": "p-1028",
    "name": "TUBO P.V.C. ALCANTARILLADO SERIE-16.5 CAMPANA",
    "category": "alcantarillado",
    "icon": "drain",
    "price": "",
    "unit": "",
    "desc": "Familia de productos TUBO P.V.C. ALCANTARILLADO SERIE-16.5 CAMPANA. Medidas disponibles: (10\"), (6\")."
  },
  {
    "id": "p-1029",
    "name": "TUBO PEAD 15\" X 6.10 S/W",
    "category": "tuberia",
    "icon": "pipe",
    "price": "",
    "unit": "",
    "desc": "Familia de productos TUBO PEAD 15\" X 6.10 S/W."
  },
  {
    "id": "p-1030",
    "name": "TUBO PEAD CORRUGADO 24\" X 6.10MTS",
    "category": "tuberia",
    "icon": "pipe",
    "price": "",
    "unit": "",
    "desc": "Familia de productos TUBO PEAD CORRUGADO 24\" X 6.10MTS."
  },
  {
    "id": "p-1031",
    "name": "TUBO PEAD CORRUGADO 355MM CAMPANA Y ANILLO 6.10MTS",
    "category": "tuberia",
    "icon": "pipe",
    "price": "",
    "unit": "",
    "desc": "Familia de productos TUBO PEAD CORRUGADO 355MM CAMPANA Y ANILLO 6.10MTS. Medidas disponibles: (14\")."
  },
  {
    "id": "p-1032",
    "name": "TUBO PEAD CORRUGADO 6.1MTS",
    "category": "tuberia",
    "icon": "pipe",
    "price": "",
    "unit": "",
    "desc": "Familia de productos TUBO PEAD CORRUGADO 6.1MTS. Medidas disponibles: (42\")."
  },
  {
    "id": "p-1033",
    "name": "TUBO PEAD CORRUGADO SANITARIO 6.10M",
    "category": "tuberia",
    "icon": "pipe",
    "price": "",
    "unit": "",
    "desc": "Familia de productos TUBO PEAD CORRUGADO SANITARIO 6.10M. Medidas disponibles: (60\")."
  },
  {
    "id": "p-1034",
    "name": "TUBO PEADPT CORR SW 30\" X 6.10MTS",
    "category": "tuberia",
    "icon": "pipe",
    "price": "",
    "unit": "",
    "desc": "Familia de productos TUBO PEADPT CORR SW 30\" X 6.10MTS."
  },
  {
    "id": "p-1035",
    "name": "TUBO POLIETILENO CORRUGADO SERIE 30 CAMPANA SOLIDO STORMTITE 24\" ADS 6.18 MTS LONGITUD",
    "category": "tuberia",
    "icon": "pipe",
    "price": "",
    "unit": "",
    "desc": "Familia de productos TUBO POLIETILENO CORRUGADO SERIE 30 CAMPANA SOLIDO STORMTITE 24\" ADS 6.18 MTS LONGITUD."
  },
  {
    "id": "p-1036",
    "name": "TUBO PPR TERMOFUSION 4 MTS",
    "category": "tuberia",
    "icon": "pipe",
    "price": "",
    "unit": "",
    "desc": "Familia de productos TUBO PPR TERMOFUSION 4 MTS. Medidas disponibles: (11/2\")."
  },
  {
    "id": "p-1037",
    "name": "TUBO PPR TERMOFUSION 4MTS",
    "category": "tuberia",
    "icon": "pipe",
    "price": "",
    "unit": "",
    "desc": "Familia de productos TUBO PPR TERMOFUSION 4MTS. Medidas disponibles: ( 1/2\"), ( 3/4\")."
  },
  {
    "id": "p-1038",
    "name": "TUBO TIPO CONDUIT P.V.C. LIGERO 50MM",
    "category": "tuberia",
    "icon": "pipe",
    "price": "",
    "unit": "",
    "desc": "Familia de productos TUBO TIPO CONDUIT P.V.C. LIGERO 50MM. Medidas disponibles: (2\")."
  },
  {
    "id": "p-1039",
    "name": "TUBO TIPO CONDUIT PESADO EN",
    "category": "tuberia",
    "icon": "pipe",
    "price": "",
    "unit": "",
    "desc": "Familia de productos TUBO TIPO CONDUIT PESADO EN. Medidas disponibles: (R-1)."
  },
  {
    "id": "p-1040",
    "name": "TUBO TIPO CONDUIT PESADO EN 3mts",
    "category": "tuberia",
    "icon": "pipe",
    "price": "",
    "unit": "",
    "desc": "Familia de productos TUBO TIPO CONDUIT PESADO EN 3mts. Medidas disponibles: (R-1)."
  },
  {
    "id": "p-1041",
    "name": "TUBO TIPO CONDUIT PESADO EN DE 11/2",
    "category": "tuberia",
    "icon": "pipe",
    "price": "",
    "unit": "",
    "desc": "Familia de productos TUBO TIPO CONDUIT PESADO EN DE 11/2. Medidas disponibles: ( R-1 )."
  },
  {
    "id": "p-1042",
    "name": "TUBO TIPO CONDUIT PESADO EN DE 11/4",
    "category": "tuberia",
    "icon": "pipe",
    "price": "",
    "unit": "",
    "desc": "Familia de productos TUBO TIPO CONDUIT PESADO EN DE 11/4. Medidas disponibles: (R-1)."
  },
  {
    "id": "p-1043",
    "name": "TUBO TIPO CONDUIT PESADO EN DE 3\"",
    "category": "tuberia",
    "icon": "pipe",
    "price": "",
    "unit": "",
    "desc": "Familia de productos TUBO TIPO CONDUIT PESADO EN DE 3\". Medidas disponibles: ( R-1 )."
  },
  {
    "id": "p-1044",
    "name": "TUBO TIPO CONDUIT PESADO EN DE 3/4\"",
    "category": "tuberia",
    "icon": "pipe",
    "price": "",
    "unit": "",
    "desc": "Familia de productos TUBO TIPO CONDUIT PESADO EN DE 3/4\". Medidas disponibles: ( R-1 )."
  },
  {
    "id": "p-1045",
    "name": "TUBO TIPO CONDUIT PESADO EN DE 4\"",
    "category": "tuberia",
    "icon": "pipe",
    "price": "",
    "unit": "",
    "desc": "Familia de productos TUBO TIPO CONDUIT PESADO EN DE 4\". Medidas disponibles: ( R-1 )."
  },
  {
    "id": "p-1046",
    "name": "TUERCA HEX. NC",
    "category": "fittings",
    "icon": "pipe",
    "price": "",
    "unit": "",
    "desc": "Familia de productos TUERCA HEX. NC. Medidas disponibles: (1/2\")."
  },
  {
    "id": "p-1047",
    "name": "TUERCA HEX. STD",
    "category": "fittings",
    "icon": "pipe",
    "price": "",
    "unit": "",
    "desc": "Familia de productos TUERCA HEX. STD. Medidas disponibles: 11/8."
  },
  {
    "id": "p-1048",
    "name": "TUERCA HEXAGONAL MAQ",
    "category": "fittings",
    "icon": "pipe",
    "price": "",
    "unit": "",
    "desc": "Familia de productos TUERCA HEXAGONAL MAQ. Medidas disponibles: ( 3/4\" ), (7/8)."
  },
  {
    "id": "p-1049",
    "name": "TUERCA UNION DE C.P.V.C",
    "category": "fittings",
    "icon": "pipe",
    "price": "",
    "unit": "",
    "desc": "Familia de productos TUERCA UNION DE C.P.V.C. Medidas disponibles: ( 1/2\" ), ( 3/4\" )."
  },
  {
    "id": "p-1050",
    "name": "TUERCA UNION DE C.P.V.C. CED.80",
    "category": "fittings",
    "icon": "pipe",
    "price": "",
    "unit": "",
    "desc": "Familia de productos TUERCA UNION DE C.P.V.C. CED.80. Medidas disponibles: ( 1\" ), ( 11/2\" ), ( 2\" )."
  },
  {
    "id": "p-1051",
    "name": "TUERCA UNION DE P.V.C. CED 80",
    "category": "fittings",
    "icon": "pipe",
    "price": "",
    "unit": "",
    "desc": "Familia de productos TUERCA UNION DE P.V.C. CED 80. Medidas disponibles: (21/2)."
  },
  {
    "id": "p-1052",
    "name": "TUERCA UNION DE P.V.C. CED.40",
    "category": "fittings",
    "icon": "pipe",
    "price": "",
    "unit": "",
    "desc": "Familia de productos TUERCA UNION DE P.V.C. CED.40. Medidas disponibles: ( 1\" ), ( 1/2\" ), ( 11/2\" ), ( 11/4\" ), ( 2\" ), ( 21/2\" ), ( 3\" ), ( 3/4\" ), ( 4\" )."
  },
  {
    "id": "p-1053",
    "name": "TUERCA UNION DE P.V.C. CED.80",
    "category": "fittings",
    "icon": "pipe",
    "price": "",
    "unit": "",
    "desc": "Familia de productos TUERCA UNION DE P.V.C. CED.80. Medidas disponibles: ( 1\" ), ( 1/2\" ), ( 11/2\" ), ( 11/4\" ), ( 2\" ), ( 3\" ), ( 3/4\" ), ( 4\" )."
  },
  {
    "id": "p-1054",
    "name": "TUERCA UNION DE P.V.C. ROSCADA CED 40",
    "category": "fittings",
    "icon": "pipe",
    "price": "",
    "unit": "",
    "desc": "Familia de productos TUERCA UNION DE P.V.C. ROSCADA CED 40. Medidas disponibles: (1\"), (11/2\")."
  },
  {
    "id": "p-1055",
    "name": "TUERCA UNION DE P.V.C. ROSCADA CED.40",
    "category": "fittings",
    "icon": "pipe",
    "price": "",
    "unit": "",
    "desc": "Familia de productos TUERCA UNION DE P.V.C. ROSCADA CED.40. Medidas disponibles: (2\")."
  },
  {
    "id": "p-1056",
    "name": "TUERCA UNION DE P.V.C. ROSCADA CED.80",
    "category": "fittings",
    "icon": "pipe",
    "price": "",
    "unit": "",
    "desc": "Familia de productos TUERCA UNION DE P.V.C. ROSCADA CED.80. Medidas disponibles: ( 3/4\" )."
  },
  {
    "id": "p-1057",
    "name": "TUERCA UNION GALVANIZADA",
    "category": "fittings",
    "icon": "pipe",
    "price": "",
    "unit": "",
    "desc": "Familia de productos TUERCA UNION GALVANIZADA. Medidas disponibles: (4\")."
  },
  {
    "id": "p-1058",
    "name": "TUERCA UNION GALVANIZADA 75 MM",
    "category": "fittings",
    "icon": "pipe",
    "price": "",
    "unit": "",
    "desc": "Familia de productos TUERCA UNION GALVANIZADA 75 MM. Medidas disponibles: (3\")."
  },
  {
    "id": "p-1059",
    "name": "TUERCA UNION PARA PPR",
    "category": "fittings",
    "icon": "pipe",
    "price": "",
    "unit": "",
    "desc": "Familia de productos TUERCA UNION PARA PPR. Medidas disponibles: ( 1\"), ( 1/2\"), ( 11/2\"), ( 11/4\"), ( 3/4\")."
  },
  {
    "id": "p-1060",
    "name": "TUERCE HEXAGONAL MAQ",
    "category": "fittings",
    "icon": "pipe",
    "price": "",
    "unit": "",
    "desc": "Familia de productos TUERCE HEXAGONAL MAQ. Medidas disponibles: (5/8)."
  },
  {
    "id": "p-1061",
    "name": "UN VEHICULO USADO, I10 GL PLUS, MOTOR 1.1L4-1 MPI SOHC, No. SERIE MALAM5NB0CM076859, AÑO 2012",
    "category": "fittings",
    "icon": "pipe",
    "price": "",
    "unit": "",
    "desc": "Familia de productos UN VEHICULO USADO, I10 GL PLUS, MOTOR 1.1L4-1 MPI SOHC, No. SERIE MALAM5NB0CM076859, AÑO 2012."
  },
  {
    "id": "p-1062",
    "name": "UNIDAD SEMINUEVA, FORD F-250 4x2 XLT4.6L ANDINA,AÑO 2009, NºSERIE 3FTRF17W29MA05135,NºMOTOR9MA05135",
    "category": "fittings",
    "icon": "pipe",
    "price": "",
    "unit": "",
    "desc": "Familia de productos UNIDAD SEMINUEVA, FORD F-250 4x2 XLT4.6L ANDINA,AÑO 2009, NºSERIE 3FTRF17W29MA05135,NºMOTOR9MA05135."
  },
  {
    "id": "p-1063",
    "name": "UNIDAD SEMINUEVA, TIIDA SEDAN COMFORT MT AC, MODELO 2011, MOTOR MR18703135H, SERIE3N1BC1AS9BL470879",
    "category": "fittings",
    "icon": "pipe",
    "price": "",
    "unit": "",
    "desc": "Familia de productos UNIDAD SEMINUEVA, TIIDA SEDAN COMFORT MT AC, MODELO 2011, MOTOR MR18703135H, SERIE3N1BC1AS9BL470879."
  },
  {
    "id": "p-1064",
    "name": "UNIDAD SEMINUEVA,FORD ECOSPORT XLT, AÑO 2009, N° SERIE 9BFUT35F898534780, N° MOTOR 98534780",
    "category": "fittings",
    "icon": "pipe",
    "price": "",
    "unit": "",
    "desc": "Familia de productos UNIDAD SEMINUEVA,FORD ECOSPORT XLT, AÑO 2009, N° SERIE 9BFUT35F898534780, N° MOTOR 98534780."
  },
  {
    "id": "p-1065",
    "name": "UNIDAD SEMINUEVA,NISSAN ESTACAS,MODELO 2011, MOTOR KA24479654A,SERIE 007609,BLANCO,SIMBOLO 3N6DD25T2BK",
    "category": "fittings",
    "icon": "pipe",
    "price": "",
    "unit": "",
    "desc": "Familia de productos UNIDAD SEMINUEVA,NISSAN ESTACAS,MODELO 2011, MOTOR KA24479654A,SERIE 007609,BLANCO,SIMBOLO 3N6DD25T2BK."
  },
  {
    "id": "p-1066",
    "name": "UNIDAD SEMINUEVA,TIPO NP300 ESTACAS TM DH NUM.DE SERIE-3N6DD25T2BK007609.N° MOTOR KA24479654A 2011",
    "category": "fittings",
    "icon": "pipe",
    "price": "",
    "unit": "",
    "desc": "Familia de productos UNIDAD SEMINUEVA,TIPO NP300 ESTACAS TM DH NUM.DE SERIE-3N6DD25T2BK007609.N° MOTOR KA24479654A 2011."
  },
  {
    "id": "p-1067",
    "name": "UNIDAD USADA, NISSAN ESTACAS LARGO D/H, BLANCO POLAR, MOTOR KA24387099A,No. SERIE 3N6DD14S88K028878",
    "category": "fittings",
    "icon": "pipe",
    "price": "",
    "unit": "",
    "desc": "Familia de productos UNIDAD USADA, NISSAN ESTACAS LARGO D/H, BLANCO POLAR, MOTOR KA24387099A,No. SERIE 3N6DD14S88K028878."
  },
  {
    "id": "p-1068",
    "name": "UNION BRIDADA PPR 40X40 MM",
    "category": "fittings",
    "icon": "bolt",
    "price": "",
    "unit": "",
    "desc": "Familia de productos UNION BRIDADA PPR 40X40 MM. Medidas disponibles: (11/4\")."
  },
  {
    "id": "p-1069",
    "name": "UNION BRIDADA PPR 50X50 MM",
    "category": "fittings",
    "icon": "bolt",
    "price": "",
    "unit": "",
    "desc": "Familia de productos UNION BRIDADA PPR 50X50 MM. Medidas disponibles: (11/2\")."
  },
  {
    "id": "p-1070",
    "name": "UNION BRIDADA PPR 63X63 MM",
    "category": "fittings",
    "icon": "bolt",
    "price": "",
    "unit": "",
    "desc": "Familia de productos UNION BRIDADA PPR 63X63 MM. Medidas disponibles: (2\")."
  },
  {
    "id": "p-1071",
    "name": "Unidad seminueva, Dodge atos bascio 2010, blanco cristal, Nº serie:MALAB51H7AM402251,Nº MOTOR:INDIA",
    "category": "fittings",
    "icon": "pipe",
    "price": "",
    "unit": "",
    "desc": "Familia de productos Unidad seminueva, Dodge atos bascio 2010, blanco cristal, Nº serie:MALAB51H7AM402251,Nº MOTOR:INDIA."
  },
  {
    "id": "p-1072",
    "name": "V",
    "category": "fittings",
    "icon": "pipe",
    "price": "",
    "unit": "",
    "desc": "Familia de productos V."
  },
  {
    "id": "p-1073",
    "name": "VALV. COMPUERTA BCE. F-83 URREA 125# VF 2.1/2\"",
    "category": "valvulas",
    "icon": "valve",
    "price": "",
    "unit": "",
    "desc": "Familia de productos VALV. COMPUERTA BCE. F-83 URREA 125# VF 2.1/2\"."
  },
  {
    "id": "p-1074",
    "name": "VALVULA ADM-EXP DE AIRE EN FO.FO",
    "category": "valvulas",
    "icon": "valve",
    "price": "",
    "unit": "",
    "desc": "Familia de productos VALVULA ADM-EXP DE AIRE EN FO.FO. Medidas disponibles: ( 1\" ), ( 1/2\" ), ( 2\" ), ( 3\" ), ( 3/4\" ), ( 4\" ), ( 6\" ), ( 8\" )."
  },
  {
    "id": "p-1075",
    "name": "VALVULA ADM-EXP DE AIRE EN FO.FO. COMBINADA",
    "category": "valvulas",
    "icon": "valve",
    "price": "",
    "unit": "",
    "desc": "Familia de productos VALVULA ADM-EXP DE AIRE EN FO.FO. COMBINADA. Medidas disponibles: ( 1\" ), ( 2\" ), ( 3/4\" ), (3\"), (4\")."
  },
  {
    "id": "p-1076",
    "name": "VALVULA ADM-EXP DE AIRE EN FO.FO. COMBINADA BRIDADA",
    "category": "valvulas",
    "icon": "valve",
    "price": "",
    "unit": "",
    "desc": "Familia de productos VALVULA ADM-EXP DE AIRE EN FO.FO. COMBINADA BRIDADA. Medidas disponibles: (6\"), (8\")."
  },
  {
    "id": "p-1077",
    "name": "VALVULA ADM. - EXP. DE AIRE ALUMINIO",
    "category": "valvulas",
    "icon": "valve",
    "price": "",
    "unit": "",
    "desc": "Familia de productos VALVULA ADM. - EXP. DE AIRE ALUMINIO. Medidas disponibles: ( 3\" ), ( 4\" )."
  },
  {
    "id": "p-1078",
    "name": "VALVULA ADM.- EXP. DE AIRE ALUMINIO",
    "category": "valvulas",
    "icon": "valve",
    "price": "",
    "unit": "",
    "desc": "Familia de productos VALVULA ADM.- EXP. DE AIRE ALUMINIO. Medidas disponibles: ( 2\" )."
  },
  {
    "id": "p-1079",
    "name": "VALVULA ADM.-EXP. DE AIRE EN P.V.C",
    "category": "valvulas",
    "icon": "valve",
    "price": "",
    "unit": "",
    "desc": "Familia de productos VALVULA ADM.-EXP. DE AIRE EN P.V.C. Medidas disponibles: ( 1/2\" ), ( 2\" )."
  },
  {
    "id": "p-1080",
    "name": "VALVULA AIRE DE PLASTICO ACCION SIMPLE WADE RAIN AVC100",
    "category": "valvulas",
    "icon": "valve",
    "price": "",
    "unit": "",
    "desc": "Familia de productos VALVULA AIRE DE PLASTICO ACCION SIMPLE WADE RAIN AVC100. Medidas disponibles: (1\")."
  },
  {
    "id": "p-1081",
    "name": "VALVULA AIRE P.V.C. EMECK 2\"",
    "category": "valvulas",
    "icon": "valve",
    "price": "",
    "unit": "",
    "desc": "Familia de productos VALVULA AIRE P.V.C. EMECK 2\"."
  },
  {
    "id": "p-1082",
    "name": "VALVULA ALFALFERA DE 10\" EN P.V.C",
    "category": "valvulas",
    "icon": "valve",
    "price": "",
    "unit": "",
    "desc": "Familia de productos VALVULA ALFALFERA DE 10\" EN P.V.C."
  },
  {
    "id": "p-1083",
    "name": "VALVULA ALFALFERA DE 12\" EN P.V.C",
    "category": "valvulas",
    "icon": "valve",
    "price": "",
    "unit": "",
    "desc": "Familia de productos VALVULA ALFALFERA DE 12\" EN P.V.C."
  },
  {
    "id": "p-1084",
    "name": "VALVULA ALFALFERA EN ALUMINIO CON ADAPTADOR",
    "category": "valvulas",
    "icon": "valve",
    "price": "",
    "unit": "",
    "desc": "Familia de productos VALVULA ALFALFERA EN ALUMINIO CON ADAPTADOR. Medidas disponibles: ( 10\" ), ( 12\" ), ( 8\" )."
  },
  {
    "id": "p-1085",
    "name": "VALVULA ALFALFERA EN P.V.C",
    "category": "valvulas",
    "icon": "valve",
    "price": "",
    "unit": "",
    "desc": "Familia de productos VALVULA ALFALFERA EN P.V.C. Medidas disponibles: ( 6\")."
  },
  {
    "id": "p-1086",
    "name": "VALVULA ALFALFERA EN P.V.C. P/CEMENTAR",
    "category": "valvulas",
    "icon": "valve",
    "price": "",
    "unit": "",
    "desc": "Familia de productos VALVULA ALFALFERA EN P.V.C. P/CEMENTAR. Medidas disponibles: ( 8\")."
  },
  {
    "id": "p-1087",
    "name": "VALVULA ALFALFERA INSER. EN ALUMINIO",
    "category": "valvulas",
    "icon": "valve",
    "price": "",
    "unit": "",
    "desc": "Familia de productos VALVULA ALFALFERA INSER. EN ALUMINIO. Medidas disponibles: ( 10\" ), ( 12\" ), ( 6\" )."
  },
  {
    "id": "p-1088",
    "name": "VALVULA ALFALFERA INSER. EN ALUMINO",
    "category": "valvulas",
    "icon": "valve",
    "price": "",
    "unit": "",
    "desc": "Familia de productos VALVULA ALFALFERA INSER. EN ALUMINO. Medidas disponibles: ( 8\" )."
  },
  {
    "id": "p-1089",
    "name": "VALVULA ALFALFERA ROSC. EN ALUMINIO",
    "category": "valvulas",
    "icon": "valve",
    "price": "",
    "unit": "",
    "desc": "Familia de productos VALVULA ALFALFERA ROSC. EN ALUMINIO. Medidas disponibles: ( 10\" ), ( 12\" )."
  },
  {
    "id": "p-1090",
    "name": "VALVULA ALFALFERA ROSC.EN ALUMINIO",
    "category": "valvulas",
    "icon": "valve",
    "price": "",
    "unit": "",
    "desc": "Familia de productos VALVULA ALFALFERA ROSC.EN ALUMINIO. Medidas disponibles: ( 4\" ), ( 6\" ), (8\")."
  },
  {
    "id": "p-1091",
    "name": "VALVULA ALIVIADORA DE PRESION ALUM",
    "category": "valvulas",
    "icon": "valve",
    "price": "",
    "unit": "",
    "desc": "Familia de productos VALVULA ALIVIADORA DE PRESION ALUM. Medidas disponibles: ( 3\" ), ( 4\" ), (2\")."
  },
  {
    "id": "p-1092",
    "name": "VALVULA AMERIACANA ADM.-EXPULSION P.V.C. 50MM ROSCA HEMBRA",
    "category": "valvulas",
    "icon": "valve",
    "price": "",
    "unit": "",
    "desc": "Familia de productos VALVULA AMERIACANA ADM.-EXPULSION P.V.C. 50MM ROSCA HEMBRA. Medidas disponibles: (2\")."
  },
  {
    "id": "p-1093",
    "name": "VALVULA ANTI-RETORNO -S25 160MM",
    "category": "valvulas",
    "icon": "valve",
    "price": "",
    "unit": "",
    "desc": "Familia de productos VALVULA ANTI-RETORNO -S25 160MM. Medidas disponibles: (CHECK)."
  },
  {
    "id": "p-1094",
    "name": "VALVULA ANTI-RETORNO ALCANT-S-25 315MM",
    "category": "valvulas",
    "icon": "valve",
    "price": "",
    "unit": "",
    "desc": "Familia de productos VALVULA ANTI-RETORNO ALCANT-S-25 315MM. Medidas disponibles: (CHECK)."
  },
  {
    "id": "p-1095",
    "name": "VALVULA ANTI-RETORNO ALCANT. S-25 100MM",
    "category": "valvulas",
    "icon": "valve",
    "price": "",
    "unit": "",
    "desc": "Familia de productos VALVULA ANTI-RETORNO ALCANT. S-25 100MM. Medidas disponibles: (CHECK)."
  },
  {
    "id": "p-1096",
    "name": "VALVULA ANTI-RETORNO ALCANT. S-25 200MM",
    "category": "valvulas",
    "icon": "valve",
    "price": "",
    "unit": "",
    "desc": "Familia de productos VALVULA ANTI-RETORNO ALCANT. S-25 200MM. Medidas disponibles: (CHECK)."
  },
  {
    "id": "p-1097",
    "name": "VALVULA ANTI-RETORNO ALCANT.S-25 250MM",
    "category": "valvulas",
    "icon": "valve",
    "price": "",
    "unit": "",
    "desc": "Familia de productos VALVULA ANTI-RETORNO ALCANT.S-25 250MM. Medidas disponibles: (CHECK)."
  },
  {
    "id": "p-1098",
    "name": "VALVULA BOLA AC ROSCADA F-444T WORCEDTER 1/2\"",
    "category": "valvulas",
    "icon": "valve",
    "price": "",
    "unit": "",
    "desc": "Familia de productos VALVULA BOLA AC ROSCADA F-444T WORCEDTER 1/2\"."
  },
  {
    "id": "p-1099",
    "name": "VALVULA BOLA BRONCE ROSC",
    "category": "valvulas",
    "icon": "valve",
    "price": "",
    "unit": "",
    "desc": "Familia de productos VALVULA BOLA BRONCE ROSC. Medidas disponibles: (4\")."
  },
  {
    "id": "p-1100",
    "name": "VALVULA BOLA DE C.P.V.C. EN CED.80",
    "category": "valvulas",
    "icon": "valve",
    "price": "",
    "unit": "",
    "desc": "Familia de productos VALVULA BOLA DE C.P.V.C. EN CED.80. Medidas disponibles: ( 1/2\" )."
  },
  {
    "id": "p-1101",
    "name": "VALVULA BOLA DE PLASTICO MPT X FPT P/PIVOTE",
    "category": "valvulas",
    "icon": "valve",
    "price": "",
    "unit": "",
    "desc": "Familia de productos VALVULA BOLA DE PLASTICO MPT X FPT P/PIVOTE. Medidas disponibles: (3/4\")."
  },
  {
    "id": "p-1102",
    "name": "VALVULA BOLA DOBLE UNION CPVC CED 80",
    "category": "valvulas",
    "icon": "valve",
    "price": "",
    "unit": "",
    "desc": "Familia de productos VALVULA BOLA DOBLE UNION CPVC CED 80. Medidas disponibles: (2\"), (3/4\")."
  },
  {
    "id": "p-1103",
    "name": "VALVULA BOLA DOBLE UNION DE P.V.C. CED.40",
    "category": "valvulas",
    "icon": "valve",
    "price": "",
    "unit": "",
    "desc": "Familia de productos VALVULA BOLA DOBLE UNION DE P.V.C. CED.40. Medidas disponibles: ( 2\" ), ( 21/2\" )."
  },
  {
    "id": "p-1104",
    "name": "VALVULA BOLA DOBLE UNION DE P.V.C. CED.80",
    "category": "valvulas",
    "icon": "valve",
    "price": "",
    "unit": "",
    "desc": "Familia de productos VALVULA BOLA DOBLE UNION DE P.V.C. CED.80. Medidas disponibles: ( 11/2\" ), ( 11/4\" ), ( 2\" ), ( 21/2\" ), ( 3\" ), ( 4\" )."
  },
  {
    "id": "p-1105",
    "name": "VALVULA BOLA DOBLE UNION DE P.V.C. EN CED 40",
    "category": "valvulas",
    "icon": "valve",
    "price": "",
    "unit": "",
    "desc": "Familia de productos VALVULA BOLA DOBLE UNION DE P.V.C. EN CED 40. Medidas disponibles: (1/2\"), (3/4\")."
  },
  {
    "id": "p-1106",
    "name": "VALVULA BOLA DOBLE UNION DE P.V.C. EN CED.40",
    "category": "valvulas",
    "icon": "valve",
    "price": "",
    "unit": "",
    "desc": "Familia de productos VALVULA BOLA DOBLE UNION DE P.V.C. EN CED.40. Medidas disponibles: ( 1\" )."
  },
  {
    "id": "p-1107",
    "name": "VALVULA BOLA DOBLE UNION DE P.V.C. EN CED.80",
    "category": "valvulas",
    "icon": "valve",
    "price": "",
    "unit": "",
    "desc": "Familia de productos VALVULA BOLA DOBLE UNION DE P.V.C. EN CED.80. Medidas disponibles: ( 1\" ), ( 1/2\" ), ( 3/4\" )."
  },
  {
    "id": "p-1108",
    "name": "VALVULA BOLA EN C.P.V.C. CED-80",
    "category": "valvulas",
    "icon": "valve",
    "price": "",
    "unit": "",
    "desc": "Familia de productos VALVULA BOLA EN C.P.V.C. CED-80. Medidas disponibles: (2\")."
  },
  {
    "id": "p-1109",
    "name": "VALVULA BOLA LATON 125# F-555 URREA",
    "category": "valvulas",
    "icon": "valve",
    "price": "",
    "unit": "",
    "desc": "Familia de productos VALVULA BOLA LATON 125# F-555 URREA. Medidas disponibles: (1\")."
  },
  {
    "id": "p-1110",
    "name": "VALVULA BOLA QTA DOBLE UNION 1-1/2, PVC/EPDM/TPV, GRIS CEM/ROS",
    "category": "valvulas",
    "icon": "valve",
    "price": "",
    "unit": "",
    "desc": "Familia de productos VALVULA BOLA QTA DOBLE UNION 1-1/2, PVC/EPDM/TPV, GRIS CEM/ROS."
  },
  {
    "id": "p-1111",
    "name": "VALVULA BOLA QTA DOBLE UNION 3/4\" PVC/EPDM/TPV BLANCA CEM/ROS",
    "category": "valvulas",
    "icon": "valve",
    "price": "",
    "unit": "",
    "desc": "Familia de productos VALVULA BOLA QTA DOBLE UNION 3/4\" PVC/EPDM/TPV BLANCA CEM/ROS."
  },
  {
    "id": "p-1112",
    "name": "VALVULA BOLA UNION SENCILLA DE P.V.C. C-40",
    "category": "valvulas",
    "icon": "valve",
    "price": "",
    "unit": "",
    "desc": "Familia de productos VALVULA BOLA UNION SENCILLA DE P.V.C. C-40. Medidas disponibles: (2\")."
  },
  {
    "id": "p-1113",
    "name": "VALVULA CHECK BOLA CPVC/EPDM CEM/ROS UNION DOBLE",
    "category": "valvulas",
    "icon": "valve",
    "price": "",
    "unit": "",
    "desc": "Familia de productos VALVULA CHECK BOLA CPVC/EPDM CEM/ROS UNION DOBLE. Medidas disponibles: (1\")."
  },
  {
    "id": "p-1114",
    "name": "VALVULA CHECK BOLA P.V.C. CEM-ROS DOBLE UNION",
    "category": "valvulas",
    "icon": "valve",
    "price": "",
    "unit": "",
    "desc": "Familia de productos VALVULA CHECK BOLA P.V.C. CEM-ROS DOBLE UNION. Medidas disponibles: (1\"), (11/2\")."
  },
  {
    "id": "p-1115",
    "name": "VALVULA CHECK BOLA P.V.C. HID. CEM/ROSCAR C-80",
    "category": "valvulas",
    "icon": "valve",
    "price": "",
    "unit": "",
    "desc": "Familia de productos VALVULA CHECK BOLA P.V.C. HID. CEM/ROSCAR C-80. Medidas disponibles: (2\")."
  },
  {
    "id": "p-1116",
    "name": "VALVULA CHECK BOLA PVC C80 EPDM 1\" CEM/ROSC UNION DOBLE",
    "category": "valvulas",
    "icon": "valve",
    "price": "",
    "unit": "",
    "desc": "Familia de productos VALVULA CHECK BOLA PVC C80 EPDM 1\" CEM/ROSC UNION DOBLE."
  },
  {
    "id": "p-1117",
    "name": "VALVULA CHECK BOLA PVC C80 EPDM 11/2\" CEM/ROSC UNION DOBLE",
    "category": "valvulas",
    "icon": "valve",
    "price": "",
    "unit": "",
    "desc": "Familia de productos VALVULA CHECK BOLA PVC C80 EPDM 11/2\" CEM/ROSC UNION DOBLE."
  },
  {
    "id": "p-1118",
    "name": "VALVULA CHECK BOLA PVC/EPDM CEM UNION SENCILLA",
    "category": "valvulas",
    "icon": "valve",
    "price": "",
    "unit": "",
    "desc": "Familia de productos VALVULA CHECK BOLA PVC/EPDM CEM UNION SENCILLA. Medidas disponibles: (4\")."
  },
  {
    "id": "p-1119",
    "name": "VALVULA CHECK BRIDADA ALUMINIO",
    "category": "valvulas",
    "icon": "valve",
    "price": "",
    "unit": "",
    "desc": "Familia de productos VALVULA CHECK BRIDADA ALUMINIO. Medidas disponibles: ( 10\" ), ( 12\" ), ( 3\" ), ( 4\" ), ( 6\" ), ( 8\" )."
  },
  {
    "id": "p-1120",
    "name": "VALVULA CHECK BRIDADA EN ALUMINIO",
    "category": "valvulas",
    "icon": "valve",
    "price": "",
    "unit": "",
    "desc": "Familia de productos VALVULA CHECK BRIDADA EN ALUMINIO. Medidas disponibles: ( 6\" )."
  },
  {
    "id": "p-1121",
    "name": "VALVULA CHECK DE P.V.C. C-80",
    "category": "valvulas",
    "icon": "valve",
    "price": "",
    "unit": "",
    "desc": "Familia de productos VALVULA CHECK DE P.V.C. C-80. Medidas disponibles: (3/4)."
  },
  {
    "id": "p-1122",
    "name": "VALVULA CHECK EN 315MM FO.FO. TIPO WAFLE VERTICAL",
    "category": "valvulas",
    "icon": "valve",
    "price": "",
    "unit": "",
    "desc": "Familia de productos VALVULA CHECK EN 315MM FO.FO. TIPO WAFLE VERTICAL. Medidas disponibles: (12\")."
  },
  {
    "id": "p-1123",
    "name": "VALVULA CHECK EN FO.FO. BRIDADA",
    "category": "valvulas",
    "icon": "valve",
    "price": "",
    "unit": "",
    "desc": "Familia de productos VALVULA CHECK EN FO.FO. BRIDADA. Medidas disponibles: ( 10\" ), ( 12\" ), ( 14\" ), ( 2\" ), ( 21/2\" ), ( 3\" ), ( 4\" ), ( 6\" ), ( 8\" ), (16\")."
  },
  {
    "id": "p-1124",
    "name": "VALVULA CHECK EN FO.FO. BRIDADA SELLO FLEXIBLE",
    "category": "valvulas",
    "icon": "valve",
    "price": "",
    "unit": "",
    "desc": "Familia de productos VALVULA CHECK EN FO.FO. BRIDADA SELLO FLEXIBLE. Medidas disponibles: ( 6\" ), ( 8\" )."
  },
  {
    "id": "p-1125",
    "name": "VALVULA CHECK EN P.V.C. HID COLUMPIO",
    "category": "valvulas",
    "icon": "valve",
    "price": "",
    "unit": "",
    "desc": "Familia de productos VALVULA CHECK EN P.V.C. HID COLUMPIO. Medidas disponibles: (11/2\")."
  },
  {
    "id": "p-1126",
    "name": "VALVULA CHECK EN P.V.C. HID. C-80",
    "category": "valvulas",
    "icon": "valve",
    "price": "",
    "unit": "",
    "desc": "Familia de productos VALVULA CHECK EN P.V.C. HID. C-80. Medidas disponibles: (4\"), (6\")."
  },
  {
    "id": "p-1127",
    "name": "VALVULA CHECK EN P.V.C. HID. COLUMPIO",
    "category": "valvulas",
    "icon": "valve",
    "price": "",
    "unit": "",
    "desc": "Familia de productos VALVULA CHECK EN P.V.C. HID. COLUMPIO. Medidas disponibles: ( 1\" ), ( 11/4\" ), ( 2\" ), ( 3\" ), ( 4\" ), (1/2), (3/4)."
  },
  {
    "id": "p-1128",
    "name": "VALVULA CHECK RESORTE CUERPO DE LATON",
    "category": "valvulas",
    "icon": "valve",
    "price": "",
    "unit": "",
    "desc": "Familia de productos VALVULA CHECK RESORTE CUERPO DE LATON. Medidas disponibles: (1/2\"), (11/2\"), (3/4\")."
  },
  {
    "id": "p-1129",
    "name": "VALVULA CHECK SANITARIO P/CEM",
    "category": "valvulas",
    "icon": "valve",
    "price": "",
    "unit": "",
    "desc": "Familia de productos VALVULA CHECK SANITARIO P/CEM. Medidas disponibles: (4\")."
  },
  {
    "id": "p-1130",
    "name": "VALVULA CHECK TIPO DUO CHECK",
    "category": "valvulas",
    "icon": "valve",
    "price": "",
    "unit": "",
    "desc": "Familia de productos VALVULA CHECK TIPO DUO CHECK. Medidas disponibles: (16\")."
  },
  {
    "id": "p-1131",
    "name": "VALVULA CHECK TIPO WAFLE VERTICAL",
    "category": "valvulas",
    "icon": "valve",
    "price": "",
    "unit": "",
    "desc": "Familia de productos VALVULA CHECK TIPO WAFLE VERTICAL. Medidas disponibles: (14\"), (6\")."
  },
  {
    "id": "p-1132",
    "name": "VALVULA COMPTA BCE. F-83 URREA 125 #VF 2",
    "category": "valvulas",
    "icon": "valve",
    "price": "",
    "unit": "",
    "desc": "Familia de productos VALVULA COMPTA BCE. F-83 URREA 125 #VF 2."
  },
  {
    "id": "p-1133",
    "name": "VALVULA COMPUERTA BCE. F-83 URREA 125!",
    "category": "valvulas",
    "icon": "valve",
    "price": "",
    "unit": "",
    "desc": "Familia de productos VALVULA COMPUERTA BCE. F-83 URREA 125!."
  },
  {
    "id": "p-1134",
    "name": "VALVULA COMPUERTA P.V.C. BRIDADA C-80",
    "category": "valvulas",
    "icon": "valve",
    "price": "",
    "unit": "",
    "desc": "Familia de productos VALVULA COMPUERTA P.V.C. BRIDADA C-80. Medidas disponibles: (6\")."
  },
  {
    "id": "p-1135",
    "name": "VALVULA COMPUERTA VASTAGO FIJO",
    "category": "valvulas",
    "icon": "valve",
    "price": "",
    "unit": "",
    "desc": "Familia de productos VALVULA COMPUERTA VASTAGO FIJO. Medidas disponibles: ( 10\" ), ( 12\" ), ( 14\" ), ( 16\" ), ( 18\" ), ( 2\" ), ( 20\" ), ( 21/2\" ), ( 3\" ), ( 4\" ), ( 6\" ), (24\")."
  },
  {
    "id": "p-1136",
    "name": "VALVULA COMPUERTA VASTAGO FIJO C/OP ENG",
    "category": "valvulas",
    "icon": "valve",
    "price": "",
    "unit": "",
    "desc": "Familia de productos VALVULA COMPUERTA VASTAGO FIJO C/OP ENG. Medidas disponibles: ( 30\" ), ( 36\" ), ( 48\" )."
  },
  {
    "id": "p-1137",
    "name": "VALVULA COMPUERTA VASTAGO FIJO EN 750MM CON VOLANTE",
    "category": "valvulas",
    "icon": "valve",
    "price": "",
    "unit": "",
    "desc": "Familia de productos VALVULA COMPUERTA VASTAGO FIJO EN 750MM CON VOLANTE. Medidas disponibles: (21/2\"), (30\")."
  },
  {
    "id": "p-1138",
    "name": "VALVULA COMPUERTA VASTAGO FIJO HIERRO DUCTIL",
    "category": "valvulas",
    "icon": "valve",
    "price": "",
    "unit": "",
    "desc": "Familia de productos VALVULA COMPUERTA VASTAGO FIJO HIERRO DUCTIL. Medidas disponibles: ( 8\" )."
  },
  {
    "id": "p-1139",
    "name": "VALVULA COMPUERTA VASTAGO FIJO INT. DE BRONCE",
    "category": "valvulas",
    "icon": "valve",
    "price": "",
    "unit": "",
    "desc": "Familia de productos VALVULA COMPUERTA VASTAGO FIJO INT. DE BRONCE. Medidas disponibles: 12\"."
  },
  {
    "id": "p-1140",
    "name": "VALVULA COMPUERTA VASTAGO FIJO SELLO DE BRONCE",
    "category": "valvulas",
    "icon": "valve",
    "price": "",
    "unit": "",
    "desc": "Familia de productos VALVULA COMPUERTA VASTAGO FIJO SELLO DE BRONCE. Medidas disponibles: ( 10\" ), ( 12\" ), ( 16\" ), ( 6\" ), ( 8\" ), (2\"), (3\"), (4\")."
  },
  {
    "id": "p-1141",
    "name": "VALVULA COMPUERTA VASTAGO SALIENTE",
    "category": "valvulas",
    "icon": "valve",
    "price": "",
    "unit": "",
    "desc": "Familia de productos VALVULA COMPUERTA VASTAGO SALIENTE. Medidas disponibles: ( 10\" ), ( 12\" ), ( 14\" ), ( 2\" ), ( 21/2\" ), ( 3\" ), ( 4\" ), ( 6\" ), ( 8\" )."
  },
  {
    "id": "p-1142",
    "name": "VALVULA DE ADM/EXP DE AIRE DOBLE ACCION P.V.C",
    "category": "valvulas",
    "icon": "valve",
    "price": "",
    "unit": "",
    "desc": "Familia de productos VALVULA DE ADM/EXP DE AIRE DOBLE ACCION P.V.C. Medidas disponibles: (2\")."
  },
  {
    "id": "p-1143",
    "name": "VALVULA DE AIRE ACCION SIMPLE P.V.C",
    "category": "valvulas",
    "icon": "valve",
    "price": "",
    "unit": "",
    "desc": "Familia de productos VALVULA DE AIRE ACCION SIMPLE P.V.C. Medidas disponibles: (2\"), (3\")."
  },
  {
    "id": "p-1144",
    "name": "VALVULA DE ALIVIO DE PRESION EN ALUMINIO CON RESORTE",
    "category": "valvulas",
    "icon": "valve",
    "price": "",
    "unit": "",
    "desc": "Familia de productos VALVULA DE ALIVIO DE PRESION EN ALUMINIO CON RESORTE. Medidas disponibles: ( 3\" )."
  },
  {
    "id": "p-1145",
    "name": "VALVULA DE ALIVIO RAPIDO BRIDADA",
    "category": "valvulas",
    "icon": "valve",
    "price": "",
    "unit": "",
    "desc": "Familia de productos VALVULA DE ALIVIO RAPIDO BRIDADA. Medidas disponibles: ( 2\" )."
  },
  {
    "id": "p-1146",
    "name": "VALVULA DE EXPULSION DE AIRE S/E PLASTICO ROSCA MACHO CAB. NARANJA",
    "category": "valvulas",
    "icon": "valve",
    "price": "",
    "unit": "",
    "desc": "Familia de productos VALVULA DE EXPULSION DE AIRE S/E PLASTICO ROSCA MACHO CAB. NARANJA. Medidas disponibles: (2\")."
  },
  {
    "id": "p-1147",
    "name": "VALVULA DE EXPULSION DE AIRE S/E PLASTICO ROSCA MACHO CAB.NARANJA",
    "category": "valvulas",
    "icon": "valve",
    "price": "",
    "unit": "",
    "desc": "Familia de productos VALVULA DE EXPULSION DE AIRE S/E PLASTICO ROSCA MACHO CAB.NARANJA. Medidas disponibles: (1\"), (3/4)."
  },
  {
    "id": "p-1148",
    "name": "VALVULA DE RETENCION INTERIOR BRONCE DE (18\"",
    "category": "valvulas",
    "icon": "valve",
    "price": "",
    "unit": "",
    "desc": "Familia de productos VALVULA DE RETENCION INTERIOR BRONCE DE (18\"."
  },
  {
    "id": "p-1149",
    "name": "VALVULA DUO CHECK DE DISCO INOXIDABLE",
    "category": "valvulas",
    "icon": "valve",
    "price": "",
    "unit": "",
    "desc": "Familia de productos VALVULA DUO CHECK DE DISCO INOXIDABLE. Medidas disponibles: (10\"), (12\"), (2\"), (3\"), (4\"), (6\"), (8\")."
  },
  {
    "id": "p-1150",
    "name": "VALVULA ESFERA 1\" DICA ACERO ROSCA HEMBRA CON PALANCA",
    "category": "valvulas",
    "icon": "valve",
    "price": "",
    "unit": "",
    "desc": "Familia de productos VALVULA ESFERA 1\" DICA ACERO ROSCA HEMBRA CON PALANCA."
  },
  {
    "id": "p-1151",
    "name": "VALVULA ESFERA 2\" DICA ACERO ROSCA HEMBRA CON PALANCA",
    "category": "valvulas",
    "icon": "valve",
    "price": "",
    "unit": "",
    "desc": "Familia de productos VALVULA ESFERA 2\" DICA ACERO ROSCA HEMBRA CON PALANCA."
  },
  {
    "id": "p-1152",
    "name": "VALVULA ESFERA COMP. CED.40 CEMENTAR",
    "category": "valvulas",
    "icon": "valve",
    "price": "",
    "unit": "",
    "desc": "Familia de productos VALVULA ESFERA COMP. CED.40 CEMENTAR. Medidas disponibles: ( 21/2\" )."
  },
  {
    "id": "p-1153",
    "name": "VALVULA ESFERA COMP. CED.40 TAIWAN",
    "category": "valvulas",
    "icon": "valve",
    "price": "",
    "unit": "",
    "desc": "Familia de productos VALVULA ESFERA COMP. CED.40 TAIWAN. Medidas disponibles: ( 1\" ), ( 1/2\" ), ( 11/2\" ), ( 11/4\" ), ( 2\" ), ( 3\" ), ( 3/4\" ), ( 4\" )."
  },
  {
    "id": "p-1154",
    "name": "VALVULA ESFERA COMP. CPVC",
    "category": "valvulas",
    "icon": "valve",
    "price": "",
    "unit": "",
    "desc": "Familia de productos VALVULA ESFERA COMP. CPVC. Medidas disponibles: ( 1\" ), ( 1/2\" ), ( 3/4\" )."
  },
  {
    "id": "p-1155",
    "name": "VALVULA ESFERA COMP. EN CED.80",
    "category": "valvulas",
    "icon": "valve",
    "price": "",
    "unit": "",
    "desc": "Familia de productos VALVULA ESFERA COMP. EN CED.80. Medidas disponibles: ( 3\" ), ( 4\" )."
  },
  {
    "id": "p-1156",
    "name": "VALVULA ESFERA COMP. EN CED.80 CEMENTAR",
    "category": "valvulas",
    "icon": "valve",
    "price": "",
    "unit": "",
    "desc": "Familia de productos VALVULA ESFERA COMP. EN CED.80 CEMENTAR. Medidas disponibles: ( 1\" ), ( 1/2\" ), ( 2\" ), ( 3/4\" )."
  },
  {
    "id": "p-1157",
    "name": "VALVULA ESFERA DE 1\" ROSCABLE TRIVECA",
    "category": "valvulas",
    "icon": "valve",
    "price": "",
    "unit": "",
    "desc": "Familia de productos VALVULA ESFERA DE 1\" ROSCABLE TRIVECA."
  },
  {
    "id": "p-1158",
    "name": "VALVULA ESFERA DE 1/2\" ROSCABLE TRIVECA",
    "category": "valvulas",
    "icon": "valve",
    "price": "",
    "unit": "",
    "desc": "Familia de productos VALVULA ESFERA DE 1/2\" ROSCABLE TRIVECA."
  },
  {
    "id": "p-1159",
    "name": "VALVULA ESFERA DE 11/2\" ROSCABLE TRIVECA",
    "category": "valvulas",
    "icon": "valve",
    "price": "",
    "unit": "",
    "desc": "Familia de productos VALVULA ESFERA DE 11/2\" ROSCABLE TRIVECA."
  },
  {
    "id": "p-1160",
    "name": "VALVULA ESFERA DE 3\" ROSCABLE METAUX",
    "category": "valvulas",
    "icon": "valve",
    "price": "",
    "unit": "",
    "desc": "Familia de productos VALVULA ESFERA DE 3\" ROSCABLE METAUX."
  },
  {
    "id": "p-1161",
    "name": "VALVULA ESFERA DE P.V.C. C-40 ROSCADA",
    "category": "valvulas",
    "icon": "valve",
    "price": "",
    "unit": "",
    "desc": "Familia de productos VALVULA ESFERA DE P.V.C. C-40 ROSCADA. Medidas disponibles: (11/2\")."
  },
  {
    "id": "p-1162",
    "name": "VALVULA ESFERA DE P.V.C. EN CED 40 ROSCADA",
    "category": "valvulas",
    "icon": "valve",
    "price": "",
    "unit": "",
    "desc": "Familia de productos VALVULA ESFERA DE P.V.C. EN CED 40 ROSCADA. Medidas disponibles: (2)."
  },
  {
    "id": "p-1163",
    "name": "VALVULA ESFERA DE P.V.C. EN CED.40 ROSCADA",
    "category": "valvulas",
    "icon": "valve",
    "price": "",
    "unit": "",
    "desc": "Familia de productos VALVULA ESFERA DE P.V.C. EN CED.40 ROSCADA. Medidas disponibles: ( 1\" ), ( 1/2\" ), ( 3\" ), ( 3/4\" )."
  },
  {
    "id": "p-1164",
    "name": "VALVULA ESFERA JARDIN EN BRONCE",
    "category": "valvulas",
    "icon": "valve",
    "price": "",
    "unit": "",
    "desc": "Familia de productos VALVULA ESFERA JARDIN EN BRONCE. Medidas disponibles: (1/2\")."
  },
  {
    "id": "p-1165",
    "name": "VALVULA ESFERA JARDIN EN ZINC NARIZ",
    "category": "valvulas",
    "icon": "valve",
    "price": "",
    "unit": "",
    "desc": "Familia de productos VALVULA ESFERA JARDIN EN ZINC NARIZ. Medidas disponibles: (1/2\")."
  },
  {
    "id": "p-1166",
    "name": "VALVULA ESFERA ROSCABLE TRIVECA",
    "category": "valvulas",
    "icon": "valve",
    "price": "",
    "unit": "",
    "desc": "Familia de productos VALVULA ESFERA ROSCABLE TRIVECA. Medidas disponibles: (2\"), (3/4\")."
  },
  {
    "id": "p-1167",
    "name": "VALVULA ESFERA ROSCADA CED.40",
    "category": "valvulas",
    "icon": "valve",
    "price": "",
    "unit": "",
    "desc": "Familia de productos VALVULA ESFERA ROSCADA CED.40. Medidas disponibles: ( 11/4\" )."
  },
  {
    "id": "p-1168",
    "name": "VALVULA EXPULSION DE AIRE EN FO.FO",
    "category": "valvulas",
    "icon": "valve",
    "price": "",
    "unit": "",
    "desc": "Familia de productos VALVULA EXPULSION DE AIRE EN FO.FO. Medidas disponibles: ( 1\" ), ( 1/2\" ), ( 3\" ), ( 3/4\" ), ( 4\" ), ( 8\" )."
  },
  {
    "id": "p-1169",
    "name": "VALVULA EXPULSION DE AIRE EN HIERRO DUCTIL",
    "category": "valvulas",
    "icon": "valve",
    "price": "",
    "unit": "",
    "desc": "Familia de productos VALVULA EXPULSION DE AIRE EN HIERRO DUCTIL. Medidas disponibles: ( 2\" )."
  },
  {
    "id": "p-1170",
    "name": "VALVULA EXPUSION DE AIRE EN FO.FO",
    "category": "valvulas",
    "icon": "valve",
    "price": "",
    "unit": "",
    "desc": "Familia de productos VALVULA EXPUSION DE AIRE EN FO.FO. Medidas disponibles: ( 6\" )."
  },
  {
    "id": "p-1171",
    "name": "VALVULA FLOTADOR BCE. ROSCABLE",
    "category": "valvulas",
    "icon": "valve",
    "price": "",
    "unit": "",
    "desc": "Familia de productos VALVULA FLOTADOR BCE. ROSCABLE. Medidas disponibles: (2\")."
  },
  {
    "id": "p-1172",
    "name": "VALVULA FLOTADOR BRIDADA C/EQUIPO",
    "category": "valvulas",
    "icon": "valve",
    "price": "",
    "unit": "",
    "desc": "Familia de productos VALVULA FLOTADOR BRIDADA C/EQUIPO. Medidas disponibles: ( 3\" ), ( 4\" ), (2\"), (6\")."
  },
  {
    "id": "p-1173",
    "name": "VALVULA FLOTADOR FO.FO BRIDADA 100MM",
    "category": "valvulas",
    "icon": "valve",
    "price": "",
    "unit": "",
    "desc": "Familia de productos VALVULA FLOTADOR FO.FO BRIDADA 100MM. Medidas disponibles: (4\")."
  },
  {
    "id": "p-1174",
    "name": "VALVULA GLOBO REFORZADA ROSCADA STD. C/PALANCA",
    "category": "valvulas",
    "icon": "valve",
    "price": "",
    "unit": "",
    "desc": "Familia de productos VALVULA GLOBO REFORZADA ROSCADA STD. C/PALANCA. Medidas disponibles: ( 2\" )."
  },
  {
    "id": "p-1175",
    "name": "VALVULA HIDRANTE DE ALUMINIO",
    "category": "valvulas",
    "icon": "valve",
    "price": "",
    "unit": "",
    "desc": "Familia de productos VALVULA HIDRANTE DE ALUMINIO. Medidas disponibles: ( 4\" x 4\" ), ( 6\" x 6\" ), ( 8\" x 8\" )."
  },
  {
    "id": "p-1176",
    "name": "VALVULA HIDRANTE EN ALUMINIO",
    "category": "valvulas",
    "icon": "valve",
    "price": "",
    "unit": "",
    "desc": "Familia de productos VALVULA HIDRANTE EN ALUMINIO. Medidas disponibles: ( 3\" x3\" )."
  },
  {
    "id": "p-1177",
    "name": "VALVULA MACHO CON OREJA P/CANDADO",
    "category": "valvulas",
    "icon": "valve",
    "price": "",
    "unit": "",
    "desc": "Familia de productos VALVULA MACHO CON OREJA P/CANDADO. Medidas disponibles: 3/4."
  },
  {
    "id": "p-1178",
    "name": "VALVULA MARIPOSA C-504 SIGMA FLOW 250 LBS",
    "category": "valvulas",
    "icon": "valve",
    "price": "",
    "unit": "",
    "desc": "Familia de productos VALVULA MARIPOSA C-504 SIGMA FLOW 250 LBS. Medidas disponibles: (8\")."
  },
  {
    "id": "p-1179",
    "name": "VALVULA MARIPOSA C/PALANCA CUERPO DE HIERRO Y DISCO DE ACERO INOX",
    "category": "valvulas",
    "icon": "valve",
    "price": "",
    "unit": "",
    "desc": "Familia de productos VALVULA MARIPOSA C/PALANCA CUERPO DE HIERRO Y DISCO DE ACERO INOX. Medidas disponibles: (4\")."
  },
  {
    "id": "p-1180",
    "name": "VALVULA MARIPOSA CON DISCO DE ACERO INOXIDABLE",
    "category": "valvulas",
    "icon": "valve",
    "price": "",
    "unit": "",
    "desc": "Familia de productos VALVULA MARIPOSA CON DISCO DE ACERO INOXIDABLE. Medidas disponibles: (10\"), (6\")."
  },
  {
    "id": "p-1181",
    "name": "VALVULA MARIPOSA CON OPERADOR DE ENGRANE",
    "category": "valvulas",
    "icon": "valve",
    "price": "",
    "unit": "",
    "desc": "Familia de productos VALVULA MARIPOSA CON OPERADOR DE ENGRANE. Medidas disponibles: ( 10\" ), ( 12\" ), ( 14\" ), ( 16\" ), ( 2\" ), ( 20\" ), ( 3\" ), ( 4\" ), ( 6\" ), ( 8\" ), (18\")."
  },
  {
    "id": "p-1182",
    "name": "VALVULA MARIPOSA CON OPERADOR DE ENGRANE DE P.V.C",
    "category": "valvulas",
    "icon": "valve",
    "price": "",
    "unit": "",
    "desc": "Familia de productos VALVULA MARIPOSA CON OPERADOR DE ENGRANE DE P.V.C. Medidas disponibles: (10\"), (8\")."
  },
  {
    "id": "p-1183",
    "name": "VALVULA MARIPOSA CON PALANCA",
    "category": "valvulas",
    "icon": "valve",
    "price": "",
    "unit": "",
    "desc": "Familia de productos VALVULA MARIPOSA CON PALANCA. Medidas disponibles: ( 10\" ), ( 12\" ), ( 2\" ), ( 21/2\" ), ( 3\" ), ( 4\" ), ( 6\" ), ( 8\" ), (14\")."
  },
  {
    "id": "p-1184",
    "name": "VALVULA MARIPOSA CON PALANCA DE P.V.C",
    "category": "valvulas",
    "icon": "valve",
    "price": "",
    "unit": "",
    "desc": "Familia de productos VALVULA MARIPOSA CON PALANCA DE P.V.C. Medidas disponibles: ( 6\" ), ( 8\" )."
  },
  {
    "id": "p-1185",
    "name": "VALVULA MARIPOSA CON PALANCA EN ALUMINIO",
    "category": "valvulas",
    "icon": "valve",
    "price": "",
    "unit": "",
    "desc": "Familia de productos VALVULA MARIPOSA CON PALANCA EN ALUMINIO. Medidas disponibles: ( 4\" )."
  },
  {
    "id": "p-1186",
    "name": "VALVULA MARIPOSA OP. PALANCA, PVC GRIS/PVC/EPDM",
    "category": "valvulas",
    "icon": "valve",
    "price": "",
    "unit": "",
    "desc": "Familia de productos VALVULA MARIPOSA OP. PALANCA, PVC GRIS/PVC/EPDM. Medidas disponibles: ( 4\" )."
  },
  {
    "id": "p-1187",
    "name": "VALVULA MARIPOSA OP. PALANCA, PVC GRIS/PVC/EPDM, 2\"",
    "category": "valvulas",
    "icon": "valve",
    "price": "",
    "unit": "",
    "desc": "Familia de productos VALVULA MARIPOSA OP. PALANCA, PVC GRIS/PVC/EPDM, 2\"."
  },
  {
    "id": "p-1188",
    "name": "VALVULA MARIPOSA OP. PALANCA, PVC GRIS/PVC/EPDM, 6\"",
    "category": "valvulas",
    "icon": "valve",
    "price": "",
    "unit": "",
    "desc": "Familia de productos VALVULA MARIPOSA OP. PALANCA, PVC GRIS/PVC/EPDM, 6\"."
  },
  {
    "id": "p-1189",
    "name": "VALVULA MARIPOSA OP.PALANCA,P.V.C. GRIS/EPDM",
    "category": "valvulas",
    "icon": "valve",
    "price": "",
    "unit": "",
    "desc": "Familia de productos VALVULA MARIPOSA OP.PALANCA,P.V.C. GRIS/EPDM. Medidas disponibles: (3\")."
  },
  {
    "id": "p-1190",
    "name": "VALVULA PICHANCHA EN BCE",
    "category": "valvulas",
    "icon": "valve",
    "price": "",
    "unit": "",
    "desc": "Familia de productos VALVULA PICHANCHA EN BCE. Medidas disponibles: (4\"), (6\")."
  },
  {
    "id": "p-1191",
    "name": "VALVULA PICHANCHA P.V.C. C-80",
    "category": "valvulas",
    "icon": "valve",
    "price": "",
    "unit": "",
    "desc": "Familia de productos VALVULA PICHANCHA P.V.C. C-80. Medidas disponibles: (4\"), (6\")."
  },
  {
    "id": "p-1192",
    "name": "VALVULA PPR TERMO-FUSION POR 2 L",
    "category": "valvulas",
    "icon": "valve",
    "price": "",
    "unit": "",
    "desc": "Familia de productos VALVULA PPR TERMO-FUSION POR 2 L. Medidas disponibles: (1\"), (1/2\"), (3/4\")."
  },
  {
    "id": "p-1193",
    "name": "VALVULA PPR TERMO-FUSION X2L TUBO PLUS",
    "category": "valvulas",
    "icon": "valve",
    "price": "",
    "unit": "",
    "desc": "Familia de productos VALVULA PPR TERMO-FUSION X2L TUBO PLUS. Medidas disponibles: (11/2\")."
  },
  {
    "id": "p-1194",
    "name": "VALVULA REDUCTORA Y REGULADORA DE PRESION CON PILOTO DE BCE",
    "category": "valvulas",
    "icon": "valve",
    "price": "",
    "unit": "",
    "desc": "Familia de productos VALVULA REDUCTORA Y REGULADORA DE PRESION CON PILOTO DE BCE. Medidas disponibles: ( 4\" ), ( 8\" ), (3\"), (6\")."
  },
  {
    "id": "p-1195",
    "name": "VALVULA REGULADORA DE PRESION Y CONTRAGOLPE DE ARIETE BRIDADA",
    "category": "valvulas",
    "icon": "valve",
    "price": "",
    "unit": "",
    "desc": "Familia de productos VALVULA REGULADORA DE PRESION Y CONTRAGOLPE DE ARIETE BRIDADA. Medidas disponibles: ( 2\" ), ( 3\" ), ( 4\" ), ( 6\" ), (8\")."
  },
  {
    "id": "p-1196",
    "name": "VALVULA SELENOIDE ROSCADA",
    "category": "valvulas",
    "icon": "valve",
    "price": "",
    "unit": "",
    "desc": "Familia de productos VALVULA SELENOIDE ROSCADA. Medidas disponibles: (3\")."
  },
  {
    "id": "p-1197",
    "name": "VALVULA SELENOIDE ROSCAR 24 VOLT. RAIN BIRD",
    "category": "valvulas",
    "icon": "valve",
    "price": "",
    "unit": "",
    "desc": "Familia de productos VALVULA SELENOIDE ROSCAR 24 VOLT. RAIN BIRD. Medidas disponibles: (3/4\")."
  },
  {
    "id": "p-1198",
    "name": "VALVULA SELENOIDE ROSCAR 50MM HUNTER",
    "category": "valvulas",
    "icon": "valve",
    "price": "",
    "unit": "",
    "desc": "Familia de productos VALVULA SELENOIDE ROSCAR 50MM HUNTER. Medidas disponibles: (2\")."
  },
  {
    "id": "p-1199",
    "name": "VALVULA SELENOIDE ROSCAR 50MM RAIN BIRD",
    "category": "valvulas",
    "icon": "valve",
    "price": "",
    "unit": "",
    "desc": "Familia de productos VALVULA SELENOIDE ROSCAR 50MM RAIN BIRD. Medidas disponibles: (2\")."
  },
  {
    "id": "p-1200",
    "name": "VALVULA SELENOIDE ROSCAR RAIN BIRD",
    "category": "valvulas",
    "icon": "valve",
    "price": "",
    "unit": "",
    "desc": "Familia de productos VALVULA SELENOIDE ROSCAR RAIN BIRD. Medidas disponibles: (1\"), (1.1/2\")."
  },
  {
    "id": "p-1201",
    "name": "VALVULA SOLENIDE MOD. PGA-2\"",
    "category": "valvulas",
    "icon": "valve",
    "price": "",
    "unit": "",
    "desc": "Familia de productos VALVULA SOLENIDE MOD. PGA-2\"."
  },
  {
    "id": "p-1202",
    "name": "VALVULA UNI-CHECK VERTICAL",
    "category": "valvulas",
    "icon": "valve",
    "price": "",
    "unit": "",
    "desc": "Familia de productos VALVULA UNI-CHECK VERTICAL. Medidas disponibles: ( 3\" ), (6\"), (8\")."
  },
  {
    "id": "p-1203",
    "name": "VARILLA ROSCADA GALV.DE 11/8\" X 1 MTO",
    "category": "fittings",
    "icon": "pipe",
    "price": "",
    "unit": "",
    "desc": "Familia de productos VARILLA ROSCADA GALV.DE 11/8\" X 1 MTO."
  },
  {
    "id": "p-1204",
    "name": "VEHICULO SEMINUEVO,MARCH ADVANCE TA,SERIE:3N1CK3CD2EL238713,MODELO 2014,No.MOTOR:HR16760531H,NACIONALCOLOR TURQESA,5 PASAJEROS,4 CILIDROS,GASOLINA,MARCA NISSAN",
    "category": "fittings",
    "icon": "pipe",
    "price": "",
    "unit": "",
    "desc": "Familia de productos VEHICULO SEMINUEVO,MARCH ADVANCE TA,SERIE:3N1CK3CD2EL238713,MODELO 2014,No.MOTOR:HR16760531H,NACIONALCOLOR TURQESA,5 PASAJEROS,4 CILIDROS,GASOLINA,MARCA NISSAN."
  },
  {
    "id": "p-1205",
    "name": "VEHICULO SEMINUEVO,SPARK,SERIE MA6CB6AD7GT009105, PAQ. B MANUAL, C/AIRE, MOTOR 1.2L 4 CILINDROS, MODELO 2016, COLOR PLATA BRILLANTE, TRANS. MANUAL 5 VEL. LLANTAS 15570R14, RINES DE ACERO 14, RADIO",
    "category": "fittings",
    "icon": "pipe",
    "price": "",
    "unit": "",
    "desc": "Familia de productos VEHICULO SEMINUEVO,SPARK,SERIE MA6CB6AD7GT009105, PAQ. B MANUAL, C/AIRE, MOTOR 1.2L 4 CILINDROS, MODELO 2016, COLOR PLATA BRILLANTE, TRANS. MANUAL 5 VEL. LLANTAS 15570R14, RINES DE ACERO 14, RADIO."
  },
  {
    "id": "p-1206",
    "name": "VEHICULO SEMINUEVO,VENTO STARTLINE,SERIE MEX5B2604LT071778,MARCA VOLKSWAGEN,MODELO 2020,COLOR BLANCO CANDY, MANUAL 5 VELS., N° PUERTA 4, MOTOR CLS 782069,MARCA VOLKSWAGEN, PAQUETE VENTO 1.6L",
    "category": "fittings",
    "icon": "pipe",
    "price": "",
    "unit": "",
    "desc": "Familia de productos VEHICULO SEMINUEVO,VENTO STARTLINE,SERIE MEX5B2604LT071778,MARCA VOLKSWAGEN,MODELO 2020,COLOR BLANCO CANDY, MANUAL 5 VELS., N° PUERTA 4, MOTOR CLS 782069,MARCA VOLKSWAGEN, PAQUETE VENTO 1.6L."
  },
  {
    "id": "p-1207",
    "name": "VENTA DE PICK UP USADA EN LAS CONDICIONES QUE SE ENCUENTRA, MOD. FORD RANGER CREW 2008, NUMERO DE SERIE 8AFDT50D686151032 4 CILINDROS COLOR PLATA OSTION/TELA GRIS GRAFITO",
    "category": "fittings",
    "icon": "pipe",
    "price": "",
    "unit": "",
    "desc": "Familia de productos VENTA DE PICK UP USADA EN LAS CONDICIONES QUE SE ENCUENTRA, MOD. FORD RANGER CREW 2008, NUMERO DE SERIE 8AFDT50D686151032 4 CILINDROS COLOR PLATA OSTION/TELA GRIS GRAFITO."
  },
  {
    "id": "p-1208",
    "name": "VOLANTE PARA VALVULA COMPUERTA STD",
    "category": "valvulas",
    "icon": "valve",
    "price": "",
    "unit": "",
    "desc": "Familia de productos VOLANTE PARA VALVULA COMPUERTA STD. Medidas disponibles: ( 4\" ), ( 6\" )."
  },
  {
    "id": "p-1209",
    "name": "YEE CAMP. DE P.V.C. S/MET. 2 CAMPANAS EN 30º",
    "category": "fittings",
    "icon": "pipe",
    "price": "",
    "unit": "",
    "desc": "Familia de productos YEE CAMP. DE P.V.C. S/MET. 2 CAMPANAS EN 30º. Medidas disponibles: ( 10\" x 10\" )."
  },
  {
    "id": "p-1210",
    "name": "YEE CAMP. DE P.V.C. S/METRICO",
    "category": "alcantarillado",
    "icon": "drain",
    "price": "",
    "unit": "",
    "desc": "Familia de productos YEE CAMP. DE P.V.C. S/METRICO. Medidas disponibles: ( 10\" x 10\" ), ( 10\" x 4\" ), ( 10\" x 6\" ), ( 10\" x 8\" ), ( 12\" x 10\" ), ( 12\" x 12\" ), ( 12\" x 4\" ), ( 12\" x 6\" ), ( 12\" x 8\" ), ( 14\" x 10\" ), ( 14\" x 12\" ), ( 14\" x 14\" ), ( 14\" x 6\" ), ( 14\" x 8\" ), ( 16\" x 10\" ), ( 16\" x 12\" ), ( 16\" x 14\" ), ( 16\" x16\" ), ( 16\" x8\" ), ( 6\" x 4\" ), ( 6\" x 6\" ), ( 8\" x 4\" ), ( 8\" x 6\" ), ( 8\" x 8\" )."
  },
  {
    "id": "p-1211",
    "name": "YEE DE C.P.V.C. CED-80",
    "category": "fittings",
    "icon": "pipe",
    "price": "",
    "unit": "",
    "desc": "Familia de productos YEE DE C.P.V.C. CED-80. Medidas disponibles: ( 2 X 2 ), ( 4 X 4 )."
  },
  {
    "id": "p-1212",
    "name": "YEE DE P.V.C CAMP. ALC",
    "category": "fittings",
    "icon": "pipe",
    "price": "",
    "unit": "",
    "desc": "Familia de productos YEE DE P.V.C CAMP. ALC. Medidas disponibles: ( 12\" x 6\" )."
  },
  {
    "id": "p-1213",
    "name": "YEE DE P.V.C SANITARIA ECOTUB",
    "category": "fittings",
    "icon": "pipe",
    "price": "",
    "unit": "",
    "desc": "Familia de productos YEE DE P.V.C SANITARIA ECOTUB. Medidas disponibles: (4\" X 2\")."
  },
  {
    "id": "p-1214",
    "name": "YEE DE P.V.C. ABOCINADA",
    "category": "fittings",
    "icon": "pipe",
    "price": "",
    "unit": "",
    "desc": "Familia de productos YEE DE P.V.C. ABOCINADA. Medidas disponibles: (16\" X 16\")."
  },
  {
    "id": "p-1215",
    "name": "YEE DE P.V.C. ABOCINADA ALC. P/CORRUGADO",
    "category": "fittings",
    "icon": "pipe",
    "price": "",
    "unit": "",
    "desc": "Familia de productos YEE DE P.V.C. ABOCINADA ALC. P/CORRUGADO. Medidas disponibles: 8 X 6."
  },
  {
    "id": "p-1216",
    "name": "YEE DE P.V.C. ABOCINADA S/METRICO",
    "category": "alcantarillado",
    "icon": "drain",
    "price": "",
    "unit": "",
    "desc": "Familia de productos YEE DE P.V.C. ABOCINADA S/METRICO. Medidas disponibles: ( 8\" x 8\" ), (10 X 10)."
  },
  {
    "id": "p-1217",
    "name": "YEE DE P.V.C. ABOCINADA SISTEMA METRICO",
    "category": "alcantarillado",
    "icon": "drain",
    "price": "",
    "unit": "",
    "desc": "Familia de productos YEE DE P.V.C. ABOCINADA SISTEMA METRICO. Medidas disponibles: (10\" X 8\"), (12\"X12\")."
  },
  {
    "id": "p-1218",
    "name": "YEE DE P.V.C. ABOSINADA S/AMERICANO",
    "category": "fittings",
    "icon": "pipe",
    "price": "",
    "unit": "",
    "desc": "Familia de productos YEE DE P.V.C. ABOSINADA S/AMERICANO. Medidas disponibles: ( 15\" x 15\" ), ( 15\" x 8\" )."
  },
  {
    "id": "p-1219",
    "name": "YEE DE P.V.C. ABOSINADA S/INGLES",
    "category": "fittings",
    "icon": "pipe",
    "price": "",
    "unit": "",
    "desc": "Familia de productos YEE DE P.V.C. ABOSINADA S/INGLES. Medidas disponibles: ( 2\" x 2\" )."
  },
  {
    "id": "p-1220",
    "name": "YEE DE P.V.C. ABOSINADA S/MET-ING",
    "category": "fittings",
    "icon": "pipe",
    "price": "",
    "unit": "",
    "desc": "Familia de productos YEE DE P.V.C. ABOSINADA S/MET-ING. Medidas disponibles: (10\" X 3\")."
  },
  {
    "id": "p-1221",
    "name": "YEE DE P.V.C. ABOSINADA S/METRICO",
    "category": "alcantarillado",
    "icon": "drain",
    "price": "",
    "unit": "",
    "desc": "Familia de productos YEE DE P.V.C. ABOSINADA S/METRICO. Medidas disponibles: ( 10\" x 6\" ), ( 12\" x 6\" ), ( 6\" x 2\" ), ( 8\" x 6\" ), (18\" X 6\"), (18\" X 8\"), (6\"X6\")."
  },
  {
    "id": "p-1222",
    "name": "YEE DE P.V.C. ABOSINADA SISMETA AMERICANO",
    "category": "fittings",
    "icon": "pipe",
    "price": "",
    "unit": "",
    "desc": "Familia de productos YEE DE P.V.C. ABOSINADA SISMETA AMERICANO. Medidas disponibles: ( 10\" x 10\" ), ( 12\" x 12\" )."
  },
  {
    "id": "p-1223",
    "name": "YEE DE P.V.C. ABOSINADA SISTEMA METRICO",
    "category": "alcantarillado",
    "icon": "drain",
    "price": "",
    "unit": "",
    "desc": "Familia de productos YEE DE P.V.C. ABOSINADA SISTEMA METRICO. Medidas disponibles: ( 12\" x 8\" ), ( 12\" x 8\" x 8\" ), ( 16\" x 8\" )."
  },
  {
    "id": "p-1224",
    "name": "YEE DE P.V.C. CAMP. ALC",
    "category": "fittings",
    "icon": "pipe",
    "price": "",
    "unit": "",
    "desc": "Familia de productos YEE DE P.V.C. CAMP. ALC. Medidas disponibles: ( 10\" x 10\" ), ( 10\" x 4\" ), ( 10\" x 6\"  ), ( 10\" x 8\" ), ( 12\" x 10\" ), ( 12\" x 12\" ), ( 12\" x 4\" ), ( 12\" x 8\" ), ( 4\" x 4\" ), ( 6\" x 4\" ), ( 6\" x 6\" ), ( 8\" x 4\" ), ( 8\" x 6\" ), ( 8\" x 8\" )."
  },
  {
    "id": "p-1225",
    "name": "YEE DE P.V.C. CAMP. S/INGLES",
    "category": "fittings",
    "icon": "pipe",
    "price": "",
    "unit": "",
    "desc": "Familia de productos YEE DE P.V.C. CAMP. S/INGLES. Medidas disponibles: ( 2\" x 2\" ), ( 21/2\" x 2\" ), ( 21/2\" x 2/12\" ), ( 3\" x 2\" ), ( 3\" x 21/2\" ), ( 3\" x 3\" ), ( 4\" x 2\" ), ( 4\" x 21/2\" ), ( 4\" x 3\" ), ( 4\" x 4\" ), ( 6\" x 21/2\" ), ( 6\" x 3\" ), ( 6\" x 4\" ), ( 6\" x 6\" ), ( 8\" x 3\" ), ( 8\" x 4\" ), ( 8\" x 6\" ), ( 8\" x 8\" )."
  },
  {
    "id": "p-1226",
    "name": "YEE DE P.V.C. CAMP. S/METRICO",
    "category": "alcantarillado",
    "icon": "drain",
    "price": "",
    "unit": "",
    "desc": "Familia de productos YEE DE P.V.C. CAMP. S/METRICO. Medidas disponibles: (30\"X30\")."
  },
  {
    "id": "p-1227",
    "name": "YEE DE P.V.C. CAMPANA DOBLE SISTEMA ALCANTARILLADO",
    "category": "alcantarillado",
    "icon": "drain",
    "price": "",
    "unit": "",
    "desc": "Familia de productos YEE DE P.V.C. CAMPANA DOBLE SISTEMA ALCANTARILLADO. Medidas disponibles: ( 12\" x 12\" )."
  },
  {
    "id": "p-1228",
    "name": "YEE DE P.V.C. CAMPANA DOBLE SISTEMA METRICO",
    "category": "alcantarillado",
    "icon": "drain",
    "price": "",
    "unit": "",
    "desc": "Familia de productos YEE DE P.V.C. CAMPANA DOBLE SISTEMA METRICO. Medidas disponibles: ( 8\" x 8\" )."
  },
  {
    "id": "p-1229",
    "name": "YEE DE P.V.C. CED. 80 CEMENTAR",
    "category": "fittings",
    "icon": "pipe",
    "price": "",
    "unit": "",
    "desc": "Familia de productos YEE DE P.V.C. CED. 80 CEMENTAR. Medidas disponibles: (3\")."
  },
  {
    "id": "p-1230",
    "name": "YEE DE P.V.C. CL-5 DE 20\" X 12\" CEM",
    "category": "fittings",
    "icon": "pipe",
    "price": "",
    "unit": "",
    "desc": "Familia de productos YEE DE P.V.C. CL-5 DE 20\" X 12\" CEM."
  },
  {
    "id": "p-1231",
    "name": "YEE DE P.V.C. DE 10\"PIP X 6\"MET.CEM/CAMP",
    "category": "fittings",
    "icon": "pipe",
    "price": "",
    "unit": "",
    "desc": "Familia de productos YEE DE P.V.C. DE 10\"PIP X 6\"MET.CEM/CAMP."
  },
  {
    "id": "p-1232",
    "name": "YEE DE P.V.C. EN CED-40",
    "category": "fittings",
    "icon": "pipe",
    "price": "",
    "unit": "",
    "desc": "Familia de productos YEE DE P.V.C. EN CED-40. Medidas disponibles: (11/2), (11/4)."
  },
  {
    "id": "p-1233",
    "name": "YEE DE P.V.C. EN CED.40",
    "category": "fittings",
    "icon": "pipe",
    "price": "",
    "unit": "",
    "desc": "Familia de productos YEE DE P.V.C. EN CED.40. Medidas disponibles: ( 1\" ), ( 1/2\" ), ( 2\" ), ( 3\" ), ( 3/4\" ), ( 4\" ), ( 4\"X2\" ), ( 6\" ), (8\" )."
  },
  {
    "id": "p-1234",
    "name": "YEE DE P.V.C. EN CED.80",
    "category": "fittings",
    "icon": "pipe",
    "price": "",
    "unit": "",
    "desc": "Familia de productos YEE DE P.V.C. EN CED.80. Medidas disponibles: (6\" )."
  },
  {
    "id": "p-1235",
    "name": "YEE DE P.V.C. S/M BRIDADA",
    "category": "fittings",
    "icon": "bolt",
    "price": "",
    "unit": "",
    "desc": "Familia de productos YEE DE P.V.C. S/M BRIDADA. Medidas disponibles: (6\")."
  },
  {
    "id": "p-1236",
    "name": "YEE DE P.V.C. SANIT. DOBLE C/C",
    "category": "tuberia",
    "icon": "pipe",
    "price": "",
    "unit": "",
    "desc": "Familia de productos YEE DE P.V.C. SANIT. DOBLE C/C. Medidas disponibles: ( 3\" x 3\" ), ( 4\" x 2\" ), ( 4\" x 4\" ), ( 6\" x 4\" ), ( 6\" x 6\" )."
  },
  {
    "id": "p-1237",
    "name": "YEE DE P.V.C. SANIT. ECOTUB",
    "category": "tuberia",
    "icon": "pipe",
    "price": "",
    "unit": "",
    "desc": "Familia de productos YEE DE P.V.C. SANIT. ECOTUB. Medidas disponibles: (2X2)."
  },
  {
    "id": "p-1238",
    "name": "YEE DE P.V.C. SANIT. SENCILLA",
    "category": "tuberia",
    "icon": "pipe",
    "price": "",
    "unit": "",
    "desc": "Familia de productos YEE DE P.V.C. SANIT. SENCILLA. Medidas disponibles: ( 3\" x 2\" ), ( 3\" x 3\" ), ( 4\" x 11/2\" ), ( 4\" x 3\" ), ( 6\" x 4\" ), ( 6\" x 6\" ), ( 8\" x 6\" ), ( 8\" x 8\" ), (4\" X 2\")."
  },
  {
    "id": "p-1239",
    "name": "YEE DE P.V.C. SANITARIA ECOTUB",
    "category": "fittings",
    "icon": "pipe",
    "price": "",
    "unit": "",
    "desc": "Familia de productos YEE DE P.V.C. SANITARIA ECOTUB. Medidas disponibles: ( 4\" x 4\" )."
  },
  {
    "id": "p-1240",
    "name": "YEE DE PVC ABOSINADA S/METRICO",
    "category": "alcantarillado",
    "icon": "drain",
    "price": "",
    "unit": "",
    "desc": "Familia de productos YEE DE PVC ABOSINADA S/METRICO. Medidas disponibles: (14\" X 10\")."
  },
  {
    "id": "p-1241",
    "name": "YEE DE PVC C-40",
    "category": "fittings",
    "icon": "pipe",
    "price": "",
    "unit": "",
    "desc": "Familia de productos YEE DE PVC C-40. Medidas disponibles: 8X6."
  },
  {
    "id": "p-1242",
    "name": "YEE DE PVC C-80 CEM",
    "category": "fittings",
    "icon": "pipe",
    "price": "",
    "unit": "",
    "desc": "Familia de productos YEE DE PVC C-80 CEM. Medidas disponibles: 2\"."
  },
  {
    "id": "p-1243",
    "name": "YEE P.V.C. CEDULA 80",
    "category": "fittings",
    "icon": "pipe",
    "price": "",
    "unit": "",
    "desc": "Familia de productos YEE P.V.C. CEDULA 80. Medidas disponibles: (4 X 4\")."
  },
  {
    "id": "p-1244",
    "name": "YEE SANIT. SENC. 3/CAMP",
    "category": "tuberia",
    "icon": "pipe",
    "price": "",
    "unit": "",
    "desc": "Familia de productos YEE SANIT. SENC. 3/CAMP. Medidas disponibles: ( 11/2\" x 11/2\" ), ( 2\" x 11/2\" ), ( 2\" x 2\" ), ( 4\" x 2\" ), ( 4\" x 4\" )."
  }
];
})();
