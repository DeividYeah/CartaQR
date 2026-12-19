// Traducciones de la carta. Funciones puras: se usan en el servidor y en los componentes de cliente.
// La carta se escribe en español (data/bares.json) y aquí está cómo se dice cada cosa en los otros idiomas.
// Si un plato nuevo no está en el diccionario, sale en español: la carta nunca se rompe.

export const IDIOMAS = ["es", "en", "fr", "pt", "it"];
export const NOMBRES_IDIOMA = { es: "Español", en: "English", fr: "Français", pt: "Português", it: "Italiano" };

// Textos de la interfaz
const TEXTOS = {
  es: {
    avisoBarra: "Para pedir, acércate a la barra",
    agotadoHoy: "Agotado hoy",
    agotada: "agotada",
    porUd: " / ud.",
    unidad: "(Unidad)",
    uds: "uds.",
    croquetas: "croquetas",
    notaCroquetas: "Caseras. El mismo precio para todos los sabores.",
    calcTitulo: "¿Otra cantidad? Calcúlala aquí",
    calcSueltas: "A partir de la tapa también van sueltas, a {precio} cada una.",
    sabor: "Sabor",
    unaMenos: "Una menos",
    unaMas: "Una más",
    oscuro: "Oscuro",
    claro: "Claro",
    aModoOscuro: "Cambiar a modo oscuro",
    aModoClaro: "Cambiar a modo claro",
    idioma: "Idioma",
    ensenarQR: "Enseñar el QR de la carta",
    qrTitulo: "Comparte la carta",
    qrSub: "Que la escaneen desde su móvil",
    cerrar: "Cerrar",
    bienvenida: "¡Bienvenido!",
    textoPortada:
      "Gracias por venir a {bar}. Vermut de grifo y de bodega, croquetas caseras, gildas y tapas en plena Cava Baja. Echa un vistazo a la carta y, cuando lo tengas claro, acércate a la barra.",
    verCarta: "Ver la carta",
  },
  en: {
    avisoBarra: "To order, please come to the bar",
    agotadoHoy: "Sold out today",
    agotada: "sold out",
    porUd: " / pc.",
    unidad: "(Each)",
    uds: "pcs",
    croquetas: "croquettes",
    notaCroquetas: "Homemade. Same price for every flavour.",
    calcTitulo: "Another amount? Work it out here",
    calcSueltas: "Beyond the tapa you can add single ones at {precio} each.",
    sabor: "Flavour",
    unaMenos: "One less",
    unaMas: "One more",
    oscuro: "Dark",
    claro: "Light",
    aModoOscuro: "Switch to dark mode",
    aModoClaro: "Switch to light mode",
    idioma: "Language",
    ensenarQR: "Show the menu QR code",
    qrTitulo: "Share the menu",
    qrSub: "Let them scan it with their phone",
    cerrar: "Close",
    bienvenida: "Welcome!",
    textoPortada:
      "Thanks for coming to {bar}. Vermouth on tap and from the cellar, homemade croquettes, gildas and tapas right on Cava Baja. Have a look at the menu and, once you've decided, come to the bar.",
    verCarta: "See the menu",
  },
  fr: {
    avisoBarra: "Pour commander, adressez-vous au bar",
    agotadoHoy: "Épuisé aujourd'hui",
    agotada: "épuisée",
    porUd: " / pièce",
    unidad: "(À l'unité)",
    uds: "pièces",
    croquetas: "croquettes",
    notaCroquetas: "Maison. Même prix pour tous les parfums.",
    calcTitulo: "Une autre quantité ? Calculez-la ici",
    calcSueltas: "Au-delà de la tapa, on peut en ajouter à l'unité, à {precio} pièce.",
    sabor: "Parfum",
    unaMenos: "Une de moins",
    unaMas: "Une de plus",
    oscuro: "Sombre",
    claro: "Clair",
    aModoOscuro: "Passer en mode sombre",
    aModoClaro: "Passer en mode clair",
    idioma: "Langue",
    ensenarQR: "Afficher le QR code de la carte",
    qrTitulo: "Partagez la carte",
    qrSub: "Faites-la scanner avec un téléphone",
    cerrar: "Fermer",
    bienvenida: "Bienvenue !",
    textoPortada:
      "Merci d'être venu à {bar}. Vermouth à la pression et de cave, croquettes maison, gildas et tapas en plein cœur de la Cava Baja. Jetez un œil à la carte et, une fois décidé, venez commander au bar.",
    verCarta: "Voir la carte",
  },
  pt: {
    avisoBarra: "Para pedir, dirija-se ao balcão",
    agotadoHoy: "Esgotado hoje",
    agotada: "esgotada",
    porUd: " / un.",
    unidad: "(Unidade)",
    uds: "un.",
    croquetas: "croquetes",
    notaCroquetas: "Caseiros. O mesmo preço para todos os sabores.",
    calcTitulo: "Outra quantidade? Calcule aqui",
    calcSueltas: "A partir da tapa também pode pedir avulsos, a {precio} cada.",
    sabor: "Sabor",
    unaMenos: "Menos um",
    unaMas: "Mais um",
    oscuro: "Escuro",
    claro: "Claro",
    aModoOscuro: "Mudar para modo escuro",
    aModoClaro: "Mudar para modo claro",
    idioma: "Idioma",
    ensenarQR: "Mostrar o QR do menu",
    qrTitulo: "Partilhe o menu",
    qrSub: "Peça para digitalizarem com o telemóvel",
    cerrar: "Fechar",
    bienvenida: "Bem-vindo!",
    textoPortada:
      "Obrigado por visitar o {bar}. Vermute de pressão e de garrafa, croquetes caseiros, gildas e tapas em plena Cava Baja. Veja o menu e, quando decidir, dirija-se ao balcão.",
    verCarta: "Ver o menu",
  },
  it: {
    avisoBarra: "Per ordinare, rivolgiti al bancone",
    agotadoHoy: "Esaurito oggi",
    agotada: "esaurita",
    porUd: " / pz.",
    unidad: "(Al pezzo)",
    uds: "pz.",
    croquetas: "crocchette",
    notaCroquetas: "Fatte in casa. Stesso prezzo per tutti i gusti.",
    calcTitulo: "Un'altra quantità? Calcolala qui",
    calcSueltas: "Oltre la tapa si possono aggiungere singole, a {precio} l'una.",
    sabor: "Gusto",
    unaMenos: "Una in meno",
    unaMas: "Una in più",
    oscuro: "Scuro",
    claro: "Chiaro",
    aModoOscuro: "Passa alla modalità scura",
    aModoClaro: "Passa alla modalità chiara",
    idioma: "Lingua",
    ensenarQR: "Mostra il QR del menù",
    qrTitulo: "Condividi il menù",
    qrSub: "Fallo scansionare col telefono",
    cerrar: "Chiudi",
    bienvenida: "Benvenuto!",
    textoPortada:
      "Grazie per essere venuto a {bar}. Vermouth alla spina e in bottiglia, crocchette fatte in casa, gildas e tapas nel cuore della Cava Baja. Dai un'occhiata al menù e, quando hai deciso, vieni al bancone.",
    verCarta: "Vedi il menù",
  },
};

