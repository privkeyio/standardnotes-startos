import { IMPOSSIBLE, VersionInfo } from '@start9labs/start-sdk'

const webChangelog =
  'https://github.com/standardnotes/app/blob/9cd8ddcf6aca08cca504310ad3b3aa144dc93079/packages/web/CHANGELOG.md'

export const current = VersionInfo.of({
  version: '1.23.9:0',
  releaseNotes: {
    en_US: `Updates Standard Notes Server to 1.23.9 and includes the Web App changes through 3.203.7.

**Security:** Fixes a bug that could bypass custom plug-in isolation in the Web App.

The Web App adds experimental language selection, clarifies attachment errors after a subscription expires, fixes Evernote import formatting, updates bundled editors, and corrects translations.

[Web App changelog](${webChangelog})`,
    es_ES: `Actualiza el servidor de Standard Notes a 1.23.9 e incluye los cambios de la aplicación web hasta la versión 3.203.7.

**Seguridad:** Corrige un fallo que podía eludir el aislamiento de los complementos personalizados en la aplicación web.

La aplicación web añade una opción experimental para elegir el idioma, aclara los errores de archivos adjuntos tras caducar una suscripción, corrige el formato al importar desde Evernote, actualiza los editores incluidos y corrige las traducciones.

[Historial de cambios de la aplicación web](${webChangelog})`,
    de_DE: `Aktualisiert den Standard Notes Server auf 1.23.9 und enthält die Änderungen der Web-App bis einschließlich 3.203.7.

**Sicherheit:** Behebt einen Fehler, durch den sich die Isolation benutzerdefinierter Plug-ins in der Web-App umgehen ließ.

Die Web-App bietet eine experimentelle Sprachauswahl und klarere Fehlermeldungen für Anhänge nach Ablauf eines Abonnements. Auch die Formatierung beim Evernote-Import, die mitgelieferten Editoren und die Übersetzungen wurden verbessert.

[Änderungsprotokoll der Web-App](${webChangelog})`,
    pl_PL: `Aktualizuje serwer Standard Notes do wersji 1.23.9 i zawiera zmiany w aplikacji internetowej do wersji 3.203.7 włącznie.

**Bezpieczeństwo:** Usuwa błąd umożliwiający obejście izolacji niestandardowych wtyczek w aplikacji internetowej.

Aplikacja internetowa oferuje eksperymentalny wybór języka i jaśniejsze komunikaty o błędach załączników po wygaśnięciu subskrypcji. Poprawiono też formatowanie przy imporcie z Evernote i tłumaczenia oraz zaktualizowano dołączone edytory.

[Historia zmian aplikacji internetowej](${webChangelog})`,
    fr_FR: `Met à jour le serveur Standard Notes vers la version 1.23.9 et inclut les changements de l’application web jusqu’à la version 3.203.7.

**Sécurité :** Corrige un défaut qui permettait de contourner l’isolation des extensions personnalisées dans l’application web.

L’application web ajoute un choix de langue expérimental et clarifie les erreurs liées aux pièces jointes après l’expiration d’un abonnement. Elle corrige aussi la mise en forme lors de l’importation depuis Evernote, met à jour les éditeurs inclus et améliore les traductions.

[Historique des changements de l’application web](${webChangelog})`,
  },
  migrations: {
    up: async () => {},
    down: IMPOSSIBLE,
  },
})
