# FREK® — Standard d'Identification des DJ Mixes

**Infrastructure de Preuve Audio Locale**  
*Preuve > Service | Local-First | Anti-Surveillance*

> **FREK ne reconnaît pas la musique.**  
> **FREK reconnaît un fait technique, dans un contexte précis.**

---

## Qu'est-ce que FREK ?

FREK est un standard neutre d'identification et de certification des DJ mixes et performances composites. Ce n'est pas une plateforme. Pas un service commercial. C'est un protocole ouvert que plateformes, distributeurs, organisateurs et organismes de droits peuvent adopter sans dépendance propriétaire.

**Le problème résolu :** Un titre a un ISRC. Un album a un UPC. Un DJ mix contenant 80 œuvres n'a aucun identifiant reconnu. FREK comble ce vide.

---

## Contenu du dépôt

```
frek-standard/
├── README.md
├── LICENSE                            CC BY 4.0
├── CHANGELOG.md
├── schema/
│   ├── frek-schema-v0.4.json          Schéma JSON officiel
│   └── frek-schema-v0.4.zod.js        Validation Zod JS
├── examples/
│   ├── valid-signed.frek.json
│   ├── minimal.frek.json
│   └── invalid.frek.json
├── legal/
│   ├── EUIPO-filing.md
│   └── operator-charter.md
└── docs/
    └── whitepaper-v0.4.md
```

---

## Format FREK-ID

```
FREK-YYYY-XX-NNN
Exemple : FREK-2026-MQ-001
```

---

## Licence

**Creative Commons CC BY 4.0** — Attribution obligatoire : FREK® / CVLN Group

---

*© 2025–2026 FREK® / CVLN Group — frekcore.com*
