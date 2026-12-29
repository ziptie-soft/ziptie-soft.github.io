import type { Locale } from './locales.js';

export interface LegalSection {
  title: string;
  /** Paragraphs of plain text. */
  body: readonly string[];
}

/** Copy of the legal notice and privacy notice; the business details come from `legalEntity`. */
export interface LegalMessages {
  /** Footer link labels. */
  links: { notice: string; privacy: string };
  /** "Last updated" label before the revision date. */
  revised: string;
  /** Placeholder for details assembled by script (seen without JavaScript). */
  hidden: string;
  /** Markdown copy: the details are only on the HTML page. */
  onPage: string;
  notice: {
    title: string;
    description: string;
    labels: {
      provider: string;
      form: string;
      address: string;
      nip: string;
      vatEu: string;
      eDelivery: string;
      contact: string;
    };
    formValue: string;
    sections: readonly LegalSection[];
  };
  privacy: {
    title: string;
    description: string;
    controllerTitle: string;
    controllerText: string;
    sections: readonly LegalSection[];
  };
}

const en: LegalMessages = {
  links: { notice: 'Legal notice', privacy: 'Privacy' },
  revised: 'Last updated',
  hidden: '[enable JavaScript to view]',
  onPage: 'shown on the web page',
  notice: {
    title: 'Legal notice',
    description:
      'Legal notice of ZipTie Soft: service provider, address, tax and VAT identification and contact details.',
    labels: {
      provider: 'Service provider',
      form: 'Legal form',
      address: 'Address',
      nip: 'Tax ID (NIP)',
      vatEu: 'EU VAT ID',
      eDelivery: 'e-Delivery address (e-Doręczenia)',
      contact: 'Contact',
    },
    formValue:
      'Sole proprietorship registered in the Polish business register (CEIDG)',
    sections: [
      {
        title: 'External links',
        body: [
          'This website links to other sites, such as GitHub and npm. Their operators alone are responsible for their content.',
        ],
      },
      {
        title: 'Copyright',
        body: [
          'Text and images on this website are licensed under CC BY 4.0 and its source code under the MIT license. Third-party logos and trademarks belong to their owners and are not covered by these licenses.',
        ],
      },
    ],
  },
  privacy: {
    title: 'Privacy notice',
    description:
      'How the ZipTie Soft website handles personal data: no cookies, cookieless statistics, hosting on GitHub Pages and Cloudflare, and your GDPR rights.',
    controllerTitle: 'Controller',
    controllerText:
      'The controller of personal data processed on this website is:',
    sections: [
      {
        title: 'In short',
        body: [
          'This website uses no cookies, tracking, advertising or contact forms, and stores nothing on your device. The only personal data processed are the technical data your browser sends when it loads a page, and whatever you send us by e-mail. Visits are counted with cookieless, aggregate statistics.',
        ],
      },
      {
        title: 'Web analytics',
        body: [
          'We use Cloudflare Web Analytics to count visits and measure page performance. Its script sets no cookies, uses no local storage and does not fingerprint or track you across sites; it sends the visited page, referrer, browser type and timing data, and Cloudflare reports them to us only as aggregate statistics. The legal basis is our legitimate interest in understanding how the site is used and keeping it fast (Art. 6(1)(f) GDPR).',
        ],
      },
      {
        title: 'Hosting and delivery',
        body: [
          'The site is hosted on GitHub Pages (GitHub, Inc., USA) and delivered through the Cloudflare network (Cloudflare, Inc., USA). To deliver pages and protect the site from abuse, they process your IP address, the requested address, date and time, referrer and browser identification, and may keep them in server logs for a short time.',
          'The legal basis is our legitimate interest in a secure, working website (Art. 6(1)(f) GDPR). Both providers may process data in the USA; such transfers rely on the EU–US Data Privacy Framework or the European Commission’s standard contractual clauses.',
        ],
      },
      {
        title: 'Language detection',
        body: [
          'When you open the English home page, a small script reads the preferred languages set in your browser and may forward you to a matching language version. This happens only in your browser; nothing is stored or sent.',
        ],
      },
      {
        title: 'E-mail',
        body: [
          'If you e-mail us, we use your address and message to reply and to handle your enquiry (Art. 6(1)(b) GDPR for project enquiries, otherwise Art. 6(1)(f) GDPR). We keep the correspondence for as long as this requires and as statutory retention periods, such as for tax records, demand.',
        ],
      },
      {
        title: 'Links to other sites',
        body: [
          'Links to GitHub, npm and other sites send them data only once you follow the link; their own privacy policies apply there.',
        ],
      },
      {
        title: 'Your rights',
        body: [
          'You have the right to access, rectify and erase your data, to restrict its processing, to data portability, and to object to processing based on legitimate interest. To exercise them, write to the e-mail address above.',
          'You can also lodge a complaint with a supervisory authority; in Poland this is the President of the Personal Data Protection Office (UODO), ul. Stawki 2, 00-193 Warszawa, uodo.gov.pl.',
        ],
      },
    ],
  },
};

