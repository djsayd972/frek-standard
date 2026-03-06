# FREK® Whitepaper v0.4
**Standard d'Identification des DJ Mixes et Performances Composites**  
*CVLN Group — Mars 2026*

---

## Résumé exécutif

FREK est un standard ouvert d'attestation cryptographique pour les performances musicales composites (DJ mixes, lives, compilations). Il répond à un vide structurel dans l'industrie musicale : les œuvres composites n'ont aucun identifiant reconnu, ce qui bloque leur protection juridique, leur monétisation et leur traçabilité.

FREK ne reconnaît pas la musique. FREK atteste qu'une performance a eu lieu, à une date précise, dans un contexte précis.

---

## 1. Le problème

### 1.1 Vide identitaire des œuvres composites

| Type d'œuvre | Identifiant existant |
|---|---|
| Titre original | ISRC |
| Album | UPC / EAN |
| Partition | ISWC |
| **DJ mix (80 titres)** | **Aucun** |
| **Live composite** | **Aucun** |

Un DJ mix contenant 80 œuvres n'a aucun statut légal propre. Il ne peut pas être déclaré à la SACEM, déposé comme preuve, ni monétisé comme œuvre autonome.

### 1.2 Conséquences pratiques

- Impossibilité de prouver l'antériorité d'un mix
- Litiges non tranchables sur la paternité de performances live
- Blocage de la distribution légale (plateformes, radio)
- Absence de traçabilité pour les organismes de droits

---

## 2. La solution FREK

### 2.1 Principe fondateur

> **Preuve > Service | Local-First | Anti-Surveillance**

FREK génère une empreinte cryptographique d'une performance audio et l'associe à un contexte documenté (artiste, date, lieu, tracklist). Cette empreinte constitue une preuve d'existence à valeur probatoire.

### 2.2 Architecture technique

```
[Fichier audio] → [Analyse FFT + RMS + ZCR] → [SHA-256] → [FREK-ID]
                                                    ↓
                                          [Timestamp + Contexte]
                                                    ↓
                                          [Fichier .frek.json signé]
```

### 2.3 Format FREK-ID

```
FREK-YYYY-XX-NNN
     ↑     ↑  ↑
     Année Code territoire Numéro séquentiel

Exemple : FREK-2026-MQ-001
(Mix certifié en 2026, Martinique, numéro 001)
```

---

## 3. Spécification technique v0.4

### 3.1 Méthode de fingerprinting

**Algorithme standard : `sha256-fft-rms-zcr`**

1. Décodage audio → tableau PCM 32-bit float
2. FFT (Fast Fourier Transform) — taille 2048
3. Calcul RMS (Root Mean Square) par fenêtre
4. Calcul ZCR (Zero-Crossing Rate) par fenêtre  
5. Concaténation des vecteurs → Buffer binaire
6. SHA-256 du buffer → empreinte 64 caractères hex

**Propriétés garanties :**
- Déterministe : même fichier → même empreinte
- Sensible : toute modification audio → empreinte différente
- Irréversible : impossible de reconstruire l'audio depuis l'empreinte

### 3.2 Champs obligatoires du fichier .frek.json

| Champ | Type | Description |
|---|---|---|
| `frek_version` | string | Version du standard (actuellement "0.4") |
| `frek_id` | string | Identifiant unique format FREK-YYYY-XX-NNN |
| `title` | string | Titre de la performance |
| `artist` | string | Nom de l'artiste / DJ |
| `date` | string | Date ISO 8601 (YYYY-MM-DD) |
| `duration_seconds` | integer | Durée en secondes |
| `context` | enum | live / studio / radio / stream / podcast / compilation |
| `fingerprint` | object | Méthode + valeur SHA-256 |
| `timestamp` | object | Date capture + timezone + source |
| `operator` | object | Nom + rôle + contact |

### 3.3 Niveaux de preuve

| Niveau | Description | Composants |
|---|---|---|
| **Basique** | Empreinte locale | fingerprint + timestamp device |
| **Documenté** | + Tracklist | + tracklist complète |
| **Horodaté** | + TSA | + timestamp TSA (RFC 3161) |
| **Signé** | + Signature cryptographique | + signature PGP ou Ed25519 |

---

## 4. Produits FREK

### FREK Go (grand public)
- Interface web sur frekcore.com
- Gratuit, sans compte
- Niveau de preuve : Basique à Documenté
- Usage : DJ indépendant, artiste solo

### FREK Node (professionnel)
- API REST + SDK JS/Python
- Abonnement mensuel
- Niveau de preuve : Horodaté à Signé
- Usage : Label, plateforme, organisateur, collectivité

---

## 5. Cadre légal

### 5.1 Valeur probatoire

Un fichier .frek.json constitue un commencement de preuve de l'existence d'une performance à une date donnée. Il est opposable en cas de litige sur :
- L'antériorité d'un enregistrement
- La paternité d'un mix
- La date d'une prestation live

### 5.2 Juridiction recommandée

FREK opère sous droit français et européen (Directive 2019/790 sur le droit d'auteur dans le marché unique numérique).

### 5.3 Limites

FREK **ne garantit pas** :
- La propriété des œuvres contenues dans le mix
- L'originalité de la performance
- La conformité aux droits des tiers (SACEM, labels)

FREK **garantit** :
- L'existence d'une performance technique à une date
- L'intégrité de l'enregistrement (toute modification invalide l'empreinte)
- La traçabilité de l'opérateur déclarant

---

## 6. Gouvernance et adoption

### 6.1 Licence

Creative Commons CC BY 4.0 — Standard libre, attribution obligatoire : **FREK® / CVLN Group**

### 6.2 Dépôt de marque

- EUIPO (Union Européenne) : dépôt en cours — Classes 38, 41, 42
- INPI (France) : dépôt en cours — Classes 38, 41

### 6.3 Roadmap

| Version | Cible | Nouveautés |
|---|---|---|
| v0.4 | Mars 2026 | Standard publié, site live, premier déploiement CC2026 |
| v0.5 | Juin 2026 | SDK JS/Python, CLI, TSA intégré |
| v0.6 | Sept 2026 | API REST FREK Node, webhooks |
| v1.0 | Déc 2026 | Signature Ed25519, plugin DAW (Traktor/Ableton) |

---

## 7. Premier déploiement : Culture Connect 2026

FREK sera officiellement déployé pour la première fois à **Culture Connect 2026 — Chimin Savann**, Fort-de-France, Martinique, le 22 mai 2026.

Toutes les performances du concert seront certifiées FREK, constituant le premier corpus d'attestations du standard en conditions réelles.

---

*© 2025–2026 FREK® / CVLN Group — frekcore.com*  
*Standard sous licence CC BY 4.0*
