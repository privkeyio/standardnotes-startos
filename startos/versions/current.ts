import { IMPOSSIBLE, VersionInfo } from '@start9labs/start-sdk'

export const current = VersionInfo.of({
  version: '1.23.9:2',
  releaseNotes: {
    en_US:
      'Updates Node.js to 22.24.0, a security release. Standard Notes itself is unchanged.',
    es_ES:
      'Actualiza Node.js a 22.24.0, una versión de seguridad. Standard Notes no cambia.',
    de_DE:
      'Aktualisiert Node.js auf 22.24.0, ein Sicherheitsupdate. Standard Notes selbst bleibt unverändert.',
    pl_PL:
      'Aktualizuje Node.js do wersji 22.24.0 z poprawkami bezpieczeństwa. Sam Standard Notes pozostaje bez zmian.',
    fr_FR:
      'Met à jour Node.js vers la version 22.24.0, une version de sécurité. Standard Notes lui-même reste inchangé.',
  },
  migrations: {
    up: async () => {},
    down: IMPOSSIBLE,
  },
})