const es: LegalMessages = {
  links: { notice: 'Aviso legal', privacy: 'Privacidad' },
  revised: 'Última actualización',
  hidden: '[active JavaScript para verlo]',
  onPage: 'se muestra en la página web',
  notice: {
    title: 'Aviso legal',
    description:
      'Aviso legal de ZipTie Soft: prestador del servicio, dirección, identificación fiscal y de IVA y datos de contacto.',
    labels: {
      provider: 'Prestador del servicio',
      form: 'Forma jurídica',
      address: 'Dirección',
      nip: 'Número de identificación fiscal (NIP)',
      vatEu: 'NIF-IVA intracomunitario',
      eDelivery: 'Dirección de notificación electrónica (e-Doręczenia)',
      contact: 'Contacto',
    },
    formValue:
      'Empresario individual inscrito en el registro polaco de actividades económicas (CEIDG)',
    sections: [
      {
        title: 'Enlaces externos',
        body: [
          'Este sitio enlaza a otros sitios, como GitHub y npm. Sus operadores son los únicos responsables de su contenido.',
        ],
      },
      {
        title: 'Derechos de autor',
        body: [
          'Los textos e imágenes de este sitio se publican bajo la licencia CC BY 4.0 y su código fuente bajo la licencia MIT. Los logotipos y marcas de terceros pertenecen a sus titulares y no están incluidos en estas licencias.',
        ],
      },
    ],
  },
  privacy: {
    title: 'Política de privacidad',
    description:
      'Cómo trata los datos personales el sitio de ZipTie Soft: sin cookies, estadísticas anónimas agregadas, alojamiento en GitHub Pages y Cloudflare, y sus derechos según el RGPD.',
    controllerTitle: 'Responsable del tratamiento',
    controllerText:
      'El responsable del tratamiento de los datos personales en este sitio es:',
    sections: [
      {
        title: 'En resumen',
        body: [
          'Este sitio no utiliza cookies, seguimiento, publicidad ni formularios de contacto, y no guarda nada en su dispositivo. Solo se tratan los datos técnicos que su navegador envía al cargar una página y lo que nos envíe por correo electrónico. Las visitas se cuentan con estadísticas agregadas sin cookies.',
        ],
      },
      {
        title: 'Analítica web',
        body: [
          'Utilizamos Cloudflare Web Analytics para contar las visitas y medir el rendimiento de las páginas. Su script no usa cookies ni almacenamiento local y no crea huellas digitales ni le sigue entre sitios; envía la página visitada, la página de referencia, el tipo de navegador y datos de tiempos de carga, y Cloudflare nos los muestra solo como estadísticas agregadas. La base jurídica es nuestro interés legítimo en saber cómo se usa el sitio y mantenerlo rápido (art. 6.1.f del RGPD).',
        ],
      },
      {
        title: 'Alojamiento y entrega',
        body: [
          'El sitio está alojado en GitHub Pages (GitHub, Inc., EE. UU.) y se entrega a través de la red de Cloudflare (Cloudflare, Inc., EE. UU.). Para servir las páginas y proteger el sitio frente a abusos, estos proveedores tratan su dirección IP, la dirección solicitada, la fecha y hora, la página de referencia y la identificación del navegador, y pueden conservarlos brevemente en registros del servidor.',
          'La base jurídica es nuestro interés legítimo en un sitio web seguro y operativo (art. 6.1.f del RGPD). Ambos proveedores pueden tratar datos en EE. UU.; estas transferencias se basan en el Marco de Privacidad de Datos UE-EE. UU. o en las cláusulas contractuales tipo de la Comisión Europea.',
        ],
      },
      {
        title: 'Detección del idioma',
        body: [
          'Al abrir la página de inicio en inglés, un pequeño script lee los idiomas preferidos configurados en su navegador y puede redirigirle a la versión en su idioma. Esto ocurre solo en su navegador; no se guarda ni se envía nada.',
        ],
      },
      {
        title: 'Correo electrónico',
        body: [
          'Si nos escribe, utilizamos su dirección y su mensaje para responderle y gestionar su consulta (art. 6.1.b del RGPD para consultas sobre proyectos; en otro caso, art. 6.1.f del RGPD). Conservamos la correspondencia mientras sea necesario para ello y durante los plazos legales de conservación, por ejemplo los fiscales.',
        ],
      },
      {
        title: 'Enlaces a otros sitios',
        body: [
          'Los enlaces a GitHub, npm y otros sitios solo les envían datos cuando usted los sigue; allí se aplican sus propias políticas de privacidad.',
        ],
      },
      {
        title: 'Sus derechos',
        body: [
          'Tiene derecho de acceso, rectificación y supresión de sus datos, a la limitación del tratamiento, a la portabilidad de los datos y a oponerse al tratamiento basado en el interés legítimo. Para ejercerlos, escriba a la dirección de correo indicada arriba.',
          'También puede presentar una reclamación ante una autoridad de control; en Polonia es el Presidente de la Oficina de Protección de Datos Personales (UODO), ul. Stawki 2, 00-193 Varsovia, uodo.gov.pl.',
        ],
      },
    ],
  },
};

