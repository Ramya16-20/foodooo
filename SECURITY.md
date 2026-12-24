# Security Policy

## Supported Versions

Foodooo is a front-end prototype. Security fixes are applied to the latest revision of the `main` branch and the current production deployment at https://foodooo-ten.vercel.app.

| Version | Supported |
| --- | --- |
| `main` (latest) | ✅ |
| Older commits / forks | ❌ |

## Reporting a Vulnerability

**Please do not report security vulnerabilities through public GitHub issues, discussions, or pull requests.**

Instead, report them privately using GitHub's [Report a vulnerability](https://github.com/Ramya16-20/foodooo/security/advisories/new) form in the Security Advisories tab of this repository.

Please include, where possible:

- A description of the issue and its potential impact
- Steps to reproduce or a proof of concept
- Affected browser, version, and URL or commit
- Any suggested mitigation

You can expect an acknowledgement within a few days. If the report is accepted, we will work on a fix and coordinate disclosure with you. If it is declined, we will explain why.

## Scope

In scope:

- Vulnerabilities in this repository's source code, dependencies, or build configuration
- Cross-site scripting (XSS), injection, or unsafe HTML rendering in the app
- Sensitive data exposure through the deployed site or CI configuration

Out of scope:

- The demo content itself (menu copy, generated imagery, placeholder telemetry values)
- Issues in third-party services such as Vercel, GitHub, Google Fonts, or Fontshare
- Automated scanner reports without a demonstrated impact

## Notes About This Project

- The repository contains **no backend, database, authentication, or payment processing**. Search and order telemetry are client-side demos powered by local data.
- Do not include real secrets, API keys, or personal data in issues, pull requests, screenshots, or commits.
- If you discover a leaked credential in the repository history, report it privately so it can be rotated and removed.
