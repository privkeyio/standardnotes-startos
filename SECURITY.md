# Security Policy

This policy covers the Standard Notes Server StartOS package: the code in this repository, any
patches it carries, and how it configures and runs Standard Notes Server. A vulnerability in
Standard Notes itself belongs with its upstream project,
[standardnotes/server](https://github.com/standardnotes/server); follow upstream's own security
policy.

## Reporting a vulnerability

Report privately, never in a public issue, pull request or discussion. Email:

- Address: security@privkey.io
- OpenPGP key: `E749 1A98 55C1 B9D7 99B6  B491 B835 2708 95A8 0B0B`, published at
  <https://api.protonmail.ch/pks/lookup?op=get&search=security@privkey.io>

Or report it through GitHub private vulnerability reporting:
<https://github.com/privkeyio/standardnotes-startos/security/advisories/new>

Include:

- The package version exactly as StartOS shows it, such as `1.2.3:0`.
- What an attacker gains, and what access they need to start.
- Steps to reproduce, ideally from a fresh install.
- Whether you want credit in the release notes, and the name to use.