const de: LegalMessages = {
  links: { notice: 'Impressum', privacy: 'Datenschutz' },
  revised: 'Stand',
  hidden: '[zur Anzeige JavaScript aktivieren]',
  onPage: 'auf der Webseite angegeben',
  notice: {
    title: 'Impressum',
    description:
      'Impressum von ZipTie Soft: Diensteanbieter, Anschrift, Steuer- und Umsatzsteuer-Identifikationsnummer sowie Kontakt.',
    labels: {
      provider: 'Diensteanbieter',
      form: 'Rechtsform',
      address: 'Anschrift',
      nip: 'Steuernummer (NIP)',
      vatEu: 'USt-IdNr.',
      eDelivery: 'Adresse für elektronische Zustellungen (e-Doręczenia)',
      contact: 'Kontakt',
    },
    formValue:
      'Einzelunternehmen, eingetragen im polnischen Gewerberegister (CEIDG)',
    sections: [
      {
        title: 'Externe Links',
        body: [
          'Diese Website verlinkt auf andere Seiten, etwa GitHub und npm. Für deren Inhalte sind allein die jeweiligen Betreiber verantwortlich.',
        ],
      },
      {
        title: 'Urheberrecht',
        body: [
          'Texte und Bilder dieser Website stehen unter der Lizenz CC BY 4.0, der Quellcode unter der MIT-Lizenz. Logos und Marken Dritter gehören ihren Inhabern und sind von diesen Lizenzen ausgenommen.',
        ],
      },
    ],
  },
  privacy: {
    title: 'Datenschutzerklärung',
    description:
      'Wie die Website von ZipTie Soft mit personenbezogenen Daten umgeht: keine Cookies, cookielose Statistik, Hosting über GitHub Pages und Cloudflare, Ihre Rechte nach der DSGVO.',
    controllerTitle: 'Verantwortlicher',
    controllerText:
      'Verantwortlich für die Verarbeitung personenbezogener Daten auf dieser Website ist:',
    sections: [
      {
        title: 'Kurz gesagt',
        body: [
          'Diese Website verwendet keine Cookies, kein Tracking, keine Werbung und keine Kontaktformulare und speichert nichts auf Ihrem Gerät. Verarbeitet werden nur die technischen Daten, die Ihr Browser beim Laden einer Seite übermittelt, und das, was Sie uns per E-Mail senden. Besuche werden cookielos und nur in zusammengefasster Form gezählt.',
        ],
      },
      {
        title: 'Webanalyse',
        body: [
          'Wir nutzen Cloudflare Web Analytics, um Besuche zu zählen und die Ladezeiten der Seiten zu messen. Das Skript setzt keine Cookies, nutzt keinen lokalen Speicher und erstellt weder Fingerabdrücke noch verfolgt es Sie über Websites hinweg; es übermittelt die aufgerufene Seite, die verweisende Seite, den Browsertyp und Ladezeitdaten, die Cloudflare uns nur als zusammengefasste Statistik anzeigt. Rechtsgrundlage ist unser berechtigtes Interesse, die Nutzung der Website zu verstehen und sie schnell zu halten (Art. 6 Abs. 1 lit. f DSGVO).',
        ],
      },
      {
        title: 'Hosting und Auslieferung',
        body: [
          'Die Website wird bei GitHub Pages (GitHub, Inc., USA) gehostet und über das Netzwerk von Cloudflare (Cloudflare, Inc., USA) ausgeliefert. Um Seiten auszuliefern und die Website vor Missbrauch zu schützen, verarbeiten diese Anbieter Ihre IP-Adresse, die aufgerufene Adresse, Datum und Uhrzeit, die verweisende Seite und die Browserkennung und speichern sie gegebenenfalls kurzzeitig in Server-Logs.',
          'Rechtsgrundlage ist unser berechtigtes Interesse an einer sicheren, funktionsfähigen Website (Art. 6 Abs. 1 lit. f DSGVO). Beide Anbieter können Daten in den USA verarbeiten; solche Übermittlungen stützen sich auf das EU-US Data Privacy Framework oder die Standardvertragsklauseln der Europäischen Kommission.',
        ],
      },
      {
        title: 'Spracherkennung',
        body: [
          'Wenn Sie die englische Startseite aufrufen, liest ein kleines Skript die in Ihrem Browser eingestellten bevorzugten Sprachen aus und leitet Sie gegebenenfalls auf die passende Sprachversion weiter. Das geschieht ausschließlich in Ihrem Browser; es wird nichts gespeichert oder übertragen.',
        ],
      },
      {
        title: 'E-Mail',
        body: [
          'Wenn Sie uns eine E-Mail schreiben, verwenden wir Ihre Adresse und Nachricht, um Ihnen zu antworten und Ihre Anfrage zu bearbeiten (Art. 6 Abs. 1 lit. b DSGVO bei Projektanfragen, sonst Art. 6 Abs. 1 lit. f DSGVO). Wir bewahren die Korrespondenz so lange auf, wie dies dafür erforderlich ist und gesetzliche Aufbewahrungsfristen, etwa steuerliche, es verlangen.',
        ],
      },
      {
        title: 'Links zu anderen Websites',
        body: [
          'Links zu GitHub, npm und anderen Websites übermitteln diesen erst dann Daten, wenn Sie ihnen folgen; dort gelten deren eigene Datenschutzbestimmungen.',
        ],
      },
      {
        title: 'Ihre Rechte',
        body: [
          'Sie haben das Recht auf Auskunft, Berichtigung und Löschung Ihrer Daten, auf Einschränkung der Verarbeitung, auf Datenübertragbarkeit sowie auf Widerspruch gegen eine Verarbeitung auf Grundlage berechtigter Interessen. Schreiben Sie dazu an die oben genannte E-Mail-Adresse.',
          'Sie können sich außerdem bei einer Aufsichtsbehörde beschweren; in Polen ist dies der Präsident des Amtes für den Schutz personenbezogener Daten (UODO), ul. Stawki 2, 00-193 Warschau, uodo.gov.pl.',
        ],
      },
    ],
  },
};

