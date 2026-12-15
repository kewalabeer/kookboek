# Ons kookboek: recept toevoegen

Kinderkookboek-app (liggend, geen scrollen) op GitHub Pages. Alle recepten staan in `recepten.json`. Voor een nieuw recept pas je alleen dat bestand aan. `index.html` blijft zoals hij is.

## Werkwijze voor Claude

1. Controleer het recept: hoeveelheden, temperatuur, tijden, volgorde. Zet stappen die wachten vragen (oven voorverwarmen, boter zacht laten worden) zo vroeg dat er niemand hoeft te wachten. Benoem je wijzigingen aan Bas en zeg per punt of het gecontroleerd of afgeleid is.
2. Knip het recept in korte schermen met één handeling per scherm. Op een liggende telefoon past ongeveer: een titel van 2 tot 5 woorden, maximaal 3 korte zinnen en eventueel één tip of waarschuwing van één zin. Lijstjes: maximaal 12 korte regels.
3. Laat kinderen zoveel mogelijk zelf doen. `samen` gebruik je bij hete dingen, scherpe messen en de magnetron met hete inhoud. `volw` gebruik je alleen als een kind het echt niet mag doen, zoals iets uit een hete oven halen.
4. Voeg het recept toe aan `recepten.json` (achteraan in `recepten`) en controleer of de JSON geldig is.
5. Zet in `sw.js` het versienummer van `CACHE` één hoger (bijvoorbeeld `kookboek-v2`). Dat hoeft alleen als `index.html` of `sw.js` is veranderd. Bij alleen een nieuw recept is het niet nodig.
6. Commit en push naar `main`. Na ongeveer een minuut staat het online. De telefoon haalt het op zodra de app met internet wordt geopend.

## Opbouw van een recept

```json
{
  "id": "pannenkoeken",
  "naam": "Pannenkoeken",
  "sub": "4 personen · 45 minuten",
  "pic": "pie",
  "stappen": [ ... ]
}
```

- `id`: kleine letters en streepjes, uniek.
- `sub`: korte regel onder de naam in het menu.
- `pic`: tekening op de menukaart (zie de lijst hieronder).

## Opbouw van een stap

| veld   | verplicht | betekenis |
|--------|-----------|-----------|
| deel   | ja  | kopje bovenin, bijvoorbeeld "Klaarzetten", "Het deeg", "Bakken" |
| pic    | ja  | tekening (zie de lijst hieronder) |
| wie    | ja  | `zelf`, `samen` of `volw` |
| titel  | ja  | 2 tot 5 woorden |
| tekst  | nee | maximaal 3 korte zinnen |
| items  | nee | afvinklijst (ingrediënten of spullen) |
| timer  | nee | minuten; geeft een knop voor de kookwekker |
| knop   | nee | eigen tekst voor de wekkerknop |
| tip    | nee | één zin, met het label "Tip:" |
| let    | nee | één zin, met het label "Let op:" (waarschuwing, rood) |

Begin elk recept met een stap "Was je handen" en lijstjes voor de ingrediënten en de spullen. Sluit af met de stap "Klaar" (`pic: "star"`).

## Beschikbare tekeningen (`pic`)

book, hands, list, flour, butter, egg, ball, fridge, oven, heat, mixer, spoon, tin, press, fork, pear, slice, fill, flower, almond, mitt, clock, look, out, cool, jam, brush, sugar, pie, star

Past er geen enkele tekening, kies dan de tekening die er het dichtst bij komt. Een nieuwe tekening voeg je toe als eenvoudige SVG in het `P`-object in `index.html`, met een viewBox van 120 bij 120 en de kleuren uit `C`. Verhoog daarna de versie van de cache.