// Contenido de la carta: texto en español → [inglés, francés, portugués, italiano]
const CARTA = {
  // Secciones y formatos
  Vermuts: ["Vermouths", "Vermouths", "Vermutes", "Vermouth"],
  Croquetas: ["Croquettes", "Croquettes", "Croquetes", "Crocchette"],
  Vinos: ["Wines", "Vins", "Vinhos", "Vini"],
  "Cócteles de aperitivo": ["Aperitif cocktails", "Cocktails apéritifs", "Cocktails de aperitivo", "Cocktail aperitivo"],
  "Cócteles clásicos": ["Classic cocktails", "Cocktails classiques", "Cocktails clássicos", "Cocktail classici"],
  Bebidas: ["Drinks", "Boissons", "Bebidas", "Bevande"],
  Aperitivo: ["Aperitifs", "Apéritifs", "Aperitivos", "Aperitivi"],
  Cócteles: ["Cocktails", "Cocktails", "Cocktails", "Cocktail"],
  Vermutería: ["Vermouth bar", "Bar à vermouth", "Bar de vermute", "Vermuteria"],
  "Media ración": ["Half portion", "Demi-portion", "Meia dose", "Mezza porzione"],
  Ración: ["Portion", "Portion", "Dose", "Porzione"],

  // Vermuts
  "Zecchini de grifo · Madrid": ["Zecchini on tap · Madrid", "Zecchini à la pression · Madrid", "Zecchini de pressão · Madrid", "Zecchini alla spina · Madrid"],
  "Artesanal · Mezcla de la casa": ["Craft · House blend", "Artisanal · Mélange maison", "Artesanal · Mistura da casa", "Artigianale · Miscela della casa"],
  "Quintinye · Francia": ["Quintinye · France", "Quintinye · France", "Quintinye · França", "Quintinye · Francia"],
  "Antica Formula · Italia": ["Antica Formula · Italy", "Antica Formula · Italie", "Antica Formula · Itália", "Antica Formula · Italia"],
  "Aromático con elegantes toques especiados (canela y balsámico).": [
    "Aromatic, with elegant spicy touches (cinnamon and balsamic).",
    "Aromatique, avec d'élégantes touches épicées (cannelle et balsamique).",
    "Aromático, com elegantes toques especiados (canela e balsâmico).",
    "Aromatico, con eleganti note speziate (cannella e balsamico).",
  ],
  "Base de vermut blanco, bitter Fusetti, angostura y un toque de gin. Macerado en barrica.": [
    "White vermouth base, Fusetti bitter, angostura and a touch of gin. Barrel-aged.",
    "Base de vermouth blanc, bitter Fusetti, angostura et une touche de gin. Élevé en fût.",
    "Base de vermute branco, bitter Fusetti, angostura e um toque de gin. Macerado em barrica.",
    "Base di vermouth bianco, bitter Fusetti, angostura e un tocco di gin. Affinato in botte.",
  ],
  "Intenso aroma de cereza marrasquino, notas de pimienta negra y naranja amarga.": [
    "Intense maraschino cherry aroma, with notes of black pepper and bitter orange.",
    "Arôme intense de cerise marasquin, notes de poivre noir et d'orange amère.",
    "Aroma intenso de cereja marrasquino, notas de pimenta-preta e laranja amarga.",
    "Intenso aroma di ciliegia al maraschino, note di pepe nero e arancia amara.",
  ],
  "Notas cítricas y herbáceas sobre un fondo de madera ahumada.": [
    "Citrus and herbal notes over a smoky wood background.",
    "Notes d'agrumes et d'herbes sur un fond de bois fumé.",
    "Notas cítricas e herbáceas sobre um fundo de madeira fumada.",
    "Note agrumate ed erbacee su un fondo di legno affumicato.",
  ],
  "Profundo aroma especiado donde afloran sutiles notas de clavo y canela.": [
    "Deep spicy aroma with subtle hints of clove and cinnamon.",
    "Arôme épicé profond où affleurent de subtiles notes de clou de girofle et de cannelle.",
    "Aroma especiado profundo onde surgem notas subtis de cravinho e canela.",
    "Profondo aroma speziato da cui emergono sottili note di chiodi di garofano e cannella.",
  ],
  "Aromas a ajenjo, cassia, naranja amarga, romero y bayas de saúco.": [
    "Aromas of wormwood, cassia, bitter orange, rosemary and elderberries.",
    "Arômes d'absinthe, de cassia, d'orange amère, de romarin et de baies de sureau.",
    "Aromas de absinto, cássia, laranja amarga, alecrim e bagas de sabugueiro.",
    "Aromi di assenzio, cassia, arancia amara, rosmarino e bacche di sambuco.",
  ],
  "Aromas a frutas maduras con notas dulces a vainilla y pastelería junto a recuerdos balsámicos y especiados.": [
    "Ripe fruit aromas with sweet notes of vanilla and pastry, plus balsamic and spicy hints.",
    "Arômes de fruits mûrs, notes douces de vanille et de pâtisserie, avec des touches balsamiques et épicées.",
    "Aromas de fruta madura com notas doces de baunilha e pastelaria, e toques balsâmicos e especiados.",
    "Aromi di frutta matura con note dolci di vaniglia e pasticceria, e richiami balsamici e speziati.",
  ],
  "Mezcla de aromas de hierbas silvestres secas y de sotobosque, sutil boutique mineral.": [
    "A mix of dried wild herbs and undergrowth aromas, with a subtle mineral bouquet.",
    "Mélange d'arômes d'herbes sauvages séchées et de sous-bois, subtil bouquet minéral.",
    "Mistura de aromas de ervas silvestres secas e de bosque, com um subtil bouquet mineral.",
    "Mix di aromi di erbe selvatiche secche e sottobosco, sottile bouquet minerale.",
  ],
  "Notas a madera, hierbas y especias con recuerdos a fruta roja madura.": [
    "Notes of wood, herbs and spices with hints of ripe red fruit.",
    "Notes de bois, d'herbes et d'épices avec des touches de fruits rouges mûrs.",
    "Notas de madeira, ervas e especiarias com toques de fruta vermelha madura.",
    "Note di legno, erbe e spezie con richiami di frutta rossa matura.",
  ],
  "Aromas florales de manzanilla y menta sobre un fondo avainillado.": [
    "Floral aromas of chamomile and mint over a vanilla background.",
    "Arômes floraux de camomille et de menthe sur un fond vanillé.",
    "Aromas florais de camomila e hortelã sobre um fundo abaunilhado.",
    "Aromi floreali di camomilla e menta su un fondo vanigliato.",
  ],
  "Notas de caramelo, especias amaderadas y hierbas aromáticas, donde el ajenjo y las raíces amargas son las protagonistas.": [
    "Notes of caramel, woody spices and aromatic herbs, led by wormwood and bitter roots.",
    "Notes de caramel, d'épices boisées et d'herbes aromatiques, dominées par l'absinthe et les racines amères.",
    "Notas de caramelo, especiarias amadeiradas e ervas aromáticas, com o absinto e as raízes amargas em destaque.",
    "Note di caramello, spezie legnose ed erbe aromatiche, dove assenzio e radici amare sono protagonisti.",
  ],
  "Notas de vainilla con especias, cítricos y frutas deshidratadas.": [
    "Vanilla notes with spices, citrus and dried fruit.",
    "Notes de vanille avec épices, agrumes et fruits secs.",
    "Notas de baunilha com especiarias, citrinos e frutos desidratados.",
    "Note di vaniglia con spezie, agrumi e frutta disidratata.",
  ],

  // Croquetas
  Jamón: ["Ham", "Jambon", "Presunto", "Prosciutto"],
  Chipirón: ["Baby squid", "Petit calamar", "Lulinha", "Calamaretto"],
  "Queso Idiazábal": ["Idiazábal cheese", "Fromage Idiazábal", "Queijo Idiazábal", "Formaggio Idiazábal"],
  Chuletón: ["Prime rib steak", "Côte de bœuf", "Costeleta de vaca", "Costata di manzo"],

  // Gildas
  Anchoa: ["Anchovy", "Anchois", "Anchova", "Acciuga"],
  Boquerón: ["White anchovy", "Anchois au vinaigre", "Biqueirão", "Alice marinata"],
  "Arenque marinado": ["Marinated herring", "Hareng mariné", "Arenque marinado", "Aringa marinata"],
  "Huevo de codorniz": ["Quail egg", "Œuf de caille", "Ovo de codorniz", "Uovo di quaglia"],
  "Atún rojo": ["Bluefin tuna", "Thon rouge", "Atum-rabilho", "Tonno rosso"],
  Pulpo: ["Octopus", "Poulpe", "Polvo", "Polpo"],
  Matrimonio: [
    "Matrimonio (anchovy and white anchovy)",
    "Matrimonio (anchois et anchois au vinaigre)",
    "Matrimonio (anchova e biqueirão)",
    "Matrimonio (acciuga e alice marinata)",
  ],

  // Tapas
  "Ensaladilla rusa": ["Russian salad", "Salade russe", "Salada russa", "Insalata russa"],
  "Queso manchego": ["Manchego cheese", "Fromage manchego", "Queijo manchego", "Formaggio manchego"],
  "Tabla de embutido": ["Cured meats board", "Planche de charcuterie", "Tábua de enchidos", "Tagliere di salumi"],
  "Jamón de bellota (50 g)": [
    "Acorn-fed Iberian ham (50 g)",
    "Jambon ibérique de bellota (50 g)",
    "Presunto ibérico de bolota (50 g)",
    "Prosciutto iberico di ghianda (50 g)",
  ],
  "Anchoas de Santoña": ["Santoña anchovies", "Anchois de Santoña", "Anchovas de Santoña", "Acciughe di Santoña"],
  "Boquerones en vinagre": ["White anchovies in vinegar", "Anchois marinés au vinaigre", "Biqueirões em vinagre", "Alici marinate all'aceto"],
  "Cecina de León (50 g)": [
    "Cured beef from León (50 g)",
    "Bœuf séché de León (50 g)",
    "Carne de vaca curada de León (50 g)",
    "Manzo stagionato di León (50 g)",
  ],
  "Tomate con ventresca": ["Tomato with tuna belly", "Tomate et ventrèche de thon", "Tomate com ventresca de atum", "Pomodoro con ventresca di tonno"],

  // Vinos
  "Vino blanco": ["White wine", "Vin blanc", "Vinho branco", "Vino bianco"],
  "Vino tinto": ["Red wine", "Vin rouge", "Vinho tinto", "Vino rosso"],
  "Vino espumoso": ["Sparkling wine", "Vin pétillant", "Vinho espumante", "Vino spumante"],
  "Verdejo, albariño, godello o semidulce.": [
    "Verdejo, albariño, godello or medium-sweet.",
    "Verdejo, albariño, godello ou demi-sec.",
    "Verdejo, albariño, godello ou meio-doce.",
    "Verdejo, albariño, godello o amabile.",
  ],
  "Rioja, Ribera o Toro.": ["Rioja, Ribera or Toro.", "Rioja, Ribera ou Toro.", "Rioja, Ribera ou Toro.", "Rioja, Ribera o Toro."],

  // Cócteles
  "Licor de flor de saúco, cava y soda.": [
    "Elderflower liqueur, cava and soda.",
    "Liqueur de fleur de sureau, cava et soda.",
    "Licor de flor de sabugueiro, cava e soda.",
    "Liquore ai fiori di sambuco, cava e soda.",
  ],
  "Martini Bianco, cava y soda.": ["Martini Bianco, cava and soda.", "Martini Bianco, cava et soda.", "Martini Bianco, cava e soda.", "Martini Bianco, cava e soda."],
  "Martini Rosso, Bombay Sapphire y Martini Bitter.": [
    "Martini Rosso, Bombay Sapphire and Martini Bitter.",
    "Martini Rosso, Bombay Sapphire et Martini Bitter.",
    "Martini Rosso, Bombay Sapphire e Martini Bitter.",
    "Martini Rosso, Bombay Sapphire e Martini Bitter.",
  ],
  "Martini Rosso, Martini Bitter y soda.": [
    "Martini Rosso, Martini Bitter and soda.",
    "Martini Rosso, Martini Bitter et soda.",
    "Martini Rosso, Martini Bitter e soda.",
    "Martini Rosso, Martini Bitter e soda.",
  ],
  "Aperol, cava y soda.": ["Aperol, cava and soda.", "Aperol, cava et soda.", "Aperol, cava e soda.", "Aperol, cava e soda."],
  "Tequila Patrón Reposado, soda de pomelo y pomelo.": [
    "Patrón Reposado tequila, grapefruit soda and grapefruit.",
    "Tequila Patrón Reposado, soda au pamplemousse et pamplemousse.",
    "Tequila Patrón Reposado, soda de toranja e toranja.",
    "Tequila Patrón Reposado, soda al pompelmo e pompelmo.",
  ],
  "Ron Bacardí, azúcar, lima y soda.": [
    "Bacardí rum, sugar, lime and soda.",
    "Rhum Bacardí, sucre, citron vert et soda.",
    "Rum Bacardí, açúcar, lima e soda.",
    "Rum Bacardí, zucchero, lime e soda.",
  ],
  "Ron Bacardí, lima y azúcar.": [
    "Bacardí rum, lime and sugar.",
    "Rhum Bacardí, citron vert et sucre.",
    "Rum Bacardí, lima e açúcar.",
    "Rum Bacardí, lime e zucchero.",
  ],
  "Vodka, licor de café, espresso y azúcar.": [
    "Vodka, coffee liqueur, espresso and sugar.",
    "Vodka, liqueur de café, espresso et sucre.",
    "Vodka, licor de café, espresso e açúcar.",
    "Vodka, liquore al caffè, espresso e zucchero.",
  ],
  "Ron Bacardí, zumo de piña, crema de coco y lima.": [
    "Bacardí rum, pineapple juice, coconut cream and lime.",
    "Rhum Bacardí, jus d'ananas, crème de coco et citron vert.",
    "Rum Bacardí, sumo de ananás, creme de coco e lima.",
    "Rum Bacardí, succo d'ananas, crema di cocco e lime.",
  ],
  "Tequila Patrón Silver, triple sec y lima.": [
    "Patrón Silver tequila, triple sec and lime.",
    "Tequila Patrón Silver, triple sec et citron vert.",
    "Tequila Patrón Silver, triple sec e lima.",
    "Tequila Patrón Silver, triple sec e lime.",
  ],

  // Bebidas
  "Cerveza mediana": ["Draught beer (medium)", "Bière pression (moyenne)", "Cerveja de pressão (média)", "Birra alla spina (media)"],
  Tercio: ["Bottled beer (33 cl)", "Bière en bouteille (33 cl)", "Cerveja de garrafa (33 cl)", "Birra in bottiglia (33 cl)"],
  "Tercio sin alcohol / sin gluten": [
    "Alcohol-free / gluten-free beer (33 cl)",
    "Bière sans alcool / sans gluten (33 cl)",
    "Cerveja sem álcool / sem glúten (33 cl)",
    "Birra analcolica / senza glutine (33 cl)",
  ],
  Refrescos: ["Soft drinks", "Sodas", "Refrigerantes", "Bibite"],
  Zumos: ["Juices", "Jus de fruits", "Sumos", "Succhi"],
  "Tinto de verano": [
    "Tinto de verano (red wine with lemon soda)",
    "Tinto de verano (vin rouge et limonade)",
    "Tinto de verano (vinho tinto com gasosa)",
    "Tinto de verano (vino rosso con gassosa)",
  ],
  Sangría: ["Sangria", "Sangria", "Sangria", "Sangria"],
};