const fr: LegalMessages = {
  links: { notice: 'Mentions légales', privacy: 'Confidentialité' },
  revised: 'Dernière mise à jour',
  hidden: '[activez JavaScript pour l’afficher]',
  onPage: 'indiqué sur la page web',
  notice: {
    title: 'Mentions légales',
    description:
      'Mentions légales de ZipTie Soft : éditeur du site, adresse, identifiants fiscal et de TVA, coordonnées.',
    labels: {
      provider: 'Éditeur du site',
      form: 'Forme juridique',
      address: 'Adresse',
      nip: 'Numéro d’identification fiscale (NIP)',
      vatEu: 'N° de TVA intracommunautaire',
      eDelivery: 'Adresse de notification électronique (e-Doręczenia)',
      contact: 'Contact',
    },
    formValue:
      'Entreprise individuelle immatriculée au registre polonais des entreprises (CEIDG)',
    sections: [
      {
        title: 'Liens externes',
        body: [
          'Ce site renvoie vers d’autres sites, comme GitHub et npm. Leurs exploitants sont seuls responsables de leur contenu.',
        ],
      },
      {
        title: 'Droits d’auteur',
        body: [
          'Les textes et images de ce site sont publiés sous licence CC BY 4.0 et son code source sous licence MIT. Les logos et marques de tiers appartiennent à leurs titulaires et ne sont pas couverts par ces licences.',
        ],
      },
    ],
  },
  privacy: {
    title: 'Politique de confidentialité',
    description:
      'Comment le site de ZipTie Soft traite les données personnelles : sans cookies, statistiques agrégées, hébergement sur GitHub Pages et Cloudflare, vos droits selon le RGPD.',
    controllerTitle: 'Responsable du traitement',
    controllerText:
      'Le responsable du traitement des données personnelles sur ce site est :',
    sections: [
      {
        title: 'En bref',
        body: [
          'Ce site n’utilise ni cookies, ni outils de suivi, ni publicité, ni formulaire de contact, et n’enregistre rien sur votre appareil. Seules sont traitées les données techniques que votre navigateur transmet au chargement d’une page et ce que vous nous envoyez par e-mail. Les visites sont comptées sous forme de statistiques agrégées, sans cookies.',
        ],
      },
      {
        title: 'Mesure d’audience',
        body: [
          'Nous utilisons Cloudflare Web Analytics pour compter les visites et mesurer les performances des pages. Son script ne dépose aucun cookie, n’utilise pas le stockage local et ne réalise ni empreinte numérique ni suivi entre sites ; il transmet la page consultée, la page de provenance, le type de navigateur et des données de temps de chargement, que Cloudflare ne nous présente que sous forme de statistiques agrégées. La base légale est notre intérêt légitime à comprendre l’utilisation du site et à le garder rapide (art. 6, par. 1, point f du RGPD).',
        ],
      },
      {
        title: 'Hébergement et diffusion',
        body: [
          'Le site est hébergé sur GitHub Pages (GitHub, Inc., États-Unis) et diffusé via le réseau Cloudflare (Cloudflare, Inc., États-Unis). Pour servir les pages et protéger le site contre les abus, ces prestataires traitent votre adresse IP, l’adresse demandée, la date et l’heure, la page de provenance et l’identification du navigateur, et peuvent les conserver brièvement dans des journaux serveur.',
          'La base légale est notre intérêt légitime à disposer d’un site sûr et fonctionnel (art. 6, par. 1, point f du RGPD). Les deux prestataires peuvent traiter des données aux États-Unis ; ces transferts reposent sur le cadre de protection des données UE–États-Unis ou sur les clauses contractuelles types de la Commission européenne.',
        ],
      },
      {
        title: 'Détection de la langue',
        body: [
          'Lorsque vous ouvrez la page d’accueil en anglais, un petit script lit les langues préférées réglées dans votre navigateur et peut vous rediriger vers la version correspondante. Cela se passe uniquement dans votre navigateur ; rien n’est enregistré ni transmis.',
        ],
      },
      {
        title: 'E-mail',
        body: [
          'Si vous nous écrivez, nous utilisons votre adresse et votre message pour vous répondre et traiter votre demande (art. 6, par. 1, point b du RGPD pour les demandes de projet, sinon art. 6, par. 1, point f du RGPD). Nous conservons la correspondance aussi longtemps que nécessaire à cette fin et que l’exigent les durées légales de conservation, notamment fiscales.',
        ],
      },
      {
        title: 'Liens vers d’autres sites',
        body: [
          'Les liens vers GitHub, npm et d’autres sites ne leur transmettent des données que lorsque vous les suivez ; leurs propres politiques de confidentialité s’y appliquent.',
        ],
      },
      {
        title: 'Vos droits',
        body: [
          'Vous disposez d’un droit d’accès, de rectification et d’effacement de vos données, d’un droit à la limitation du traitement, à la portabilité des données et d’un droit d’opposition au traitement fondé sur l’intérêt légitime. Pour les exercer, écrivez à l’adresse e-mail ci-dessus.',
          'Vous pouvez aussi introduire une réclamation auprès d’une autorité de contrôle ; en Pologne, il s’agit du Président de l’Office de protection des données personnelles (UODO), ul. Stawki 2, 00-193 Varsovie, uodo.gov.pl.',
        ],
      },
    ],
  },
};

