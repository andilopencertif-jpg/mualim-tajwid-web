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
