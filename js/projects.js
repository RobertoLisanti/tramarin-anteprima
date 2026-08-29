/* =========================================================================
   Dati del portfolio.
   Unico punto da toccare per aggiungere / modificare una case history.

   Campi:
     id        stringa univoca (usata nell'URL, es. #progetto=bellano)
     titolo    nome della case history
     luogo     comune / contesto
     ambito    "residenziale" | "industriale" | "condominiale"
     stato     "completato" | "in-corso"
     claim     una riga di sintesi (compare sotto il titolo nella scheda)
     testo     descrizione estesa (scheda progetto)
     cover     immagine di copertina; se null la card mostra il segnaposto
     gallery   array di immagini della scheda (la prima e a tutta larghezza)
     anno      opzionale, stringa
   ========================================================================= */

window.TRAMARIN_PROGETTI = [
  {
    id: 'carate-urio',
    titolo: 'Carate Urio',
    luogo: 'Carate Urio (CO) &ndash; Lago di Como',
    ambito: 'residenziale',
    stato: 'completato',
    claim: 'Nuova costruzione affacciata sul lago, dalla struttura alle finiture',
    testo: 'Intervento residenziale sviluppato su un versante affacciato sul lago di Como, seguito in tutte le sue fasi: opere strutturali, involucro e finiture. La posizione, il forte dislivello e la vista aperta hanno guidato ogni scelta esecutiva, con l&rsquo;obiettivo di integrare il costruito nel paesaggio senza rinunciare a comfort e qualit&agrave; dei materiali.',
    cover: 'assets/img/card/Carate-Urio-3.jpg',
    gallery: [
      'assets/img/Carate-Urio-3.jpg',
      'assets/img/Carate-Urio.jpg',
      'assets/img/Carate-Urio-2-1-scaled.jpg',
      'assets/img/Carate-Urio-4-1-scaled.jpg',
      'assets/img/Carate-Urio-5-1-scaled.jpg',
      'assets/img/Carate-Urio-6.jpg',
      'assets/img/Carate-Urio-7-scaled.jpg',
      'assets/img/Carate-Urio-8-scaled.jpg',
      'assets/img/Carate-Urio-9.jpg'
    ]
  },
  {
    id: 'bellano',
    titolo: 'Bellano',
    luogo: 'Bellano (LC) &ndash; Lago di Como',
    ambito: 'residenziale',
    stato: 'completato',
    claim: 'Intervento residenziale con vista lago',
    testo: 'Un progetto residenziale che unisce qualit&agrave; costruttiva, linee essenziali e valorizzazione del contesto paesaggistico. L&rsquo;intervento si distingue per l&rsquo;equilibrio tra architettura, materiali e panorama, con soluzioni pensate per offrire comfort abitativo, solidit&agrave; nel tempo e un dialogo armonioso con il territorio circostante.',
    cover: 'assets/img/card/Bellano-2-1-scaled.jpg',
    gallery: [
      'assets/img/Bellano-2-1-scaled.jpg',
      'assets/img/Bellano-3-scaled.jpg'
    ]
  },
  {
    id: 'cascina-moscatello',
    titolo: 'Cascina Moscatello',
    luogo: 'Brianza',
    ambito: 'residenziale',
    stato: 'completato',
    claim: 'Recupero di un corpo rurale e riuso abitativo',
    testo: 'Recupero di un fabbricato rurale trasformato in abitazione, con conservazione degli elementi che ne raccontano l&rsquo;origine: orditura lignea a vista, murature storiche e pavimentazioni tradizionali. L&rsquo;intervento ha messo in dialogo la matericit&agrave; esistente con impianti e comfort attuali, restituendo spazi caldi e pienamente vivibili.',
    cover: 'assets/img/card/Cascina-Moscatello-2-1.jpg',
    gallery: [
      'assets/img/Cascina-Moscatello-2-1.jpg',
      'assets/img/Cascina-Moscatello.jpg',
      'assets/img/Cascina-Moscatello-3.jpg',
      'assets/img/Cascina-Moscatello-4.jpg',
      'assets/img/Cascina-Moscatello-5.jpg'
    ]
  },
  {
    id: 'capannone-anzano',
    titolo: 'Capannone Anzano',
    luogo: 'Anzano del Parco (CO)',
    ambito: 'industriale',
    stato: 'completato',
    claim: 'Edificio produttivo: involucro in laterizio e ampie vetrate',
    testo: 'Realizzazione di un edificio a destinazione produttiva con copertura a volta e involucro in laterizio faccia a vista. Le grandi superfici vetrate portano luce naturale negli ambienti di lavoro, mentre l&rsquo;impianto planimetrico &egrave; stato studiato per garantire flessibilit&agrave; d&rsquo;uso, percorsi chiari e continuit&agrave; operativa.',
    cover: 'assets/img/card/Capannone-Anazano-4.jpg',
    gallery: [
      'assets/img/Capannone-Anazano-4.jpg'
    ]
  },
  {
    id: 'canzo',
    titolo: 'Canzo',
    luogo: 'Canzo (CO)',
    ambito: 'residenziale',
    stato: 'in-corso',
    claim: 'Cantiere in corso',
    testo: 'Cantiere attualmente in lavorazione. Il servizio fotografico dell&rsquo;intervento &egrave; in aggiornamento: la scheda completa sar&agrave; pubblicata alla chiusura delle principali fasi esecutive.',
    cover: null,
    gallery: []
  }
];
