import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';

const resources = {
  en: {
    translation: {
      // Navigation
      nav: {
        home: 'Home',
        fittingRoom: 'Fitting Room',
        about: 'About',
        contact: 'Contact'
      },
      // Home Page
      home: {
        hero: {
          title: 'Virtual Fitting Room',
          subtitle: 'Experience the Future of Fashion',
          description: 'Try on clothes virtually with AI-powered 3D avatars. Get personalized size recommendations and discover fashion like never before.',
          cta: 'Start Virtual Try-On',
          watchDemo: 'Watch Demo'
        },
        features: {
          title: 'Revolutionary Fashion Technology',
          subtitle: 'Powered by cutting-edge AI and 3D visualization',
          avatar: {
            title: '3D Personalized Avatar',
            description: 'Create a realistic avatar based on your measurements with face integration'
          },
          tryOn: {
            title: 'Virtual Try-On',
            description: 'See how clothes fit in real-time with advanced AI modeling'
          },
          size: {
            title: 'Smart Size Prediction',
            description: 'Get accurate size recommendations with 94% confidence'
          },
          sustainable: {
            title: 'Eco-Friendly Shopping',
            description: 'Reduce returns and support sustainable fashion choices'
          }
        }
      },
      // Fitting Room
      fittingRoom: {
        title: 'Virtual Fitting Room',
        subtitle: 'AI-powered fashion experience',
        tabs: {
          measurements: 'Measurements',
          avatar: '3D Avatar',
          catalog: 'Catalog',
          tryOn: 'Try-On',
          wishlist: 'Wishlist'
        },
        measurements: {
          title: 'Body Measurements',
          description: 'Enter your measurements to create a personalized 3D avatar',
          gender: 'Gender',
          preferredFit: 'Preferred Fit',
          height: 'Height',
          weight: 'Weight',
          chest: 'Chest/Bust',
          waist: 'Waist',
          hips: 'Hips',
          updateAvatar: 'Update Avatar',
          useCamera: 'Use Camera (Soon)'
        },
        avatar: {
          title: 'Your Avatar',
          ready: '3D Ready',
          uploadFace: 'Upload Face Photo',
          noFace: 'Add your face for realistic avatar',
          currentOutfit: 'Current Outfit',
          noItems: 'No items selected'
        },
        catalog: {
          title: 'Virtual Catalog',
          description: 'Discover and try on the latest fashion with AI',
          search: 'Search for items...',
          tryOn: 'Try On',
          addToWishlist: 'Add to Wishlist'
        }
      },
      // Common
      common: {
        loading: 'Loading...',
        error: 'Error occurred',
        success: 'Success',
        cancel: 'Cancel',
        save: 'Save',
        next: 'Next',
        previous: 'Previous',
        close: 'Close'
      }
    }
  },
  es: {
    translation: {
      nav: {
        home: 'Inicio',
        fittingRoom: 'Probador Virtual',
        about: 'Acerca de',
        contact: 'Contacto'
      },
      home: {
        hero: {
          title: 'Probador Virtual',
          subtitle: 'Experimenta el Futuro de la Moda',
          description: 'Pruébate ropa virtualmente con avatares 3D potenciados por IA. Obtén recomendaciones de talla personalizadas y descubre la moda como nunca antes.',
          cta: 'Comenzar Prueba Virtual',
          watchDemo: 'Ver Demo'
        },
        features: {
          title: 'Tecnología de Moda Revolucionaria',
          subtitle: 'Potenciado por IA de vanguardia y visualización 3D',
          avatar: {
            title: 'Avatar 3D Personalizado',
            description: 'Crea un avatar realista basado en tus medidas con integración facial'
          },
          tryOn: {
            title: 'Prueba Virtual',
            description: 'Ve cómo se ajusta la ropa en tiempo real con modelado de IA avanzado'
          },
          size: {
            title: 'Predicción Inteligente de Talla',
            description: 'Obtén recomendaciones de talla precisas con 94% de confianza'
          },
          sustainable: {
            title: 'Compras Eco-Friendly',
            description: 'Reduce devoluciones y apoya decisiones de moda sostenible'
          }
        }
      },
      fittingRoom: {
        title: 'Probador Virtual',
        subtitle: 'Experiencia de moda con IA',
        tabs: {
          measurements: 'Medidas',
          avatar: 'Avatar 3D',
          catalog: 'Catálogo',
          tryOn: 'Probarse',
          wishlist: 'Lista de Deseos'
        },
        measurements: {
          title: 'Medidas Corporales',
          description: 'Ingresa tus medidas para crear un avatar 3D personalizado',
          gender: 'Género',
          preferredFit: 'Ajuste Preferido',
          height: 'Altura',
          weight: 'Peso',
          chest: 'Pecho/Busto',
          waist: 'Cintura',
          hips: 'Caderas',
          updateAvatar: 'Actualizar Avatar',
          useCamera: 'Usar Cámara (Pronto)'
        },
        avatar: {
          title: 'Tu Avatar',
          ready: '3D Listo',
          uploadFace: 'Subir Foto del Rostro',
          noFace: 'Agrega tu rostro para un avatar realista',
          currentOutfit: 'Outfit Actual',
          noItems: 'No hay artículos seleccionados'
        },
        catalog: {
          title: 'Catálogo Virtual',
          description: 'Descubre y pruébate la última moda con IA',
          search: 'Buscar artículos...',
          tryOn: 'Probarse',
          addToWishlist: 'Agregar a Lista de Deseos'
        }
      },
      common: {
        loading: 'Cargando...',
        error: 'Ocurrió un error',
        success: 'Éxito',
        cancel: 'Cancelar',
        save: 'Guardar',
        next: 'Siguiente',
        previous: 'Anterior',
        close: 'Cerrar'
      }
    }
  },
  fr: {
    translation: {
      nav: {
        home: 'Accueil',
        fittingRoom: 'Cabine d\'Essayage',
        about: 'À Propos',
        contact: 'Contact'
      },
      home: {
        hero: {
          title: 'Cabine d\'Essayage Virtuelle',
          subtitle: 'Découvrez l\'Avenir de la Mode',
          description: 'Essayez des vêtements virtuellement avec des avatars 3D alimentés par l\'IA. Obtenez des recommandations de taille personnalisées et découvrez la mode comme jamais auparavant.',
          cta: 'Commencer l\'Essayage Virtuel',
          watchDemo: 'Voir la Démo'
        },
        features: {
          title: 'Technologie de Mode Révolutionnaire',
          subtitle: 'Alimenté par l\'IA de pointe et la visualisation 3D',
          avatar: {
            title: 'Avatar 3D Personnalisé',
            description: 'Créez un avatar réaliste basé sur vos mensurations avec intégration faciale'
          },
          tryOn: {
            title: 'Essayage Virtuel',
            description: 'Voyez comment les vêtements s\'ajustent en temps réel avec modélisation IA avancée'
          },
          size: {
            title: 'Prédiction Intelligente de Taille',
            description: 'Obtenez des recommandations de taille précises avec 94% de confiance'
          },
          sustainable: {
            title: 'Shopping Écologique',
            description: 'Réduisez les retours et soutenez les choix de mode durables'
          }
        }
      },
      fittingRoom: {
        title: 'Cabine d\'Essayage Virtuelle',
        subtitle: 'Expérience mode alimentée par l\'IA',
        tabs: {
          measurements: 'Mensurations',
          avatar: 'Avatar 3D',
          catalog: 'Catalogue',
          tryOn: 'Essayer',
          wishlist: 'Liste de Souhaits'
        },
        measurements: {
          title: 'Mensurations Corporelles',
          description: 'Entrez vos mensurations pour créer un avatar 3D personnalisé',
          gender: 'Genre',
          preferredFit: 'Coupe Préférée',
          height: 'Taille',
          weight: 'Poids',
          chest: 'Poitrine/Buste',
          waist: 'Taille',
          hips: 'Hanches',
          updateAvatar: 'Mettre à Jour l\'Avatar',
          useCamera: 'Utiliser la Caméra (Bientôt)'
        },
        avatar: {
          title: 'Votre Avatar',
          ready: '3D Prêt',
          uploadFace: 'Télécharger Photo du Visage',
          noFace: 'Ajoutez votre visage pour un avatar réaliste',
          currentOutfit: 'Tenue Actuelle',
          noItems: 'Aucun article sélectionné'
        },
        catalog: {
          title: 'Catalogue Virtuel',
          description: 'Découvrez et essayez la dernière mode avec l\'IA',
          search: 'Rechercher des articles...',
          tryOn: 'Essayer',
          addToWishlist: 'Ajouter à la Liste de Souhaits'
        }
      },
      common: {
        loading: 'Chargement...',
        error: 'Une erreur s\'est produite',
        success: 'Succès',
        cancel: 'Annuler',
        save: 'Sauvegarder',
        next: 'Suivant',
        previous: 'Précédent',
        close: 'Fermer'
      }
    }
  },
  de: {
    translation: {
      nav: {
        home: 'Startseite',
        fittingRoom: 'Virtueller Anprobe-Raum',
        about: 'Über Uns',
        contact: 'Kontakt'
      },
      home: {
        hero: {
          title: 'Virtueller Anprobe-Raum',
          subtitle: 'Erleben Sie die Zukunft der Mode',
          description: 'Probieren Sie Kleidung virtuell mit KI-gesteuerten 3D-Avataren an. Erhalten Sie personalisierte Größenempfehlungen und entdecken Sie Mode wie nie zuvor.',
          cta: 'Virtuelle Anprobe Starten',
          watchDemo: 'Demo Ansehen'
        },
        features: {
          title: 'Revolutionäre Mode-Technologie',
          subtitle: 'Angetrieben von modernster KI und 3D-Visualisierung',
          avatar: {
            title: 'Personalisierter 3D-Avatar',
            description: 'Erstellen Sie einen realistischen Avatar basierend auf Ihren Maßen mit Gesichtsintegration'
          },
          tryOn: {
            title: 'Virtuelle Anprobe',
            description: 'Sehen Sie in Echtzeit, wie Kleidung sitzt mit fortgeschrittener KI-Modellierung'
          },
          size: {
            title: 'Intelligente Größenvorhersage',
            description: 'Erhalten Sie präzise Größenempfehlungen mit 94% Vertrauen'
          },
          sustainable: {
            title: 'Umweltfreundliches Einkaufen',
            description: 'Reduzieren Sie Rücksendungen und unterstützen Sie nachhaltige Modeentscheidungen'
          }
        }
      },
      fittingRoom: {
        title: 'Virtueller Anprobe-Raum',
        subtitle: 'KI-gesteuerte Mode-Erfahrung',
        tabs: {
          measurements: 'Maße',
          avatar: '3D-Avatar',
          catalog: 'Katalog',
          tryOn: 'Anprobieren',
          wishlist: 'Wunschliste'
        },
        measurements: {
          title: 'Körpermaße',
          description: 'Geben Sie Ihre Maße ein, um einen personalisierten 3D-Avatar zu erstellen',
          gender: 'Geschlecht',
          preferredFit: 'Bevorzugte Passform',
          height: 'Größe',
          weight: 'Gewicht',
          chest: 'Brust/Büste',
          waist: 'Taille',
          hips: 'Hüfte',
          updateAvatar: 'Avatar Aktualisieren',
          useCamera: 'Kamera Verwenden (Bald)'
        },
        avatar: {
          title: 'Ihr Avatar',
          ready: '3D Bereit',
          uploadFace: 'Gesichtsfoto Hochladen',
          noFace: 'Fügen Sie Ihr Gesicht für einen realistischen Avatar hinzu',
          currentOutfit: 'Aktuelles Outfit',
          noItems: 'Keine Artikel ausgewählt'
        },
        catalog: {
          title: 'Virtueller Katalog',
          description: 'Entdecken und probieren Sie die neueste Mode mit KI',
          search: 'Nach Artikeln suchen...',
          tryOn: 'Anprobieren',
          addToWishlist: 'Zur Wunschliste Hinzufügen'
        }
      },
      common: {
        loading: 'Wird geladen...',
        error: 'Ein Fehler ist aufgetreten',
        success: 'Erfolg',
        cancel: 'Abbrechen',
        save: 'Speichern',
        next: 'Weiter',
        previous: 'Zurück',
        close: 'Schließen'
      }
    }
  }
};

i18n
  .use(initReactI18next)
  .init({
    resources,
    lng: 'en',
    fallbackLng: 'en',
    interpolation: {
      escapeValue: false
    }
  });

export default i18n;