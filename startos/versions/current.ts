import { IMPOSSIBLE, VersionInfo } from '@start9labs/start-sdk'

export const current = VersionInfo.of({
  version: '1.23.9:2',
  releaseNotes: {
    en_US:
      'Security updates for Node.js 22.24.0, nginx 1.30.9, and Valkey 9.2.2. Standard Notes itself is unchanged.',
    es_ES:
      'Actualizaciones de seguridad para Node.js 22.24.0, nginx 1.30.9 y Valkey 9.2.2. Standard Notes no cambia.',
    de_DE:
      'Sicherheitsupdates für Node.js 22.24.0, nginx 1.30.9 und Valkey 9.2.2. Standard Notes selbst bleibt unverändert.',
    pl_PL:
      'Aktualizacje zabezpieczeń Node.js 22.24.0, nginx 1.30.9 i Valkey 9.2.2. Sam Standard Notes pozostaje bez zmian.',
    fr_FR:
      'Mises à jour de sécurité pour Node.js 22.24.0, nginx 1.30.9 et Valkey 9.2.2. Standard Notes lui-même reste inchangé.',
  },
  migrations: {
    up: async () => {},
    down: IMPOSSIBLE,
  },
})
