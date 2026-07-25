// Content for backtracking, strings, dp, divide, discrete, calculus, compression, crypto.
// Every algorithm carries a best/avg/worst complexity table.
export const algosExtraContent = {
  // ---- BACKTRACKING ----
  'n-queens': {
    tldr: { en: 'Place N queens on an N×N board so none attack another, by placing column by column and <strong>backtracking</strong> the moment a placement conflicts. Exponential, but pruning makes it practical for moderate N.', de: 'Setze N Damen auf ein N×N-Brett, sodass keine eine andere bedroht, Spalte für Spalte, mit <strong>Backtracking</strong>, sobald eine Setzung kollidiert. Exponentiell, aber durch Pruning für mässige N praktikabel.', sl: 'Postavi N kraljic na ploščo N×N, tako da nobena ne napada druge, s postavljanjem stolpec za stolpcem in <strong>sledenjem nazaj</strong> v trenutku, ko postavitev povzroči spor. Eksponentno, a obrezovanje ga naredi praktičnega za zmerne N.' },
    when: { en: 'The textbook example of backtracking and constraint satisfaction. The pattern (try, recurse, undo) generalizes to Sudoku, graph coloring, and any "fill slots under constraints" puzzle.', de: 'Das Lehrbuchbeispiel für Backtracking und Constraint-Erfüllung. Das Muster (versuchen, rekursieren, zurücknehmen) verallgemeinert sich auf Sudoku, Graphfärbung und jedes Constraint-Puzzle.', sl: 'Šolski primer sledenja nazaj in zadovoljevanja omejitev. Vzorec (poskusi, rekurziraj, razveljavi) se posploši na sudoku, barvanje grafov in vsako uganko vrste „zapolni mesta pod omejitvami”.' },
    how: [
      { en: 'Place a queen in the first safe square of the current row.', de: 'Setze eine Dame auf das erste sichere Feld der aktuellen Zeile.', sl: 'Kraljico postavi na prvo varno polje trenutne vrstice.' },
      { en: 'Recurse to the next row.', de: 'Rekursiere zur nächsten Zeile.', sl: 'Rekurziraj v naslednjo vrstico.' },
      { en: 'If no square in a row is safe, <strong>backtrack</strong>: undo the previous row\'s queen and try its next option.', de: 'Ist kein Feld sicher, <strong>Backtracking</strong>: die Dame der vorigen Zeile zurücknehmen und ihre nächste Option versuchen.', sl: 'Če v vrstici ni varnega polja, <strong>sledi nazaj</strong>: razveljavi kraljico prejšnje vrstice in poskusi njeno naslednjo možnost.' },
      { en: 'Success when all N rows are filled.', de: 'Erfolg, wenn alle N Zeilen gefüllt sind.', sl: 'Uspeh, ko je vseh N vrstic zapolnjenih.' },
    ],
    paper: [
      { en: 'Draw the board. Place a queen, then cross out its row, column, and both diagonals - those squares are now forbidden.', de: 'Brett zeichnen. Dame setzen, dann ihre Zeile, Spalte und beide Diagonalen durchstreichen - diese Felder sind verboten.', sl: 'Nariši ploščo. Postavi kraljico, nato prečrtaj njeno vrstico, stolpec in obe diagonali, ta polja so zdaj prepovedana.' },
      { en: 'Move to the next row; if every square is crossed out, erase the last queen and move it forward. That erasing is the backtrack.', de: 'Zur nächsten Zeile; ist jedes Feld durchgestrichen, die letzte Dame löschen und weiterrücken. Dieses Löschen ist das Backtracking.', sl: 'Premakni se v naslednjo vrstico; če je vsako polje prečrtano, izbriši zadnjo kraljico in jo premakni naprej. To brisanje je sledenje nazaj.' },
    ],
    complexity: [
      { case: { en: 'Worst case', de: 'Schlechtester Fall', sl: 'Najslabši primer' }, time: 'O(N!)', space: 'O(N)', cls: 'worst', note: { en: 'Pruning (checking safety before recursing) cuts the real search far below N! but the worst case is still factorial.', de: 'Pruning (Sicherheitsprüfung vor der Rekursion) drückt die reale Suche weit unter N!, der schlechteste Fall bleibt aber faktoriell.', sl: 'Obrezovanje (preverjanje varnosti pred rekurzijo) zniža dejansko iskanje precej pod N!, a najslabši primer je še vedno fakultetni.' } },
    ],
    pitfalls: [
      { en: 'The diagonal check is where bugs hide: two squares share a diagonal when |row1-row2| = |col1-col2|.', de: 'Die Diagonalprüfung versteckt Fehler: zwei Felder teilen eine Diagonale, wenn |Zeile1-Zeile2| = |Spalte1-Spalte2|.', sl: 'Preverjanje diagonal je tam, kjer se skrivajo hrošči: dve polji sta na isti diagonali, ko je |vrstica1-vrstica2| = |stolpec1-stolpec2|.' },
    ],
  },
  'graph-coloring': {
    tldr: { en: 'Assign one of k colors to every node so no two connected nodes share a color, via backtracking. Deciding if k colors suffice (the chromatic number) is <strong>NP-complete</strong> for k≥3.', de: 'Weise jedem Knoten eine von k Farben zu, sodass keine zwei verbundenen Knoten dieselbe Farbe teilen, per Backtracking. Zu entscheiden, ob k Farben genügen (chromatische Zahl), ist für k≥3 <strong>NP-vollständig</strong>.', sl: 'Vsakemu vozlišču dodeli eno od k barv, tako da nobeni povezani vozlišči nimata iste barve, s sledenjem nazaj. Odločanje, ali k barv zadošča (kromatično število), je <strong>NP-polno</strong> za k≥3.' },
    when: { en: 'Register allocation in compilers, scheduling (two meetings sharing a participant cannot run at the same time), map coloring, frequency assignment. Any "things that conflict must differ" problem.', de: 'Registerzuteilung in Compilern, Scheduling (zwei Termine mit gemeinsamem Teilnehmer dürfen nicht gleichzeitig laufen), Kartenfärbung, Frequenzzuteilung. Jedes „Konfliktpartner müssen sich unterscheiden"-Problem.', sl: 'Dodeljevanje registrov v prevajalnikih, razporejanje (dva sestanka s skupnim udeležencem ne smeta potekati hkrati), barvanje zemljevidov, dodeljevanje frekvenc. Vsak problem vrste „stvari, ki se spopadajo, morajo biti različne”.' },
    how: [
      { en: 'Pick an uncolored node.', de: 'Einen ungefärbten Knoten wählen.', sl: 'Izberi nepobarvano vozlišče.' },
      { en: 'Try each color 1..k that no neighbor already uses.', de: 'Jede Farbe 1..k versuchen, die kein Nachbar nutzt.', sl: 'Poskusi vsako barvo 1..k, ki je noben sosed še ne uporablja.' },
      { en: 'Recurse; if no color works for a later node, backtrack and recolor.', de: 'Rekursieren; klappt für einen späteren Knoten keine Farbe, zurück und umfärben.', sl: 'Rekurziraj; če za poznejše vozlišče nobena barva ne deluje, sledi nazaj in prebarvaj.' },
    ],
    complexity: [
      { case: { en: 'Worst case', de: 'Schlechtester Fall', sl: 'Najslabši primer' }, time: 'O(k^V)', space: 'O(V)', cls: 'worst', note: { en: 'V nodes, each tried with up to k colors. NP-complete in general; heuristics help in practice.', de: 'V Knoten, je bis zu k Farben. Allgemein NP-vollständig; Heuristiken helfen praktisch.', sl: 'V vozlišč, vsako preizkušeno z do k barvami. Splošno NP-polno; v praksi pomagajo hevristike.' } },
    ],
    pitfalls: [
      { en: 'Two colors suffice if and only if the graph is bipartite (no odd cycle) - a well-known result.', de: 'Zwei Farben genügen genau dann, wenn der Graph bipartit ist (kein ungerader Zyklus) - ein bekanntes Resultat.', sl: 'Dve barvi zadoščata natanko takrat, ko je graf dvodelen (brez lihega cikla), znan rezultat.' },
    ],
  },
  'sudoku': {
    tldr: { en: 'Fill a 9×9 grid so each row, column and 3×3 box holds 1-9, by trying digits in empty cells and <strong>backtracking</strong> on dead ends. Same engine as N-Queens.', de: 'Fülle ein 9×9-Gitter, sodass jede Zeile, Spalte und 3×3-Box 1-9 enthält, durch Ziffern-Versuche in leeren Zellen und <strong>Backtracking</strong> bei Sackgassen.', sl: 'Zapolni mrežo 9×9, tako da vsaka vrstica, stolpec in kvadrat 3×3 vsebuje 1-9, s poskušanjem števk v praznih celicah in <strong>sledenjem nazaj</strong> ob slepih ulicah. Isti motor kot pri N kraljicah.' },
    when: { en: 'A friendly demonstration of constraint-satisfaction backtracking. The real-world cousins are scheduling and resource-allocation solvers.', de: 'Eine zugängliche Demo von Constraint-Backtracking. Die Verwandten in der Praxis sind Scheduling- und Ressourcen-Solver.', sl: 'Prijazna predstavitev sledenja nazaj pri zadovoljevanju omejitev. Sorodniki iz resničnega sveta so reševalniki razporejanja in dodeljevanja virov.' },
    how: [
      { en: 'Find the next empty cell.', de: 'Die nächste leere Zelle finden.', sl: 'Poišči naslednjo prazno celico.' },
      { en: 'Try digits 1-9; keep one only if it breaks no row/column/box rule.', de: 'Ziffern 1-9 versuchen; eine nur behalten, wenn sie keine Zeilen-/Spalten-/Box-Regel verletzt.', sl: 'Poskusi števke 1-9; obdrži le tisto, ki ne krši nobenega pravila vrstice/stolpca/kvadrata.' },
      { en: 'Recurse; if the grid gets stuck, erase and try the next digit (backtrack).', de: 'Rekursieren; steckt das Gitter fest, löschen und nächste Ziffer (Backtracking).', sl: 'Rekurziraj; če mreža obtiči, izbriši in poskusi naslednjo števko (sledenje nazaj).' },
    ],
    complexity: [
      { case: { en: 'Worst case', de: 'Schlechtester Fall', sl: 'Najslabši primer' }, time: 'O(9^m)', space: 'O(m)', cls: 'worst', note: { en: 'm = empty cells. Constraint checks prune most of the 9^m space, so real puzzles solve fast.', de: 'm = leere Zellen. Constraint-Prüfungen beschneiden den Grossteil von 9^m, echte Rätsel lösen schnell.', sl: 'm = prazne celice. Preverjanja omejitev obrežejo večino prostora 9^m, zato se resnične uganke rešijo hitro.' } },
    ],
    pitfalls: [
      { en: 'Choosing the most-constrained empty cell first (fewest candidates) dramatically speeds the search.', de: 'Zürst die am stärksten eingeschränkte Zelle (wenigste Kandidaten) zu wählen, beschleunigt die Suche stark.', sl: 'Če najprej izbereš najbolj omejeno prazno celico (najmanj kandidatov), se iskanje močno pospeši.' },
    ],
  },
  // ---- STRINGS ----
  'naive-match': {
    tldr: { en: 'Check the pattern against every position in the text, left to right, sliding by one on a mismatch. <strong>O(nm)</strong> worst case - simple but slow. The baseline every smarter algorithm beats.', de: 'Prüfe das Muster an jeder Textposition, links nach rechts, bei Fehler um eins schieben. <strong>O(nm)</strong> im schlechtesten Fall - einfach, aber langsam.', sl: 'Vzorec preveri na vsakem položaju v besedilu, od leve proti desni, ob neujemanju zdrsne za enega. <strong>O(nm)</strong> v najslabšem primeru, preprosto, a počasno. Osnova, ki jo prekaša vsak pametnejši algoritem.' },
    when: { en: 'Short texts or one-off searches where the code simplicity outweighs speed. Mostly a teaching baseline against KMP, Boyer-Moore, etc.', de: 'Kurze Texte oder Einmalsuchen, wo Einfachheit über Tempo siegt. Meist eine Lehr-Basislinie gegen KMP, Boyer-Moore usw.', sl: 'Kratka besedila ali enkratna iskanja, kjer preprostost kode odtehta hitrost. Večinoma učna osnova za primerjavo s KMP, Boyer-Moore itd.' },
    how: [
      { en: 'Align the pattern at text position i.', de: 'Muster an Textposition i ausrichten.', sl: 'Poravnaj vzorec na položaj besedila i.' },
      { en: 'Compare characters left to right.', de: 'Zeichen links nach rechts vergleichen.', sl: 'Primerjaj znake od leve proti desni.' },
      { en: 'On a mismatch, slide the pattern one position right and restart - re-checking characters you already saw.', de: 'Bei Fehler das Muster um eins nach rechts schieben und neu starten - bereits gesehene Zeichen erneut prüfen.', sl: 'Ob neujemanju vzorec zdrsni za en položaj v desno in začni znova, znova preverjaš znake, ki si jih že videl.' },
    ],
    complexity: [
      { case: { en: 'Best', de: 'Bester', sl: 'Najboljši primer' }, time: 'O(n)', space: 'O(1)', cls: 'best' },
      { case: { en: 'Worst', de: 'Schlechtester', sl: 'Najslabši primer' }, time: 'O(n∗m)', space: 'O(1)', cls: 'worst', note: { en: 'Worst case like text "AAAA...A", pattern "AAAB": almost a full pattern scan at every position.', de: 'Schlechtester Fall wie Text "AAAA...A", Muster "AAAB": fast ein voller Musterscan an jeder Position.', sl: 'Najslabši primer kot besedilo „AAAA...A”, vzorec „AAAB”: skoraj popolni pregled vzorca na vsakem položaju.' } },
    ],
    pitfalls: [
      { en: 'The waste is re-comparing characters after a mismatch. KMP removes exactly that waste.', de: 'Die Verschwendung ist das erneute Vergleichen nach einem Fehler. KMP beseitigt genau das.', sl: 'Izguba je ponovno primerjanje znakov po neujemanju. KMP odstrani prav to izgubo.' },
    ],
  },
  'kmp': {
    tldr: { en: 'Searches in <strong>O(n+m)</strong> by precomputing a failure table so that, on a mismatch, it shifts the pattern smartly and <strong>never re-reads a text character</strong>. The classic linear-time string search.', de: 'Sucht in <strong>O(n+m)</strong>, indem es eine Fehlertabelle vorberechnet, sodass es bei einem Fehler das Muster clever verschiebt und <strong>nie ein Textzeichen erneut liest</strong>.', sl: 'Išče v <strong>O(n+m)</strong>, tako da vnaprej izračuna tabelo neuspeha, da ob neujemanju vzorec pametno premakne in <strong>nikoli znova ne prebere znaka besedila</strong>. Klasično linearno iskanje nizov.' },
    when: { en: 'Guaranteed linear search regardless of input, streaming text (you never need to back up), and as a building block in other string algorithms.', de: 'Garantiert lineare Suche unabhängig von der Eingabe, Streaming-Text (kein Zurücksetzen) und als Baustein anderer String-Algorithmen.', sl: 'Zajamčeno linearno iskanje ne glede na vhod, pretočno besedilo (nikoli se ti ni treba vrniti) in kot gradnik v drugih algoritmih za nize.' },
    how: [
      { en: 'Precompute failure[j] = length of the longest proper prefix of pattern[0..j] that is also a suffix.', de: 'failure[j] vorberechnen = Länge des längsten echten Präfixes von pattern[0..j], das auch Suffix ist.', sl: 'Vnaprej izračunaj failure[j] = dolžina najdaljše prave predpone vzorca pattern[0..j], ki je hkrati pripona.' },
      { en: 'Scan the text once. On a match, advance both.', de: 'Den Text einmal scannen. Bei Treffer beide weiter.', sl: 'Besedilo preglej enkrat. Ob ujemanju napreduj oboje.' },
      { en: 'On a mismatch at pattern position j, jump to failure[j-1] instead of restarting - the text pointer never moves backward.', de: 'Bei Fehler an Musterposition j zu failure[j-1] springen statt neu zu starten - der Textzeiger geht nie zurück.', sl: 'Ob neujemanju na položaju vzorca j skoči na failure[j-1], namesto da začneš znova, kazalec besedila se nikoli ne premakne nazaj.' },
    ],
    complexity: [
      { case: { en: 'Build table', de: 'Tabelle bauen', sl: 'Gradnja tabele' }, time: 'O(m)', space: 'O(m)', cls: 'best' },
      { case: { en: 'Search', de: 'Suche', sl: 'Iskanje' }, time: 'O(n)', space: 'O(m)', cls: 'best', note: { en: 'Total O(n+m) in all cases - the worst case is linear too, unlike naive.', de: 'Insgesamt O(n+m) in allen Fällen - auch der schlechteste ist linear, anders als naiv.', sl: 'Skupno O(n+m) v vseh primerih, tudi najslabši primer je linearen, drugače kot pri naivnem.' } },
    ],
    pitfalls: [
      { en: 'The failure function is over the <strong>pattern only</strong>, never the text. Building it is the part people get wrong.', de: 'Die Fehlerfunktion bezieht sich nur auf das <strong>Muster</strong>, nie auf den Text. Ihr Aufbau ist der Fehlerpunkt.', sl: 'Funkcija neuspeha je le nad <strong>vzorcem</strong>, nikoli nad besedilom. Njena gradnja je del, ki ga ljudje zgrešijo.' },
    ],
  },
  'boyer-moore': {
    tldr: { en: 'Compares the pattern <strong>right to left</strong> and skips ahead using a bad-character table, often examining far fewer than n characters - <strong>sub-linear in practice</strong>. The fastest general string search for large alphabets.', de: 'Vergleicht das Muster <strong>rechts nach links</strong> und springt per Bad-Character-Tabelle, oft weit weniger als n Zeichen - <strong>praktisch sublinear</strong>.', sl: 'Vzorec primerja <strong>z desne proti levi</strong> in preskakuje naprej s tabelo slabega znaka, pogosto pregleda precej manj kot n znakov, <strong>v praksi podlinearno</strong>. Najhitrejše splošno iskanje nizov za velike abecede.' },
    when: { en: 'Searching long texts over large alphabets (natural language, byte data). It is what grep-like tools use. The longer the pattern, the bigger the jumps.', de: 'Lange Texte über grossen Alphabeten (natürliche Sprache, Bytes). grep-ähnliche Werkzeuge nutzen es. Je länger das Muster, desto grösser die Sprünge.', sl: 'Iskanje po dolgih besedilih z velikimi abecedami (naravni jezik, bajtni podatki). To uporabljajo orodja v slogu grep. Daljši ko je vzorec, večji so skoki.' },
    how: [
      { en: 'Align the pattern and compare from its rightmost character leftward.', de: 'Muster ausrichten und vom rechtesten Zeichen nach links vergleichen.', sl: 'Poravnaj vzorec in primerjaj od njegovega skrajno desnega znaka proti levi.' },
      { en: 'On a mismatch, use the bad-character rule: shift so the mismatched text character lines up with its last occurrence in the pattern.', de: 'Bei Fehler die Bad-Character-Regel: so verschieben, dass das fehlerhafte Zeichen mit seinem letzten Vorkommen im Muster fluchtet.', sl: 'Ob neujemanju uporabi pravilo slabega znaka: premakni tako, da se neujemajoči znak besedila poravna z njegovim zadnjim pojavom v vzorcu.' },
      { en: 'If the character is not in the pattern, skip the whole pattern length.', de: 'Ist das Zeichen nicht im Muster, die ganze Musterlänge überspringen.', sl: 'Če znaka v vzorcu ni, preskoči celotno dolžino vzorca.' },
    ],
    complexity: [
      { case: { en: 'Best', de: 'Bester', sl: 'Najboljši primer' }, time: 'O(n/m)', space: 'O(k)', cls: 'best' },
      { case: { en: 'Average', de: 'Durchschnitt', sl: 'Povprečni primer' }, time: 'O(n)', space: 'O(k)', cls: 'avg' },
      { case: { en: 'Worst', de: 'Schlechtester', sl: 'Najslabši primer' }, time: 'O(n∗m)', space: 'O(k)', cls: 'worst', note: { en: 'k = alphabet size. Best case skips m at a time. Full Boyer-Moore adds a good-suffix rule to bound the worst case to O(n).', de: 'k = Alphabetgrösse. Bester Fall springt je m. Voll-Boyer-Moore ergänzt eine Good-Suffix-Regel und begrenzt den schlechtesten Fall auf O(n).', sl: 'k = velikost abecede. V najboljšem primeru preskoči po m naenkrat. Polni Boyer-Moore doda pravilo dobre pripone, ki omeji najslabši primer na O(n).' } },
    ],
    pitfalls: [
      { en: 'Right-to-left comparison is the key idea and what makes the big jumps possible.', de: 'Der Rechts-nach-links-Vergleich ist die Kernidee und ermöglicht die grossen Sprünge.', sl: 'Primerjava z desne proti levi je ključna zamisel in tisto, kar omogoča velike skoke.' },
    ],
  },
  'rabin-karp': {
    tldr: { en: 'Hashes the pattern and each text window, comparing <strong>hashes</strong> first and only verifying characters on a hash hit. A <strong>rolling hash</strong> updates each window in O(1). Great for multiple-pattern search.', de: 'Hasht das Muster und jedes Textfenster, vergleicht zürst <strong>Hashes</strong> und prüft Zeichen nur bei Treffer. Ein <strong>rollender Hash</strong> aktualisiert jedes Fenster in O(1).', sl: 'Razprši vzorec in vsako okno besedila ter najprej primerja <strong>razpršitvi</strong> in znake preveri le ob zadetku razpršitve. <strong>Kotaleča razpršitev</strong> posodobi vsako okno v O(1). Odlično za iskanje več vzorcev.' },
    when: { en: 'Searching for many patterns at once (hash them all), plagiarism/duplicate detection, and 2D pattern search. The rolling hash is the reusable idea.', de: 'Suche nach vielen Mustern gleichzeitig, Plagiats-/Duplikaterkennung und 2D-Mustersuche. Der rollende Hash ist die wiederverwendbare Idee.', sl: 'Iskanje mnogo vzorcev hkrati (vse jih razprši), zaznavanje plagiatov/dvojnikov in dvodimenzionalno iskanje vzorcev. Kotaleča razpršitev je ponovno uporabna zamisel.' },
    how: [
      { en: 'Compute a hash of the pattern and of the first text window.', de: 'Hash des Musters und des ersten Fensters berechnen.', sl: 'Izračunaj razpršitev vzorca in prvega okna besedila.' },
      { en: 'Slide the window; update its hash in O(1) by removing the old char and adding the new (rolling hash).', de: 'Fenster schieben; Hash in O(1) aktualisieren, altes Zeichen raus, neues rein (rollender Hash).', sl: 'Zdrsni okno; njegovo razpršitev posodobi v O(1) tako, da odstraniš stari znak in dodaš novega (kotaleča razpršitev).' },
      { en: 'When hashes match, verify the actual characters (to rule out a collision).', de: 'Bei Hash-Treffer die echten Zeichen prüfen (Kollision ausschliessen).', sl: 'Ko se razpršitvi ujemata, preveri dejanske znake (da izključiš trk).' },
    ],
    complexity: [
      { case: { en: 'Average', de: 'Durchschnitt', sl: 'Povprečni primer' }, time: 'O(n+m)', space: 'O(1)', cls: 'best' },
      { case: { en: 'Worst', de: 'Schlechtester', sl: 'Najslabši primer' }, time: 'O(n∗m)', space: 'O(1)', cls: 'worst', note: { en: 'Worst case is many hash collisions (bad modulus). A good prime modulus keeps it near linear.', de: 'Schlechtester Fall sind viele Hash-Kollisionen (schlechter Modul). Ein guter Primmodul hält es nahe linear.', sl: 'Najslabši primer je mnogo trkov razpršitve (slab modul). Dober praštevilski modul ga ohranja blizu linearnega.' } },
    ],
    pitfalls: [
      { en: 'A hash match does not guarantee a real match - you must verify characters, or collisions give false positives.', de: 'Ein Hash-Treffer garantiert keinen echten Treffer - Zeichen prüfen, sonst falsche Positive durch Kollisionen.', sl: 'Ujemanje razpršitev ne zagotavlja pravega ujemanja, znake moraš preveriti, sicer trki dajo lažne zadetke.' },
    ],
  },
  'horspool': {
    tldr: { en: 'A simplified Boyer-Moore that uses only the bad-character rule, keyed on <strong>the character at the end of the window</strong>. Easy to implement, fast in practice, O(nm) worst case.', de: 'Ein vereinfachtes Boyer-Moore, nur mit Bad-Character-Regel, basierend auf <strong>dem Zeichen am Fensterende</strong>. Einfach, praktisch schnell, O(nm) im schlechtesten Fall.', sl: 'Poenostavljen Boyer-Moore, ki uporablja le pravilo slabega znaka, ključeno na <strong>znak na koncu okna</strong>. Preprost za izvedbo, hiter v praksi, O(nm) v najslabšem primeru.' },
    when: { en: 'When you want most of Boyer-Moore\'s speed with much simpler code. A common practical choice.', de: 'Wenn man fast die Geschwindigkeit von Boyer-Moore mit viel einfacherem Code will. Eine häufige praktische Wahl.', sl: 'Kadar želiš večino hitrosti Boyer-Moore z mnogo preprostejšo kodo. Pogosta praktična izbira.' },
    how: [
      { en: 'Compare the window right to left.', de: 'Fenster rechts nach links vergleichen.', sl: 'Okno primerjaj z desne proti levi.' },
      { en: 'On any mismatch, look at the text character aligned with the LAST position of the window.', de: 'Bei Fehler das Textzeichen an der LETZTEN Fensterposition ansehen.', sl: 'Ob vsakem neujemanju poglej znak besedila, poravnan z ZADNJIM položajem okna.' },
      { en: 'Shift the pattern so that character aligns with its rightmost occurrence in the pattern (excluding the last).', de: 'Muster so verschieben, dass dieses Zeichen mit seinem rechtesten Vorkommen im Muster fluchtet (ohne das letzte).', sl: 'Vzorec premakni tako, da se ta znak poravna z njegovim skrajno desnim pojavom v vzorcu (razen zadnjega).' },
    ],
    complexity: [
      { case: { en: 'Average', de: 'Durchschnitt', sl: 'Povprečni primer' }, time: 'O(n)', space: 'O(k)', cls: 'avg' },
      { case: { en: 'Worst', de: 'Schlechtester', sl: 'Najslabši primer' }, time: 'O(n∗m)', space: 'O(k)', cls: 'worst', note: { en: 'Shift is always decided by the window-end character. k = alphabet size.', de: 'Der Sprung entscheidet sich stets am Fensterend-Zeichen. k = Alphabetgrösse.', sl: 'Premik vedno določa znak na koncu okna. k = velikost abecede.' } },
    ],
    pitfalls: [
      { en: 'It looks at the window-end char; Sunday looks one past the window. Confusing the two is the classic error.', de: 'Es schaut auf das Fensterend-Zeichen; Sunday eins dahinter. Verwechslung ist der klassische Fehler.', sl: 'Gleda znak na koncu okna; Sunday gleda enega za oknom. Zamenjava obeh je klasična napaka.' },
    ],
  },
  'sunday': {
    tldr: { en: 'A Boyer-Moore variant that, on a mismatch, inspects <strong>the character one position past the window</strong> to decide the shift - often jumping further than Horspool. Simple and fast.', de: 'Eine Boyer-Moore-Variante, die bei Fehler <strong>das Zeichen eine Position hinter dem Fenster</strong> prüft - springt oft weiter als Horspool. Einfach und schnell.', sl: 'Različica Boyer-Moore, ki ob neujemanju pregleda <strong>znak en položaj za oknom</strong>, da določi premik, pogosto skoči dlje kot Horspool. Preprosto in hitro.' },
    when: { en: 'A strong simple choice for general searching, especially when patterns are short. Often beats Horspool on average.', de: 'Eine starke, einfache Wahl für allgemeine Suche, besonders bei kurzen Mustern. Schlägt Horspool oft im Schnitt.', sl: 'Močna in preprosta izbira za splošno iskanje, zlasti ko so vzorci kratki. V povprečju pogosto prekaša Horspool.' },
    how: [
      { en: 'Compare the window (either direction).', de: 'Fenster vergleichen (beliebige Richtung).', sl: 'Primerjaj okno (v katerikoli smeri).' },
      { en: 'On a mismatch, look at text[i+m] - the character just AFTER the current window.', de: 'Bei Fehler text[i+m] ansehen - das Zeichen direkt NACH dem Fenster.', sl: 'Ob neujemanju poglej text[i+m], znak tik ZA trenutnim oknom.' },
      { en: 'Shift so that character aligns with its rightmost occurrence in the pattern; if absent, shift past it entirely.', de: 'So verschieben, dass dieses Zeichen mit seinem rechtesten Vorkommen fluchtet; fehlt es, komplett darüber hinweg.', sl: 'Premakni tako, da se ta znak poravna z njegovim skrajno desnim pojavom v vzorcu; če ga ni, premakni čezenj v celoti.' },
    ],
    complexity: [
      { case: { en: 'Average', de: 'Durchschnitt', sl: 'Povprečni primer' }, time: 'O(n)', space: 'O(k)', cls: 'avg' },
      { case: { en: 'Worst', de: 'Schlechtester', sl: 'Najslabši primer' }, time: 'O(n∗m)', space: 'O(k)', cls: 'worst', note: { en: 'The shift character is one past the window (index i+m) - this is the defining detail.', de: 'Das Sprungzeichen liegt eins hinter dem Fenster (Index i+m) - das ist das definierende Detail.', sl: 'Znak premika je en za oknom (indeks i+m), to je odločilna podrobnost.' } },
    ],
    pitfalls: [
      { en: 'Look at the char AFTER the window, not the last char IN it - that is what separates Sunday from Horspool.', de: 'Das Zeichen NACH dem Fenster ansehen, nicht das letzte DARIN - das trennt Sunday von Horspool.', sl: 'Poglej znak ZA oknom, ne zadnjega znaka V njem, to loči Sunday od Horspoola.' },
    ],
  },
  // ---- DP & DIVIDE ----
  'binary-search': {
    tldr: { en: 'Finds a value in a <strong>sorted</strong> array by repeatedly halving the search range. <strong>O(log n)</strong> - 30 steps suffice for a billion items. Useless on unsorted data.', de: 'Findet einen Wert in einem <strong>sortierten</strong> Array, indem der Bereich wiederholt halbiert wird. <strong>O(log n)</strong> - 30 Schritte genügen für eine Milliarde Elemente.', sl: 'V <strong>urejeni</strong> tabeli poišče vrednost s ponavljajočim razpolavljanjem razpona iskanja. <strong>O(log n)</strong>, 30 korakov zadošča za milijardo elementov. Neuporabno na neurejenih podatkih.' },
    when: { en: 'Any lookup in sorted data; also the pattern behind "binary search on the answer" optimization problems and finding insertion points. Requires random access (arrays, not linked lists).', de: 'Jede Suche in sortierten Daten; auch das Muster hinter „Binäre Suche auf der Antwort" und dem Finden von Einfügepunkten. Braucht wahlfreien Zugriff.', sl: 'Vsako iskanje v urejenih podatkih; tudi vzorec za optimizacijskimi problemi „dvojiško iskanje po odgovoru” in iskanje vstavnih mest. Zahteva naključni dostop (tabele, ne povezani seznami).' },
    how: [
      { en: 'Look at the middle element of the current range.', de: 'Das mittlere Element des aktuellen Bereichs ansehen.', sl: 'Poglej srednji element trenutnega razpona.' },
      { en: 'If it equals the target, done. If smaller, discard the left half; if larger, discard the right half.', de: 'Gleich dem Ziel? Fertig. Kleiner? Linke Hälfte verwerfen; grösser? Rechte verwerfen.', sl: 'Če je enak cilju, konec. Če je manjši, zavrzi levo polovico; če večji, zavrzi desno polovico.' },
      { en: 'Repeat on the remaining half until found or the range is empty.', de: 'Auf der verbleibenden Hälfte wiederholen, bis gefunden oder der Bereich leer ist.', sl: 'Ponovi na preostali polovici, dokler ne najdeš ali razpon ni prazen.' },
    ],
    complexity: [
      { case: { en: 'Best', de: 'Bester', sl: 'Najboljši primer' }, time: 'O(1)', space: 'O(1)', cls: 'best' },
      { case: { en: 'Average / Worst', de: 'Durchschnitt / Schlecht.', sl: 'Povprečni / najslabši primer' }, time: 'O(log n)', space: 'O(1)', cls: 'avg', note: { en: 'The array MUST be sorted first; sorting is O(n log n), so binary search pays off when you search many times.', de: 'Das Array MUSS zürst sortiert sein; Sortieren ist O(n log n), daher lohnt binäre Suche bei vielen Suchen.', sl: 'Tabela MORA biti prej urejena; urejanje je O(n log n), zato se dvojiško iskanje splača, kadar iščeš mnogokrat.' } },
    ],
    pitfalls: [
      { en: 'mid = lo + (hi-lo)/2, not (lo+hi)/2, to avoid integer overflow - a famous real-world bug.', de: 'mid = lo + (hi-lo)/2, nicht (lo+hi)/2, um Überlauf zu vermeiden - ein berühmter realer Fehler.', sl: 'mid = lo + (hi-lo)/2, ne (lo+hi)/2, da se izogneš celoštevilski prekoračitvi, znanemu hrošču iz resničnega sveta.' },
      { en: 'Off-by-one in the loop bounds (lo ≤ hi vs lo < hi) is the #1 implementation mistake.', de: 'Off-by-one in den Schleifengrenzen (lo ≤ hi vs lo < hi) ist der häufigste Fehler.', sl: 'Napaka za ena v mejah zanke (lo ≤ hi proti lo < hi) je napaka izvedbe številka ena.' },
    ],
  },
  'edit-distance': {
    tldr: { en: 'The minimum number of single-character insertions, deletions, or substitutions to turn one string into another, via a DP table. <strong>O(nm)</strong>. The classic "fill the grid" dynamic-programming problem.', de: 'Die minimale Anzahl von Einzelzeichen-Einfügungen, -Löschungen oder -Ersetzungen, um eine Zeichenkette in eine andere zu verwandeln, per DP-Tabelle. <strong>O(nm)</strong>. Das klassische „Gitter ausfüllen"-Problem.', sl: 'Najmanjše število vstavljanj, brisanj ali zamenjav posameznih znakov, da en niz spremeniš v drugega, prek tabele dinamičnega programiranja. <strong>O(nm)</strong>. Klasičen problem „zapolni mrežo”.' },
    when: { en: 'Spell-checkers, DNA sequence alignment, diff tools, fuzzy search, autocorrect. Whenever you need "how similar are these two strings".', de: 'Rechtschreibprüfung, DNA-Alignment, Diff-Werkzeuge, unscharfe Suche, Autokorrektur. Immer wenn „wie ähnlich sind diese Zeichenketten".', sl: 'Črkovalniki, poravnava zaporedij DNK, orodja diff, mehko iskanje, samopopravljanje. Kadar potrebuješ „kako podobna sta ta dva niza”.' },
    how: [
      { en: 'Build a table D where D[i][j] = edit distance between the first i chars of A and first j of B.', de: 'Tabelle D bauen, D[i][j] = Editierdistanz der ersten i Zeichen von A und ersten j von B.', sl: 'Zgradi tabelo D, kjer je D[i][j] = urejevalna razdalja med prvimi i znaki A in prvimi j znaki B.' },
      { en: 'Row 0 and column 0 are 0,1,2,... (cost of pure insertions/deletions).', de: 'Zeile 0 und Spalte 0 sind 0,1,2,... (Kosten reiner Einfügungen/Löschungen).', sl: 'Vrstica 0 in stolpec 0 sta 0,1,2,... (cena čistih vstavljanj/brisanj).' },
      { en: 'Each cell = min(delete D[i-1][j]+1, insert D[i][j-1]+1, substitute D[i-1][j-1]+cost). cost is 0 if the chars match.', de: 'Jede Zelle = min(Löschen D[i-1][j]+1, Einfügen D[i][j-1]+1, Ersetzen D[i-1][j-1]+Kosten). Kosten 0 bei Zeichengleichheit.', sl: 'Vsaka celica = min(brisanje D[i-1][j]+1, vstavljanje D[i][j-1]+1, zamenjava D[i-1][j-1]+cena). cena je 0, če se znaka ujemata.' },
    ],
    paper: [
      { en: 'Draw the grid with A down the side and B across the top. Fill row 0 and column 0 with 0,1,2,...', de: 'Gitter mit A an der Seite, B oben zeichnen. Zeile 0 und Spalte 0 mit 0,1,2,... füllen.', sl: 'Nariši mrežo z A ob strani in B čez vrh. Vrstico 0 in stolpec 0 zapolni z 0,1,2,...' },
      { en: 'Fill left-to-right, top-to-bottom. For each cell look at three neighbors (up, left, up-left) and take the minimum per the rule.', de: 'Links-nach-rechts, oben-nach-unten füllen. Pro Zelle drei Nachbarn (oben, links, oben-links) ansehen und das Minimum nehmen.', sl: 'Zapolnjuj od leve proti desni, od vrha proti dnu. Za vsako celico poglej tri sosede (zgoraj, levo, zgoraj levo) in po pravilu vzemi najmanjšega.' },
      { en: 'The answer is the bottom-right cell.', de: 'Die Antwort ist die Zelle unten rechts.', sl: 'Odgovor je celica spodaj desno.' },
    ],
    complexity: [
      { case: { en: 'All cases', de: 'Alle Fälle', sl: 'Vsi primeri' }, time: 'O(n∗m)', space: 'O(n∗m)', cls: 'avg', note: { en: 'Space can be reduced to O(min(n,m)) by keeping only two rows - a common optimization question.', de: 'Speicher auf O(min(n,m)) reduzierbar, indem nur zwei Zeilen gehalten werden - häufige Optimierungsfrage.', sl: 'Prostor lahko zmanjšaš na O(min(n,m)), tako da hraniš le dve vrstici, pogosto vprašanje o optimizaciji.' } },
    ],
    pitfalls: [
      { en: 'Substitution cost is 0 when characters are equal (copy the diagonal), 1 otherwise. Forgetting that breaks everything.', de: 'Ersetzungskosten sind 0 bei Zeichengleichheit (Diagonale kopieren), sonst 1. Das zu vergessen bricht alles.', sl: 'Cena zamenjave je 0, ko sta znaka enaka (kopiraj diagonalo), sicer 1. Pozaba tega vse pokvari.' },
    ],
  },
}
