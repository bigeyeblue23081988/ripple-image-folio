export type Lang = "en" | "nl";

export const translations = {
  en: {
    nav: {
      work: "Work",
      services: "Services",
      location: "Our place",
      contact: "Contact",
      backToTop: "Bigeye Blue — back to top",
      openMenu: "Open menu",
      closeMenu: "Close menu",
    },
    intro: {
      label: "Bigeye Blue",
      lead: "Bigeye Blue makes stories that set things in motion",
      body1:
        "We believe good ideas don't come from having many people around the table. They come when the right people join forces. So we like to work small. Personal. With short lines and deep involvement. From the first thought to the final frame, we're involved.",
      body2:
        "We make documentaries, reportages and podcasts for broadcasters, cultural organisations and social initiatives.",
    },
    hero: {
      line1: "Looking beyond",
      line2: "the obvious",
      sub: "A place where people and stories meet.",
      tagline:
        "Bigeye Blue is a production house in Ghent for documentary, reportage and stories that go further than the obvious.",
      ctaSecondary: "Talk to us",
      ctaWork: "See our work",
      ctaLocation: "See our place",
      ctaProduction: "Talk about an idea",
      kicker: "Bigeye Blue, a production house in Ghent",
      overlayLine1: "We see what others don't.",
      overlayLine2: "And turn it into a story.",
    },
    showreel: {
      caption: "Showreel",
      sub: "Bigeye Blue in 30 seconds",
      soundOn: "Sound on",
      soundOff: "Sound off",
      ariaLabel: "Bigeye Blue showreel — fragments of our documentaries and productions",
    },
    figures: {
      houseCaption: "The house",
      houseSub: "Ghent, Belgium",
      houseAlt:
        "The 19th-century building in Ghent where Bigeye Blue works, at dusk, with a contemporary glass insert",
      hallCaption: "Entrance hall",
      hallAlt:
        "Entrance hall of the building in Ghent, with a floating staircase and a view through to the patio",
      gardenCaption: "The garden table",
      gardenAlt:
        "A long wooden table on cobblestones between tall green hedges and whitewashed walls",
      stairwellCaption: "Steel & glass stairwell",
      stairwellAlt:
        "Steel staircase in the whitewashed entrance hall of the building in Ghent, with light falling in along the front door",
    },
    work: {
      label: "Creative work",
      title: "Creative work",
      cta: "Talk to us about your project",
      series: {
        title: "Jong &",
        meta: "Docuseries",
        text: "Three series about young people, and what you don't see from the outside.",
        items: [
          {
            title: "Jong & op zoek naar een thuis",
            channel: "VRT MAX",
            text: "About being young without a place that feels like home.",
            links: [
              { href: "https://www.vrt.be/vrtmax/a-z/jong-en-op-zoek-naar-een-thuis/", label: "Watch on VRT MAX" },
            ],
            alt: "A young man with a backpack sitting on a stone balustrade above the railway tracks, cover of the VRT MAX docuseries Jong & op zoek naar een thuis",
          },
          {
            title: "Jong & onzichtbaar ziek",
            channel: "VRT MAX",
            text: "About being ill when nobody notices.",
            alt: "A young woman lying in a bathtub between green tiles, looking up, cover of the VRT MAX docuseries Jong & onzichtbaar ziek",
          },
          {
            title: "Jong & Eenzaam",
            channel: "VRT MAX",
            text: "About feeling alone, even among others.",
            alt: "A young man dancing on a bridge in Ghent, still from the docuseries Jong & Eenzaam for VRT MAX",
          },
        ],
      },
      items: [
        {
          title: "Rainbow Nation",
          channel: "Canvas",
          meta: "Documentary",
          text: "A documentary about LGBT rights in South Africa. Nominated for the Africa Movie Academy Awards 2024.",
          alt: "Poster of the documentary Rainbow Nation by Marieke Dermul, about LGBT rights in South Africa",
          links: [
            { href: "https://www.vrt.be/vrtnws/nl/2024/05/15/verkracht-omdat-ik-lesbisch-ben-holebi-s-in-zuid-afrika-schet/", label: "Read the article on VRT NWS" },
          ],
        },
        {
          title: "Pride is Protest!",
          channel: "Canvas",
          meta: "Documentary, 2020",
          text: "New York, fifty years after Stonewall: is Pride still a protest, or mostly a party? Made with Filip Tielens, with support from Fonds Pascal Decroos.",
          alt: "A demonstrator in New York holding two signs in front of a large trans flag, poster image of the documentary Pride is Protest!",
          links: [
            { href: "https://www.knack.be/nieuws/marieke-dermul-en-filip-tielens-over-hun-docu-de-pride-parades-blijven-nodig/", label: "Interview in Knack" },
            { href: "https://www.flandersimage.com/titles/pride-is-protest", label: "Flanders Image" },
            { href: "https://www.fondspascaldecroos.org/en/pride-protest", label: "Fonds Pascal Decroos" },
          ],
        },
        {
          title: "European Citizen Popsong",
          meta: "Creative documentary project, 2018",
          text: "A musical search across Europe: is there such a thing as feeling European? Nominated for the Filipa Bragança Award at the Edinburgh Festival Fringe, then on tour.",
          alt: "A singer with a microphone and a portable amplifier on a pebble beach beside crashing waves, from European Citizen Popsong",
          links: [
            { href: "https://festival18.summerhall.co.uk/event/european-citizen-popsong/", label: "Summerhall, Edinburgh" },
          ],
        },
      ],
    },
    proof: {
      label: "Recognition",
      title: "Work that travelled",
      items: [
        {
          k: "Africa Movie Academy Awards 2024",
          v: "Nomination — Rainbow Nation, documentary for Canvas",
        },
        {
          k: "Edinburgh Festival Fringe",
          v: "Nomination Filipa Bragança Award — European Citizen Popsong",
        },
        {
          k: "Europe and beyond",
          v: "The documentaries Pride is Protest!, Rainbow Nation and the project European Citizen Popsong toured internationally after their premieres.",
        },
      ],
    },
    about: {
      label: "Director",
      title: "Led by director Marieke Dermul",
      quote:
        "We are curious about people. About what moves them, what they do not say right away, and about the stories that stay with you.",
      bio: "Marieke Dermul makes documentaries and reportages about people you don't often hear. She has worked for Canvas, VRT MAX and VRT NWS, among others. Her films are about loneliness, illness, homelessness and LGBT rights.",
      body: "Bigeye Blue is small on purpose: a documentary maker's eye for content, the flexibility of a compact crew, and a place of our own in Ghent where an idea can grow into a finished production.",
      cta: "Talk to us",
      photoAlt: "Portrait of director Marieke Dermul, founder of Bigeye Blue",
    },
    location: {
      label: "Our place",
      titleStrong: "Our place",
      body: "Bigeye Blue works from a 19th-century building in Ghent, with whitewashed brick, steel, glass and plenty of daylight. This is where we develop our stories and now and then film for our own productions.",
    },
    clients: { label: "Clients" },
    contact: {
      label: "Contact",
      title: "Would you like to work with us?",
      body: "Do you have an idea for a reportage, a podcast, a documentary, or just an idea that could still go anywhere? Feel free to get in touch.",
      cta: "Talk to us",
    },
    ticker: [
      { label: "Documentary", href: "#work" },
      { label: "Podcast", href: "#services" },
      { label: "Reportage", href: "#work" },
      { label: "Interviews", href: "#services" },
    ],
    footer: { city: "Ghent, Belgium" },
    services: {
      ariaLabel: "Services",
      label: "Services",
      title: "What we can do for you",
      lead: "From first conversation to final cut. We have worked for VRT NWS, Canvas, VRT MAX and Motionmakers, and for cultural and civil society organisations.",
      items: [
        {
          title: "Documentary & docuseries",
          text: "From idea and pitch file to directing and editing.",
        },
        {
          title: "Reportage & video",
          text: "Short stories for news, online and social media.",
        },
        {
          title: "Podcast",
          text: "Concept, interviews, recording and editing.",
        },
        {
          title: "Editorial & articles",
          text: "Digging into subjects, checking facts and writing stories.",
        },
        {
          title: "Locations & production",
          text: "We find the right place for your story and organise the shooting day.",
        },
        {
          title: "Workshops & talks",
          text: "On interviewing, documentary making and handling vulnerable stories.",
        },
      ],
    },
    meta: {
      title: "Bigeye Blue | Documentary filmmaking & video production in Ghent",
      description:
        "Bigeye Blue is a Ghent-based production house for documentaries, video production and storytelling.",
    },
  },
  nl: {
    nav: {
      work: "Werk",
      services: "Diensten",
      location: "Onze plek",
      contact: "Contact",
      backToTop: "Bigeye Blue — terug naar boven",
      openMenu: "Menu openen",
      closeMenu: "Menu sluiten",
    },
    intro: {
      label: "Bigeye Blue",
      lead: "Bigeye Blue maakt verhalen die iets in beweging zetten",
      body1:
        "We geloven dat goede ideeën niet ontstaan omdat er veel mensen rond de tafel zitten. Ze ontstaan wanneer de juiste mensen de krachten bundelen. Dus werken we graag klein. Persoonlijk. Met korte lijnen en veel betrokkenheid. Van de eerste gedachte tot het laatste frame zijn we betrokken.",
      body2:
        "We maken documentaires, reportages en podcasts voor omroepen, culturele organisaties en maatschappelijke initiatieven.",
    },
    hero: {
      line1: "Looking beyond",
      line2: "the obvious",
      sub: "Een plek waar mensen en verhalen elkaar ontmoeten.",
      tagline:
        "Bigeye Blue is een productiehuis in Gent voor documentaires, reportages en verhalen die verder gaan dan het voor de hand liggende.",
      ctaSecondary: "Praat met ons",
      ctaWork: "Bekijk ons werk",
      ctaLocation: "Bekijk onze plek",
      ctaProduction: "Over een idee praten",
      kicker: "Bigeye Blue, productiehuis in Gent",
      overlayLine1: "We zien wat anderen niet zien.",
      overlayLine2: "En maken er een verhaal van.",
    },
    showreel: {
      caption: "Showreel",
      sub: "Bigeye Blue in 30 seconden",
      soundOn: "Geluid aan",
      soundOff: "Geluid uit",
      ariaLabel: "Showreel van Bigeye Blue — fragmenten uit onze documentaires en producties",
    },
    figures: {
      houseCaption: "Het huis",
      houseSub: "Gent, België",
      houseAlt:
        "Het 19de-eeuwse pand in Gent van waaruit Bigeye Blue werkt, bij valavond, met een hedendaagse glaspartij",
      hallCaption: "Inkomhal",
      hallAlt:
        "Inkomhal van het pand in Gent, met zwevende trap en doorkijk naar de patio",
      gardenCaption: "De tuintafel",
      gardenAlt:
        "Een lange houten tafel op kasseien, tussen hoog groen en witgekalkte muren",
      stairwellCaption: "Trappenhuis in staal & glas",
      stairwellAlt:
        "Stalen trap in de witgekalkte inkomhal van het pand in Gent, met daglicht langs de voordeur",
    },
    work: {
      label: "Creatief werk",
      title: "Creatief werk",
      cta: "Praat met ons over jouw project",
      series: {
        title: "Jong &",
        meta: "Docureeksen",
        text: "Drie reeksen over jongeren en wat je aan de buitenkant niet ziet.",
        items: [
          {
            title: "Jong & op zoek naar een thuis",
            channel: "VRT MAX",
            text: "Over jong zijn zonder een plek die als thuis voelt.",
            links: [
              { href: "https://www.vrt.be/vrtmax/a-z/jong-en-op-zoek-naar-een-thuis/", label: "Bekijk op VRT MAX" },
            ],
            alt: "Een jonge man met rugzak op een stenen balustrade boven de sporen, cover van de VRT MAX-docureeks Jong & op zoek naar een thuis",
          },
          {
            title: "Jong & onzichtbaar ziek",
            channel: "VRT MAX",
            text: "Over ziek zijn terwijl niemand het merkt.",
            alt: "Een jonge vrouw ligt in bad tussen groene tegels en kijkt omhoog, cover van de VRT MAX-docureeks Jong & onzichtbaar ziek",
          },
          {
            title: "Jong & Eenzaam",
            channel: "VRT MAX",
            text: "Over je alleen voelen, ook tussen anderen.",
            alt: "Een jonge man die danst op een brug in Gent, beeld uit de docureeks Jong & Eenzaam voor VRT MAX",
          },
        ],
      },
      items: [
        {
          title: "Rainbow Nation",
          channel: "Canvas",
          meta: "Documentaire",
          text: "Een documentaire over de lgbt-rechten in Zuid-Afrika. Genomineerd voor de Africa Movie Academy Awards 2024.",
          alt: "Affiche van de documentaire Rainbow Nation van Marieke Dermul, over de lgbt-rechten in Zuid-Afrika",
          links: [
            { href: "https://www.vrt.be/vrtnws/nl/2024/05/15/verkracht-omdat-ik-lesbisch-ben-holebi-s-in-zuid-afrika-schet/", label: "Lees het artikel op VRT NWS" },
          ],
        },
        {
          title: "Pride is Protest!",
          channel: "Canvas",
          meta: "Documentaire, 2020",
          text: "New York, vijftig jaar na Stonewall: is Pride nog een protest, of vooral een feest? Gemaakt met Filip Tielens, met steun van Fonds Pascal Decroos.",
          alt: "Een betoger in New York met twee protestborden voor een grote transvlag, affichebeeld van de documentaire Pride is Protest!",
          links: [
            { href: "https://www.knack.be/nieuws/marieke-dermul-en-filip-tielens-over-hun-docu-de-pride-parades-blijven-nodig/", label: "Interview in Knack" },
            { href: "https://www.flandersimage.com/titles/pride-is-protest", label: "Flanders Image" },
            { href: "https://www.fondspascaldecroos.org/nl/pride-is-protest", label: "Fonds Pascal Decroos" },
          ],
        },
        {
          title: "European Citizen Popsong",
          meta: "Creatief documentaireproject, 2018",
          text: "Een muzikale zoektocht door Europa: bestaat er zoiets als een Europees gevoel? Genomineerd voor de Filipa Bragança Award op het Edinburgh Festival Fringe, daarna op tournee.",
          alt: "Een zangeres met micro en draagbare versterker op een kiezelstrand naast opspattende golven, uit European Citizen Popsong",
          links: [
            { href: "https://festival18.summerhall.co.uk/event/european-citizen-popsong/", label: "Summerhall, Edinburgh" },
          ],
        },
      ],
    },
    proof: {
      label: "Erkenning",
      title: "Werk dat verder ging",
      items: [
        {
          k: "Africa Movie Academy Awards 2024",
          v: "Nominatie — Rainbow Nation, documentaire voor Canvas",
        },
        {
          k: "Edinburgh Festival Fringe",
          v: "Nominatie Filipa Bragança Award — European Citizen Popsong",
        },
        {
          k: "Europa en daarbuiten",
          v: "De documentaires Pride is Protest!, Rainbow Nation en het project European Citizen Popsong tourden internationaal na hun première.",
        },
      ],
    },
    about: {
      label: "Regisseur",
      title: "Onder leiding van regisseur Marieke Dermul",
      quote:
        "We zijn nieuwsgierig naar mensen. Naar wat hen beweegt, wat ze niet meteen vertellen en naar verhalen die blijven hangen.",
      bio: "Marieke Dermul maakt documentaires en reportages over mensen die je niet vaak hoort. Ze werkte onder meer voor Canvas, VRT MAX en VRT NWS. Haar films gaan over eenzaamheid, ziekte, thuisloosheid en lgbt-rechten.",
      body: "Bigeye Blue is bewust klein: de inhoudelijke blik van een documentairemaker, de flexibiliteit van een kleine ploeg en een eigen plek in Gent waar een idee kan uitgroeien tot een afgewerkte productie.",
      cta: "Praat met ons",
      photoAlt: "Portret van regisseur Marieke Dermul, oprichter van Bigeye Blue",
    },
    location: {
      label: "Onze plek",
      titleStrong: "Onze plek",
      body: "Bigeye Blue werkt vanuit een 19de-eeuws pand in Gent, met witgekalkte baksteen, staal, glas en veel daglicht. Hier ontwikkelen we onze verhalen en nemen we af en toe op voor onze eigen producties.",
    },
    clients: { label: "Klanten" },
    contact: {
      label: "Contact",
      title: "Wil je met ons samenwerken?",
      body: "Heb je een idee voor een reportage, een podcast, een docu of gewoon een idee dat nog alle kanten uit kan? Neem gerust contact met ons op.",
      cta: "Praat met ons",
    },
    ticker: [
      { label: "Documentaire", href: "#work" },
      { label: "Podcast", href: "#services" },
      { label: "Reportage", href: "#work" },
      { label: "Interviews", href: "#services" },
    ],
    footer: { city: "Gent, België" },
    services: {
      ariaLabel: "Diensten",
      label: "Diensten",
      title: "Wat we voor je kunnen doen",
      lead: "Van eerste gesprek tot finale montage. We werkten onder meer voor VRT NWS, Canvas, VRT MAX en Motionmakers, en voor culturele organisaties en organisaties uit het middenveld.",
      items: [
        {
          title: "Documentaire & docureeks",
          text: "Van idee en dossier tot regie en montage.",
        },
        {
          title: "Reportage & video",
          text: "Korte verhalen voor nieuws, online en sociale media.",
        },
        {
          title: "Podcast",
          text: "Concept, interviews, opname en montage.",
        },
        {
          title: "Redactie & artikels",
          text: "Onderwerpen uitspitten, feiten checken en verhalen schrijven.",
        },
        {
          title: "Locaties & productie",
          text: "We zoeken de juiste plek voor je verhaal en regelen de opnamedag.",
        },
        {
          title: "Workshops & lezingen",
          text: "Over interviewen, documentaire maken en omgaan met kwetsbare verhalen.",
        },
      ],
    },
    meta: {
      title: "Bigeye Blue | Documentaire & videoproductie in Gent",
      description:
        "Bigeye Blue is een productiehuis in Gent voor documentaires, videoproductie en storytelling.",
    },
  },
} as const;

export type Dict = (typeof translations)["en"];
