# Security Policy

This policy covers the Standard Notes Server StartOS package: the code in this repository, any
patches it carries, and how it configures and runs Standard Notes Server. A vulnerability in
Standard Notes itself belongs with its upstream project,
[standardnotes/server](https://github.com/standardnotes/server); follow upstream's own security
policy.

## Reporting a vulnerability

Report privately, never in a public issue, pull request or discussion. Email:

- Address: information@privkey.io
- OpenPGP key: `548D 1927 B7CB D80D 9A45  1124 6203 839E 6053 1EE4`, published at
  <https://api.protonmail.ch/pks/lookup?op=get&search=information@privkey.io>

Or report it through GitHub private vulnerability reporting:
<https://github.com/privkeyio/standardnotes-startos/security/advisories/new>

Include:

- The package version exactly as StartOS shows it, such as `1.2.3:0`.
- What an attacker gains, and what access they need to start.
- Steps to reproduce, ideally from a fresh install.
- Whether you want credit in the release notes, and the name to use.
