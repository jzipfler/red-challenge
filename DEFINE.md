# Phase 1: Define

## Technische Fragen (Vorab)

1. Wie kann ich Patienten und Ärzte unterscheiden?

   - Haben wir eine API-Dokumentation gegen die wir implementieren können?

1. Wie aktuell müssen die angezeigten Daten sein? (Thema Caching)
1. Gibt es bereits einen technischen Durchstich?
   - Können wir direkt loslegen mit der Implementierung oder brauchen wir einen POC um die Anbindung auf die Beine zu stellen?

## Fragen an den Product Owner

Welche Fragen würdest du stellen, bevor du mit der Implementierung beginnst?

1. Wozu dient die Suche? Welches Ziel soll damit erreicht werden? Welchen Anwendungsfall/Prozess wollen wir damit Schlussendlich darstellen?
1. Darf jeder nach allen Daten suchen/sehen/filtern?

   - Brauch es ein Berechtigungskonzept, so dass nur bestimmte Gruppen gewisse Suchabfragen starten dürfen?
   - Muss sichergestellt werden, dass Sitzungen "geleert" werden (swas wie Idle-Schutz)

1. Wie viele Einträge sollen dargestellt werden?

   - Auch abhängig davon was die Schnittstelle anbietet
   - Anzahl Einträge hat Auswirkung auf Ladezeit und die weitere Benutzerführung.
   - z.B.: Soll ein zu großes Ergebnis gesondert behandelt werden, da man in dem Fall ggf. eh nichts "findet" (abhängig davon wie viele Einträge nach "SUCHEN" angezeigt werden)

1. Was sind "relevante Details"?

   - Liste mit den Details.
   - Gibt es Details die für beide Typen gleich sind?
   - Welche unterscheiden sich und wie/wo sollen diese angezeigt werden? --> generisch oder separate Views.
   - Gibt es Infos darüber wie die Details angezeigt werden sollen (je nach Format)?
   - Gibt es Details die immer dargestellt werden soll und welche die nur als "Erweitert" oder ähnlich anzusehen sind und initial ausgeblendet sein können?
   - Sind verchiedene Details unterschiedlich wichtig? (Was soll wo stehen?)
   - Gibt es ein Design für die Anzeige der Daten?
   - Stehen die gewünschten Details bereits durch die API zur Verfügung oder müssen diese Details von uns angereichert werden?

1. Sollen immer nur die Detials eines Ergebnisses sichtbar sein, oder sollen (evtl. später) mehrere Details sichtbar sein?

   - Hat ggf. Auswirkung auf die Darstellung, falls Daten verlgichen werden sollen?

1. Wie soll das Sprungverhalten zwischen Ergebnisliste und Details sein?

## Akzeptanzkriterien

Formuliere 3-5 Akzeptanzkriterien für die beschriebene Suchfunktion.

1. Dem Nutzer soll eine Suchseite für Ärzte und Patienten zur Verfügung gestellt werden die in Form einer Liste dargestellt werden sollen.
2. Der Nutzer soll die Ergebnisse der Suche per Freitext und Typenfilter einschränken können.
   1. Typenfilter kann unterscheiden zwischen `Alle`, `Patienten` und `Ärzte`.
3. Es werden immer alle verfügbaren Einträge angezeigt.
4. Der Nutzer kann für einen bestimmten Listeneintrag die Detals zu diesem Eintrag anschauen.
   1. Für `Patienten` wird `X` angezeigt.
   2. Für `Ärzte` wird `Y` angezeigt.
5. (Optional) Der Nutzer soll beim zurückspringen zur Suche wieder an der Anzeigeposition landen aus der er herausgesprungen ist.