const pl: LegalMessages = {
  links: { notice: 'Nota prawna', privacy: 'Prywatność' },
  revised: 'Ostatnia aktualizacja',
  hidden: '[włącz JavaScript, aby wyświetlić]',
  onPage: 'podano na stronie internetowej',
  notice: {
    title: 'Nota prawna',
    description:
      'Nota prawna ZipTie Soft: usługodawca, adres, NIP, numer VAT-UE i dane kontaktowe.',
    labels: {
      provider: 'Usługodawca',
      form: 'Forma prawna',
      address: 'Adres',
      nip: 'NIP',
      vatEu: 'Numer VAT-UE',
      eDelivery: 'Adres do doręczeń elektronicznych (e-Doręczenia)',
      contact: 'Kontakt',
    },
    formValue:
      'Jednoosobowa działalność gospodarcza wpisana do Centralnej Ewidencji i Informacji o Działalności Gospodarczej (CEIDG)',
    sections: [
      {
        title: 'Linki zewnętrzne',
        body: [
          'Serwis zawiera odnośniki do innych stron, takich jak GitHub i npm. Za ich treść odpowiadają wyłącznie ich operatorzy.',
        ],
      },
      {
        title: 'Prawa autorskie',
        body: [
          'Teksty i grafiki w serwisie są udostępniane na licencji CC BY 4.0, a jego kod źródłowy na licencji MIT. Logotypy i znaki towarowe podmiotów trzecich należą do ich właścicieli i nie są objęte tymi licencjami.',
        ],
      },
    ],
  },
  privacy: {
    title: 'Polityka prywatności',
    description:
      'Jak serwis ZipTie Soft przetwarza dane osobowe: bez plików cookie, zbiorcze statystyki, hosting w GitHub Pages i Cloudflare, Państwa prawa wynikające z RODO.',
    controllerTitle: 'Administrator danych',
    controllerText:
      'Administratorem danych osobowych przetwarzanych w serwisie jest:',
    sections: [
      {
        title: 'W skrócie',
        body: [
          'Serwis nie używa plików cookie, narzędzi śledzących, reklam ani formularzy kontaktowych i niczego nie zapisuje na Państwa urządzeniu. Przetwarzane są wyłącznie dane techniczne, które przeglądarka przesyła przy wczytywaniu strony, oraz treści przesłane nam e-mailem. Odwiedziny liczymy w formie zbiorczych statystyk, bez plików cookie.',
        ],
      },
      {
        title: 'Statystyki odwiedzin',
        body: [
          'Korzystamy z Cloudflare Web Analytics, aby liczyć odwiedziny i mierzyć szybkość wczytywania stron. Skrypt nie zapisuje plików cookie ani danych w pamięci przeglądarki, nie tworzy odcisku przeglądarki i nie śledzi Państwa między serwisami; przesyła adres odwiedzanej strony, stronę odsyłającą, typ przeglądarki i dane o czasie wczytywania, które Cloudflare udostępnia nam wyłącznie jako zbiorcze statystyki. Podstawą prawną jest nasz prawnie uzasadniony interes w poznaniu sposobu korzystania z serwisu i utrzymaniu jego szybkości (art. 6 ust. 1 lit. f RODO).',
        ],
      },
      {
        title: 'Hosting i dostarczanie strony',
        body: [
          'Serwis jest hostowany w GitHub Pages (GitHub, Inc., USA) i dostarczany przez sieć Cloudflare (Cloudflare, Inc., USA). Aby dostarczać strony i chronić serwis przed nadużyciami, dostawcy ci przetwarzają adres IP, adres żądanej strony, datę i godzinę, stronę odsyłającą oraz identyfikator przeglądarki i mogą krótko przechowywać je w logach serwera.',
          'Podstawą prawną jest nasz prawnie uzasadniony interes w bezpiecznym i sprawnie działającym serwisie (art. 6 ust. 1 lit. f RODO). Obaj dostawcy mogą przetwarzać dane w USA; takie przekazywanie odbywa się na podstawie ram ochrony danych UE–USA (Data Privacy Framework) lub standardowych klauzul umownych Komisji Europejskiej.',
        ],
      },
      {
        title: 'Wykrywanie języka',
        body: [
          'Po otwarciu angielskiej strony głównej niewielki skrypt odczytuje preferowane języki ustawione w przeglądarce i może przekierować Państwa do odpowiedniej wersji językowej. Dzieje się to wyłącznie w przeglądarce; nic nie jest zapisywane ani wysyłane.',
        ],
      },
      {
        title: 'Poczta elektroniczna',
        body: [
          'Jeśli napiszą Państwo do nas e-mail, wykorzystamy adres i treść wiadomości, aby odpowiedzieć i obsłużyć zapytanie (art. 6 ust. 1 lit. b RODO w przypadku zapytań o projekty, w pozostałych przypadkach art. 6 ust. 1 lit. f RODO). Korespondencję przechowujemy tak długo, jak jest to do tego potrzebne i jak wymagają tego przepisy o okresach przechowywania, np. podatkowe.',
        ],
      },
      {
        title: 'Linki do innych stron',
        body: [
          'Linki do GitHub, npm i innych serwisów przekazują im dane dopiero po kliknięciu; tam obowiązują ich własne zasady prywatności.',
        ],
      },
      {
        title: 'Państwa prawa',
        body: [
          'Przysługuje Państwu prawo dostępu do danych, ich sprostowania i usunięcia, ograniczenia przetwarzania, przenoszenia danych oraz sprzeciwu wobec przetwarzania opartego na prawnie uzasadnionym interesie. W tym celu prosimy o kontakt pod podanym wyżej adresem e-mail.',
          'Mają Państwo także prawo wniesienia skargi do organu nadzorczego – Prezesa Urzędu Ochrony Danych Osobowych (UODO), ul. Stawki 2, 00-193 Warszawa, uodo.gov.pl.',
        ],
      },
    ],
  },
};

const legal: Record<Locale, LegalMessages> = { en, es, de, fr, pl };

export const tLegal = (locale: Locale): LegalMessages => legal[locale];
