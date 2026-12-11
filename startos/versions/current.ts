import { IMPOSSIBLE, VersionInfo } from '@start9labs/start-sdk'

export const current = VersionInfo.of({
  version: '1.23.9:1',
  releaseNotes: {
    en_US: 'Internal packaging updates. Standard Notes itself is unchanged.',
    es_ES: 'Actualizaciones internas del paquete. Standard Notes no cambia.',
    de_DE:
      'Interne Aktualisierungen des Pakets. Standard Notes selbst bleibt unverändert.',
    pl_PL:
      'Wewnętrzne aktualizacje pakietu. Sam Standard Notes pozostaje bez zmian.',
    fr_FR:
      'Mises à jour internes du paquet. Standard Notes lui-même reste inchangé.',
  },
  migrations: {
    up: async () => {},
    down: IMPOSSIBLE,
  },
})
