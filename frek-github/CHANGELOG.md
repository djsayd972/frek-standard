# FREK® Changelog

Tous les changements notables du standard FREK sont documentés dans ce fichier.

---

## [0.4] — Mars 2026 — *Version actuelle*

### Ajouté
- Schéma .frek.json v0.4 complet avec tous les champs obligatoires et optionnels
- Support de la cosignature multi-parties (artiste + organisateur + opérateur)
- Champ `proof_level` : strong / standard / weak
- Champ `capture_device` : frek_node / frek_go_mobile / frek_go_web / external_recorder
- Champ `room_signature` pour l'empreinte acoustique de salle
- Champ `rfc3161_token` pour l'horodatage externe
- Champ `bitcoin_anchor` pour l'ancrage décentralisé
- Champ `external_refs` pour la corroboration externe
- Champ `fingerprint_layers` pour le fingerprinting multi-résolution (FP-Low/Mid/High/Rhythm)
- Champ `jurisdiction` avec défaut WIPO-CAM
- Format FREK-ID étendu avec nonce aléatoire optionnel
- Whitepaper v0.4 publié
- Charte Opérateur v1.0 publiée
- Publication GitHub public — antériorité établie

### Architecture
- Définition des deux produits : FREK Go (grand public) et FREK Node (professionnel)
- Spécification du système de réputation progressive opérateurs
- Définition des 3 niveaux de KYC selon le niveau de preuve

---

## [0.3] — Janvier 2026

### Ajouté
- Signature Ed25519 obligatoire
- Validation du schéma via Zod
- Page de vérification publique sur frekcore.com
- Support des champs BPM et genre

### Modifié
- Format FREK-ID standardisé : FREK-YYYY-XX-NNN
- Fingerprint rendu obligatoire (était optionnel en v0.2)

---

## [0.2] — Novembre 2025

### Ajouté
- Champ `audio_fingerprint` (optionnel)
- Champ `tracklist` avec support ISRC
- Champ `event` avec localisation

### Modifié
- Renommage du champ `id` en `mix_id`

---

## [0.1] — Septembre 2025 — *Version initiale*

### Ajouté
- Concept initial FREK
- Structure de base du .frek.json
- Champs : frek_version, artist, event, signature, public_key

---

*Format inspiré de Keep a Changelog — keepachangelog.com*
