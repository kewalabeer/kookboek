# Ons kookboek: recept toevoegen

Kinderkookboek-app (liggend, geen scrollen) op GitHub Pages. Alle recepten staan in `recepten.json`. Voor een nieuw recept pas je alleen dat bestand aan. `index.html` blijft zoals hij is.

## Werkwijze voor Claude

1. Controleer het recept: hoeveelheden, temperatuur, tijden, volgorde. Zet stappen die wachten vragen (oven voorverwarmen, boter zacht laten worden) zo vroeg dat er niemand hoeft te wachten. Benoem je wijzigingen aan Bas en zeg per punt of het gecontroleerd of afgeleid is.
2. Knip het recept in korte schermen met één handeling per scherm. Op een liggende telefoon past ongeveer: een titel van 2 tot 5 woorden, maximaal 3 korte zinnen en eventueel één tip of waarschuwing van één zin. Lijstjes: maximaal 12 korte regels.
3. Herschrijf elke tekst voor kinderen van ongeveer 5 tot 10 jaar. Neem nooit de zinnen van het oorspronkelijke recept over.
   - Spreek het kind aan met "je" en geef één opdracht per zin: "Doe de suiker in de kom."
   - Gebruik korte, gewone woorden. Leg een kookwoord uit of vervang het: niet "blancheren" maar "kook de bonen 3 minuten". Ook "voorverwarmen", "invetten" en "romig mixen" leg je uit.
   - Zeg wat het kind ziet, voelt of hoort, zodat het weet wanneer het klaar is: "tot het licht en zacht is", "als de bal niet meer uit elkaar valt".
   - Gebruik getallen en eenheden die een kind kan afmeten: gram op de weegschaal, eetlepel, theelepel. Een "snufje" is goed. "Naar smaak" en "een scheutje" niet.
   - Schrijf zonder uitroeptekens, en zonder "voorzichtig" als vulwoord. Zeg wat er heet of scherp is en wat het kind dan doet.
   - Houd het bemoedigend en luchtig, zonder kinderachtig te worden. Eindig met iets leuks in de laatste stap.
4. Laat kinderen zoveel mogelijk zelf doen. `samen` gebruik je bij hete dingen, scherpe messen en de magnetron met hete inhoud. `volw` gebruik je alleen als een kind het echt niet mag doen, zoals iets uit een hete oven halen.
5. Voeg het recept toe aan `recepten.json` (achteraan in `recepten`) en controleer of de JSON geldig is.
6. Zet in `sw.js` het versienummer van `CACHE` één hoger (bijvoorbeeld `kookboek-v2`). Dat hoeft alleen als `index.html` of `sw.js` is veranderd. Bij alleen een nieuw recept is het niet nodig.
7. Commit en push naar `main`. Na ongeveer een minuut staat het online. De telefoon haalt het op zodra de app met internet wordt geopend.

## Opbouw van een recept

```json
{
  "id": "pannenkoeken",
  "cat": "avondeten",
  "naam": "Pannenkoeken",
  "sub": "4 personen · 45 minuten",
  "pic": "pie",
  "stappen": [ ... ]
}
```

- `id`: kleine letters en streepjes, uniek.
- `cat`: categorie in het menu, `avondeten` of `lekkers` (koekjes, taart, toetjes). Zonder `cat` komt een recept bij Avondeten. Een nieuwe categorie voeg je toe als knop in `#tabs` in `index.html`.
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

Begin elk recept met een stap "Was je handen" en een lijstje met alle spullen. Sluit af met de stap "Klaar" (`pic: "star"`).

Ingrediënten zet je niet allemaal vooraf klaar, maar per onderdeel:

- Elk onderdeel (`deel`) waarin ingrediënten nodig zijn, begint met een lijststap met titel "Zet klaar" en alleen de ingrediënten van dat onderdeel, met hoeveelheid.
- Noem de hoeveelheid opnieuw in elke stap waarin een ingrediënt erbij gaat: "Doe 100 gram suiker in de kom", niet "Doe de suiker erbij". Zo weet het kind welke suiker of boter bedoeld is als die vaker in het recept zit.
- Moet iets vroeg uit de koelkast om zacht te worden, zet dat dan in de eerste stap.

## Boodschappenlijst (pilot, nu alleen bij noedels-garnalen)

Heeft een recept het veld `boodschappen`, dan staat er in het recept een knop Boodschappen. De lijst is ook direct te openen via `#recept-id/lijst`, staand of liggend.

- Elke regel: `naam`, `hoeveel`, `foto` (sleutel uit `fotos`, mag weg) en `zoek` (waar het in de winkel ligt en waar je op let).
- Volgorde: groente en fruit, vis of vlees, houdbaar, olie. Tel ingrediënten die vaker voorkomen bij elkaar op. Maximaal 12 regels past liggend zonder scrollen.
- `fotos` staat bovenaan in `recepten.json` naast `recepten`: `url` (Wikimedia Commons, 500px), `maker`, `licentie`, `pagina`. Kies foto's zonder winkelmerk, bekijk elke foto zelf en controleer de licentie. Foto's zijn herbruikbaar in andere recepten.

## Tijdelijke versie van een recept

Zet onder een recept `tijdelijk` met `tm` (laatste dag, jjjj-mm-dd) en de velden die tijdelijk anders zijn: `sub`, `stappen`, `boodschappen`. Na die dag toont de app vanzelf weer het gewone recept. Het blok `tijdelijk` mag daarna weg.

## Beschikbare tekeningen (`pic`)

book, hands, list, flour, butter, egg, ball, fridge, oven, heat, mixer, spoon, tin, press, fork, pear, slice, fill, flower, almond, mitt, clock, look, out, cool, jam, brush, sugar, pie, star, veg, grate, pot, drain, wok, shrimp, soy, noodles, leaf, blend, peas, zuc, proc, roll, cutter, cookie, banana, loaf, crumbs, glass, berry, pasta, roast, bacon, wilt, pancake, stack, poff, poffplate

Past er geen enkele tekening, kies dan de tekening die er het dichtst bij komt. Een nieuwe tekening voeg je toe als eenvoudige SVG in het `P`-object in `index.html`, met een viewBox van 120 bij 120 en de kleuren uit `C`. Verhoog daarna de versie van de cache.