// Idioma válido o español
export function idiomaValido(codigo) {
  return IDIOMAS.includes(codigo) ? codigo : "es";
}

// Texto de la interfaz. Los {huecos} se rellenan con los datos: t("en", "textoPortada", { bar: "La Bolita Negra" })
export function t(idioma, clave, datos = {}) {
  const texto = TEXTOS[idiomaValido(idioma)][clave] ?? TEXTOS.es[clave];
  return texto.replace(/\{(\w+)\}/g, (_, hueco) => datos[hueco] ?? "");
}

// Un texto de la carta (plato, descripción, sección...). Si no hay traducción, se queda en español
export function traducir(idioma, texto) {
  if (!texto || idioma === "es") return texto;
  const traducciones = CARTA[texto];
  return traducciones?.[IDIOMAS.indexOf(idioma) - 1] ?? texto;
}

// Elige idioma: el que eligió el cliente (cookie) o, si no, el de su móvil (cabecera Accept-Language)
export function elegirIdioma(cookie, acceptLanguage = "") {
  if (IDIOMAS.includes(cookie)) return cookie;
  const delMovil = acceptLanguage
    .split(",")
    .map((parte) => parte.trim().slice(0, 2).toLowerCase())
    .find((codigo) => IDIOMAS.includes(codigo));
  return delMovil ?? "es";
}
