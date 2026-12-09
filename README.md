# Mualim Tajwid — site web

Version web publique de **Mualim Tajwid**, une application pédagogique d’aide à la récitation et à l’apprentissage du tajwid.

## Contenu

- les 20 dernières sourates du Coran ;
- récitation guidée avec reconnaissance vocale dans le navigateur ;
- comparaison du texte reconnu avec le verset vocalisé ;
- repères pédagogiques de tajwid ;
- parcours de leçons avec exemples audio ;
- mesure initiale adaptée à la voix de l’utilisateur.

## Exécution locale

Le site est statique et se trouve dans le dossier `dist`.

```bash
python3 -m http.server 8765 --directory dist
```

Ouvrez ensuite <http://localhost:8765> dans un navigateur compatible avec la reconnaissance vocale.

## Site public

<https://mualim-tajwid-web.andil-opencertif.chatgpt.site>

L’analyse automatique reste indicative et ne remplace pas l’accompagnement d’un enseignant qualifié.

## V2 — branche de développement indépendante

Le score correspond exclusivement au texte arabe normalisé. La correspondance exacte est distinguée des écarts, avec alignement par distance d’édition ; l’utilisateur peut continuer sans validation si la transcription diffère. Le microphone fournit une estimation locale d’activité sonore (RMS), hors silences approximatifs, sans conserver l’audio brut. La liste contextuelle des règles est partielle (Hafs) et ne prouve pas leur exécution. Le passage au verset suivant est proposé après consultation des résultats. Aucune évaluation individuelle des phonèmes, des madd, de la ghounna ou des makhârij n’est encore validée. La branche main et le Site original ne doivent pas être modifiés par le déploiement Render de cette branche.

Tests : `node tests/tajwid-engine.test.js`.
