# Arcade Machine

Ein Arcade-Automat im Browser, über den man meine Spiele auswählt und startet.
Die Spiele liegen als eigene Repositories im Ordner `games/` (Git-Submodules).

## Spiele

| Spiel | Repository |
| --- | --- |
| Pepe & the Chicken Chaos | `games/pepe-and-the-chicken-chaos` |

## Klonen

Die Spiele werden nur mit `--recurse-submodules` mit heruntergeladen:

```
git clone --recurse-submodules <URL dieses Repos>
```

Bereits ohne Submodules geklont? Dann im Projektordner:

```
git submodule update --init
```

## Spiele auf den neuesten Stand bringen

```
git submodule update --remote
```

Danach die Änderung im Arcade-Repo committen.
