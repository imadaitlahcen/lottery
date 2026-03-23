import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import LanguageDetector from 'i18next-browser-languagedetector';

const resources = {
  fr: {
    translation: {
      nav: {
        univers: 'Univers',
        collection: 'Collection',
        participate: 'Participer'
      },
      hero: {
        badge: "L'Excellence à Portée de Main",
        title_start: "AJI NESBO ",
        title_highlight: "3LIKE",
        subtitle: "Plongez dans l'univers du prestige. Tentez de remporter notre sélection exclusive d'appareils haute couture pour votre demeure.",
        cta_main: "Participer à l'Exception",
        cta_sub: "Découvrir la collection"
      },
      prizes: {
        badge: "La Collection Exclusive",
        title_start: "Découvrez ",
        title_highlight: "l'Excellence",
        subtitle: "Faites glisser pour explorer nos lots d'exception sélectionnés pour votre demeure.",
        categories: {
          all: "Tous",
          grand_prix: "Grand Prix",
          tv: "TV & Home Cinéma",
          kitchen: "Cuisine",
          home: "Maison"
        },
        edition: "Édition Prestige"
      },
      form: {
        sidebar_title: "Rejoignez l'Élite.",
        sidebar_subtitle: "Le privilège de gagner commence par une simple inscription.",
        features: ["Tirage certifié", "Protection des données", "Notification instantanée"],
        footer_rights: "Édition 2026 — Tous droits réservés",
        labels: {
          first_name: "Prénom",
          last_name: "Nom",
          email: "Adresse Email",
          phone: "Téléphone Mobile"
        },
        placeholders: {
          first_name: "Alexandre",
          last_name: "Vandale",
          email: "contact@excellence.fr",
          phone: "06 00 00 00 00"
        },
        terms: "J'accepte le règlement du concours et consens au traitement de mes informations personnelles.",
        submit: "Valider la participation",
        processing: "Traitement",
        success: {
          title: "Immortalisé.",
          message: "Merci pour votre participation. Votre inscription a bien été prise en compte dans notre sélection exclusive.",
          cta: "Retourner à l'univers"
        },
        errors: {
          first_name: "Prénom requis",
          last_name: "Nom requis",
          email: "Email invalide",
          phone: "Mobile invalide",
          terms: "Acceptation requise",
          server: "Une erreur est survenue."
        }
      }
    }
  },
  en: {
    translation: {
      nav: {
        univers: 'Universe',
        collection: 'Collection',
        participate: 'Enter Now'
      },
      hero: {
        badge: "Excellence Within Reach",
        title_start: "The Art of ",
        title_highlight: "Winning",
        subtitle: "Immerse yourself in the world of prestige. Try your luck at winning our exclusive selection of high-end appliances for your home.",
        cta_main: "Enter the Exception",
        cta_sub: "Explore the collection"
      },
      prizes: {
        badge: "The Exclusive Collection",
        title_start: "Discover ",
        title_highlight: "Excellence",
        subtitle: "Swipe to explore our exceptional prizes curated for your home.",
        categories: {
          all: "All",
          grand_prix: "Grand Prize",
          tv: "TV & Home Cinema",
          kitchen: "Kitchen",
          home: "Home"
        },
        edition: "Prestige Edition"
      },
      form: {
        sidebar_title: "Join the Elite.",
        sidebar_subtitle: "The privilege of winning begins with a simple entry.",
        features: ["Certified Draw", "Data Protection", "Instant Notification"],
        footer_rights: "2026 Edition — All Rights Reserved",
        labels: {
          first_name: "First Name",
          last_name: "Last Name",
          email: "Email Address",
          phone: "Mobile Number"
        },
        placeholders: {
          first_name: "Alexander",
          last_name: "Vandale",
          email: "contact@excellence.com",
          phone: "+44 000 000 000"
        },
        terms: "I accept the contest rules and consent to the processing of my personal information.",
        submit: "Validate Entry",
        processing: "Processing",
        success: {
          title: "Immortalized.",
          message: "Thank you for participating. Your entry has been successfully recorded in our exclusive selection.",
          cta: "Return to the Universe"
        },
        errors: {
          first_name: "First name required",
          last_name: "Last name required",
          email: "Invalid email",
          phone: "Invalid mobile",
          terms: "Acceptance required",
          server: "An error occurred."
        }
      }
    }
  },
  es: {
    translation: {
      nav: {
        univers: 'Universo',
        collection: 'Colección',
        participate: 'Participar'
      },
      hero: {
        badge: "La Excelencia a su Alcance",
        title_start: "El Arte de ",
        title_highlight: "Ganar",
        subtitle: "Sumérjase en el universo del prestigio. Intente ganar nuestra exclusiva selección de electrodomésticos de alta gama para su hogar.",
        cta_main: "Participar en la Excepción",
        cta_sub: "Descubrir la colección"
      },
      prizes: {
        badge: "La Colección Exclusiva",
        title_start: "Descubra la ",
        title_highlight: "Excelencia",
        subtitle: "Deslice para explorar nuestros lotes excepcionales seleccionados para su hogar.",
        categories: {
          all: "Todos",
          grand_prix: "Gran Premio",
          tv: "TV y Cine en Casa",
          kitchen: "Cocina",
          home: "Hogar"
        },
        edition: "Edición Prestigio"
      },
      form: {
        sidebar_title: "Únase a la Élite.",
        sidebar_subtitle: "El privilegio de ganar comienza con una simple inscripción.",
        features: ["Sorteo Certificado", "Protección de Datos", "Notificación Instantánea"],
        footer_rights: "Edición 2026 — Todos los derechos reservados",
        labels: {
          first_name: "Nombre",
          last_name: "Apellido",
          email: "Correo Electrónico",
          phone: "Teléfono Móvil"
        },
        placeholders: {
          first_name: "Alejandro",
          last_name: "Vandale",
          email: "contacto@excelencia.es",
          phone: "+34 000 000 000"
        },
        terms: "Acepto las reglas del concurso y doy mi consentimiento para el procesamiento de mi información personal.",
        submit: "Validar Participación",
        processing: "Procesando",
        success: {
          title: "Inmortalizado.",
          message: "Gracias por participar. Su inscripción ha sido registrada con éxito en nuestra selección exclusiva.",
          cta: "Volver al Universo"
        },
        errors: {
          first_name: "Nombre requerido",
          last_name: "Apellido requerido",
          email: "Correo inválido",
          phone: "Móvil inválido",
          terms: "Aceptación requerida",
          server: "Ocurrió un error."
        }
      }
    }
  },
  de: {
    translation: {
      nav: {
        univers: 'Universum',
        collection: 'Kollektion',
        participate: 'Teilnehmen'
      },
      hero: {
        badge: "Exzellenz zum Greifen nah",
        title_start: "Die Kunst des ",
        title_highlight: "Gewinnens",
        subtitle: "Tauchen Sie ein in die Welt des Prestiges. Versuchen Sie Ihr Glück beim Gewinn unserer exklusiven Auswahl an High-End-Geräten für Ihr Zuhause.",
        cta_main: "Teilnahme an der Ausnahme",
        cta_sub: "Kollektion entdecken"
      },
      prizes: {
        badge: "Die Exklusive Kollektion",
        title_start: "Entdecken Sie ",
        title_highlight: "Exzellenz",
        subtitle: "Wischen Sie, um unsere außergewöhnlichen Preise für Ihr Zuhause zu erkunden.",
        categories: {
          all: "Alle",
          grand_prix: "Großer Preis",
          tv: "TV & Heimkino",
          kitchen: "Küche",
          home: "Haus"
        },
        edition: "Prestige Edition"
      },
      form: {
        sidebar_title: "Treten Sie der Elite bei.",
        sidebar_subtitle: "Das Privileg des Gewinnens beginnt mit einer einfachen Anmeldung.",
        features: ["Zertifizierte Verlosung", "Datenschutz", "Sofortige Benachrichtigung"],
        footer_rights: "Ausgabe 2026 — Alle Rechte vorbehalten",
        labels: {
          first_name: "Vorname",
          last_name: "Nachname",
          email: "E-Mail-Adresse",
          phone: "Mobilnummer"
        },
        placeholders: {
          first_name: "Alexander",
          last_name: "Vandale",
          email: "kontakt@exzellenz.de",
          phone: "+49 000 000 000"
        },
        terms: "Ich akzeptiere die Wettbewerbsregeln und stimme der Verarbeitung meiner persönlichen Daten zu.",
        submit: "Teilnahme bestätigen",
        processing: "Verarbeitung",
        success: {
          title: "Verewigt.",
          message: "Vielen Dank für Ihre Teilnahme. Ihre Anmeldung wurde erfolgreich in unsere exklusive Auswahl aufgenommen.",
          cta: "Zurück zum Universum"
        },
        errors: {
          first_name: "Vorname erforderlich",
          last_name: "Nachname erforderlich",
          email: "Ungültige E-Mail",
          phone: "Ungültige Handynummer",
          terms: "Zustimmung erforderlich",
          server: "Ein Fehler ist aufgetreten."
        }
      }
    }
  }
};

i18n
  .use(LanguageDetector)
  .use(initReactI18next)
  .init({
    resources,
    fallbackLng: 'fr',
    interpolation: {
      escapeValue: false
    }
  });

export default i18n;
