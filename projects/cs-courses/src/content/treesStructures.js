// Trees & data-structure content. Every entry includes a best/avg/worst
// complexity table (casovna in prostorska zahtevnost).
const cx = (c) => c
export const treesContent = {
  'bst': {
    tldr: { en: 'A tree where every left child &lt; parent &lt; every right child. Search, insert and delete are all <strong>O(h)</strong> where h is the height - <strong>O(log n) if balanced, O(n) if it degenerates into a list</strong>. That gap is the whole story.', de: 'Ein Baum, in dem jedes linke Kind &lt; Elter &lt; jedes rechte Kind. Suchen, Einfügen und Löschen sind alle <strong>O(h)</strong>, wobei h die Höhe ist - <strong>O(log n) wenn balanciert, O(n) wenn er zu einer Liste entartet</strong>. Diese Lücke ist der Kern.', sl: 'Drevo, kjer je vsak levi otrok &lt; starš &lt; vsak desni otrok. Iskanje, vstavljanje in brisanje so vsi <strong>O(h)</strong>, kjer je h višina, <strong>O(log n), če je uravnoteženo, O(n), če se izrodi v seznam</strong>. Ta razlika je bistvo vsega.' },
    when: { en: 'When you need a sorted, dynamic collection with fast lookup, insertion and ordered traversal. In practice use a self-balancing variant (AVL, red-black) so height stays O(log n). A plain BST is the teaching version.', de: 'Wenn du eine sortierte, dynamische Sammlung mit schnellem Nachschlagen, Einfügen und geordnetem Durchlauf brauchst. In der Praxis eine selbstbalancierende Variante (AVL, Rot-Schwarz), damit die Höhe O(log n) bleibt.', sl: 'Kadar potrebuješ urejeno, dinamično zbirko s hitrim iskanjem, vstavljanjem in urejenim obhodom. V praksi uporabi samodejno uravnoteženo različico (AVL, rdeče-črno), da višina ostane O(log n). Navadno dvojiško iskalno drevo je učna različica.' },
    how: [
      { en: 'Search: start at the root, go left if the target is smaller, right if larger, until found or you hit null.', de: 'Suche: an der Wurzel starten, bei kleinerem Ziel nach links, bei grösserem nach rechts, bis gefunden oder null.', sl: 'Iskanje: začni v korenu, pojdi levo, če je cilj manjši, desno, če je večji, dokler ga ne najdeš ali ne prideš do praznega.' },
      { en: 'Insert: search for the key; the empty slot where the search ends is where the new node goes.', de: 'Einfügen: nach dem Schlüssel suchen; die leere Stelle, an der die Suche endet, ist der Platz des neuen Knotens.', sl: 'Vstavljanje: poišči ključ; prazno mesto, kjer se iskanje konča, je tam, kamor gre novo vozlišče.' },
      { en: 'Delete: leaf - just remove it; one child - splice it out; two children - replace with the in-order successor.', de: 'Löschen: Blatt - einfach entfernen; ein Kind - heraustrennen; zwei Kinder - durch In-Order-Nachfolger ersetzen.', sl: 'Brisanje: list, preprosto ga odstrani; en otrok, izloči ga in poveži naprej; dva otroka, zamenjaj z vmesnim naslednikom.' },
    ],
    paper: [
      { en: 'Draw the root, then for each value: start at the root and write the comparison (&lt; goes left, &gt; goes right) until you reach an empty spot.', de: 'Wurzel zeichnen, dann für jeden Wert: an der Wurzel beginnen und den Vergleich notieren (&lt; nach links, &gt; nach rechts), bis ein freier Platz erreicht ist.', sl: 'Nariši koren, nato za vsako vrednost: začni v korenu in zapiši primerjavo (&lt; gre levo, &gt; gre desno), dokler ne prideš do praznega mesta.' },
      { en: '<strong>In-order traversal</strong> (left, node, right) prints a BST in sorted order - the #1 way to check your tree is correct.', de: '<strong>In-Order-Durchlauf</strong> (links, Knoten, rechts) gibt einen BST sortiert aus - der beste Weg, die Korrektheit zu prüfen.', sl: '<strong>Vmesni obhod</strong> (levo, vozlišče, desno) izpiše dvojiško iskalno drevo v urejenem vrstnem redu, prvi način za preverjanje, ali je drevo pravilno.' },
      { en: 'Pre-order = node, left, right. Post-order = left, right, node. Memorize where the <strong>node</strong> sits in each.', de: 'Pre-Order = Knoten, links, rechts. Post-Order = links, rechts, Knoten. Merke dir, wo der <strong>Knoten</strong> jeweils steht.', sl: 'Premi obhod = vozlišče, levo, desno. Obratni obhod = levo, desno, vozlišče. Zapomni si, kje v vsakem stoji <strong>vozlišče</strong>.' },
    ],
    cpp: { caption: { en: 'Standard implementation:', de: 'Standard-Implementierung:', sl: 'Standardna izvedba:' }, code: `struct Node { int key; Node *parent, *left, *right; };

Node* search(Node* root, int k) {
    Node* x = root;
    while (x != nullptr) {
        if (k == x->key) return x;
        x = (k < x->key) ? x->left : x->right;
    }
    return nullptr;   // not found
}` },
    complexity: [
      { case: { en: 'Search/Insert/Delete - balanced', de: 'Suchen/Einf./Löschen - balanciert', sl: 'Iskanje/vstavljanje/brisanje, uravnoteženo' }, time: 'O(log n)', space: 'O(n)', cls: 'best' },
      { case: { en: 'Search/Insert/Delete - average', de: 'Suchen/Einf./Löschen - Durchschnitt', sl: 'Iskanje/vstavljanje/brisanje, povprečje' }, time: 'O(log n)', space: 'O(n)', cls: 'avg' },
      { case: { en: 'Search/Insert/Delete - worst', de: 'Suchen/Einf./Löschen - schlecht.', sl: 'Iskanje/vstavljanje/brisanje, najslabše' }, time: 'O(n)', space: 'O(n)', cls: 'worst', note: { en: 'Worst case is a degenerate tree (insert sorted data into a plain BST → a linked list). Self-balancing trees guarantee O(log n).', de: 'Schlechtester Fall ist ein entarteter Baum (sortierte Daten in einen einfachen BST → eine verkettete Liste). Selbstbalancierende Bäume garantieren O(log n).', sl: 'Najslabši primer je izrojeno drevo (urejeni podatki v navadno dvojiško iskalno drevo → povezan seznam). Samodejno uravnotežena drevesa zagotavljajo O(log n).' } },
    ],
    pitfalls: [
      { en: '<strong>Inserting already-sorted data builds a linked list</strong> (height = n) - the classic worst-case question.', de: '<strong>Sortierte Daten einzufügen baut eine verkettete Liste</strong> (Höhe = n) - die klassische Worst-Case-Frage.', sl: '<strong>Vstavljanje že urejenih podatkov zgradi povezan seznam</strong> (višina = n), klasično vprašanje o najslabšem primeru.' },
      { en: 'Delete with two children: replace with in-order successor (smallest in right subtree) or predecessor - know the procedure.', de: 'Löschen mit zwei Kindern: durch In-Order-Nachfolger (kleinster im rechten Teilbaum) oder Vorgänger ersetzen.', sl: 'Brisanje z dvema otrokoma: zamenjaj z vmesnim naslednikom (najmanjši v desnem poddrevesu) ali predhodnikom, poznaj postopek.' },
    ],
  },
  'binary-heap': {
    tldr: { en: 'A complete binary tree kept in an array where every parent is ≤ (min-heap) or ≥ (max-heap) its children. Gives <strong>O(1) peek</strong> at the min/max and <strong>O(log n) insert and extract</strong>. The engine behind priority queues and heapsort.', de: 'Ein vollständiger Binärbaum in einem Array, in dem jeder Elter ≤ (Min-Heap) oder ≥ (Max-Heap) seiner Kinder ist. Bietet <strong>O(1)-Zugriff</strong> auf Min/Max und <strong>O(log n) Einfügen und Entnehmen</strong>. Die Basis von Prioritätswarteschlangen und Heapsort.', sl: 'Polno dvojiško drevo, shranjeno v tabeli, kjer je vsak starš ≤ (min-kopica) ali ≥ (max-kopica) svojih otrok. Ponuja <strong>O(1) vpogled</strong> v minimum/maksimum in <strong>O(log n) vstavljanje in izločanje</strong>. Motor za prioritetnimi vrstami in urejanjem s kopico.' },
    when: { en: 'Priority queues, scheduling, Dijkstra/Prim, finding the k largest items, and heapsort. Use when you repeatedly need the smallest (or largest) element of a changing set.', de: 'Prioritätswarteschlangen, Scheduling, Dijkstra/Prim, die k grössten Elemente und Heapsort. Gut, wenn du wiederholt das kleinste (oder grösste) Element brauchst.', sl: 'Prioritetne vrste, razporejanje, Dijkstra/Prim, iskanje k največjih elementov in urejanje s kopico. Uporabi, kadar vedno znova potrebuješ najmanjši (ali največji) element spreminjajoče se množice.' },
    how: [
      { en: 'Store as an array: node i has children 2i+1 and 2i+2, parent (i-1)/2. No pointers needed.', de: 'Als Array speichern: Knoten i hat Kinder 2i+1 und 2i+2, Elter (i-1)/2. Keine Zeiger nötig.', sl: 'Shrani kot tabelo: vozlišče i ima otroka 2i+1 in 2i+2, starša (i-1)/2. Kazalci niso potrebni.' },
      { en: 'Insert: put the new value at the end, then "sift up" while it is smaller than its parent.', de: 'Einfügen: neuen Wert ans Ende, dann „nach oben sieben", solange er kleiner als sein Elter ist.', sl: 'Vstavljanje: novo vrednost postavi na konec, nato jo „dvigaj”, dokler je manjša od starša.' },
      { en: 'Extract-min: take the root, move the last element to the root, then "sift down".', de: 'Min entnehmen: Wurzel nehmen, letztes Element zur Wurzel, dann „nach unten sieben".', sl: 'Izloči minimum: vzemi koren, zadnji element premakni v koren, nato ga „spuščaj”.' },
    ],
    paper: [
      { en: 'Write the heap as an array. To find children of index i, compute 2i+1 and 2i+2; for the parent, (i-1)/2 rounded down.', de: 'Den Heap als Array schreiben. Kinder von Index i: 2i+1 und 2i+2; Elter: (i-1)/2 abgerundet.', sl: 'Kopico zapiši kot tabelo. Otroka indeksa i najdeš z 2i+1 in 2i+2; starša z (i-1)/2, zaokroženo navzdol.' },
      { en: 'Insert: append at the end, then compare with the parent and swap upward until the parent is larger (max-heap).', de: 'Einfügen: hinten anhängen, dann mit dem Elter vergleichen und nach oben tauschen, bis der Elter grösser ist (Max-Heap).', sl: 'Vstavljanje: dodaj na konec, nato primerjaj s staršem in menjaj navzgor, dokler starš ni večji (max-kopica).' },
      { en: 'Extract-max: write down the root, replace it with the last element, then sift down (swap with the larger child) until settled.', de: 'Max entnehmen: Wurzel notieren, durch das letzte Element ersetzen, dann nach unten sieben (mit dem grösseren Kind tauschen).', sl: 'Izloči maksimum: zapiši koren, nadomesti ga z zadnjim elementom, nato ga spuščaj (menjaj z večjim otrokom), dokler se ne umiri.' },
    ],
    complexity: [
      { case: { en: 'Peek (find min/max)', de: 'Zugriff (Min/Max)', sl: 'Vpogled (najdi minimum/maksimum)' }, time: 'O(1)', space: 'O(n)', cls: 'best' },
      { case: { en: 'Insert / Extract', de: 'Einfügen / Entnehmen', sl: 'Vstavljanje / izločanje' }, time: 'O(log n)', space: 'O(n)', cls: 'avg' },
      { case: { en: 'Build heap from array', de: 'Heap aus Array bauen', sl: 'Gradnja kopice iz tabele' }, time: 'O(n)', space: 'O(1)', cls: 'best', note: { en: 'Building a heap is O(n), not O(n log n) - a classic subtlety. Search for an arbitrary value is still O(n).', de: 'Einen Heap zu bauen ist O(n), nicht O(n log n) - eine klassische Feinheit. Suche nach beliebigem Wert ist weiterhin O(n).', sl: 'Gradnja kopice je O(n), ne O(n log n), klasična podrobnost. Iskanje poljubne vrednosti je še vedno O(n).' } },
    ],
    pitfalls: [
      { en: 'A heap is <strong>not</strong> sorted and <strong>not</strong> a BST - only the parent/child order holds. Searching it is O(n).', de: 'Ein Heap ist <strong>nicht</strong> sortiert und <strong>kein</strong> BST - nur die Elter/Kind-Ordnung gilt. Suche ist O(n).', sl: 'Kopica <strong>ni</strong> urejena in <strong>ni</strong> dvojiško iskalno drevo, velja le vrstni red med staršem in otrokom. Iskanje po njej je O(n).' },
      { en: 'Index math: children 2i+1, 2i+2; parent (i-1)/2 (0-based). Off-by-one here is a classic bug.', de: 'Index-Mathematik: Kinder 2i+1, 2i+2; Elter (i-1)/2 (0-basiert). Off-by-one ist ein klassischer Fehler.', sl: 'Računanje indeksov: otroka 2i+1, 2i+2; starš (i-1)/2 (od 0). Napaka za ena je tu klasičen hrošč.' },
    ],
  },
  'trie': {
    tldr: { en: 'A tree where each edge is a character, so a word is a path from the root. Lookup and insert are <strong>O(m)</strong> in the word length m - <strong>independent of how many words are stored</strong>. Trades memory for blazing prefix queries.', de: 'Ein Baum, in dem jede Kante ein Zeichen ist, sodass ein Wort ein Pfad von der Wurzel ist. Nachschlagen und Einfügen sind <strong>O(m)</strong> in der Wortlänge m - <strong>unabhängig von der Anzahl gespeicherter Wörter</strong>. Tauscht Speicher gegen blitzschnelle Präfixabfragen.', sl: 'Drevo, kjer je vsaka povezava znak, tako da je beseda pot od korena. Iskanje in vstavljanje sta <strong>O(m)</strong> glede na dolžino besede m, <strong>neodvisno od tega, koliko besed je shranjenih</strong>. Za bliskovite poizvedbe po predponah žrtvuje pomnilnik.' },
    when: { en: 'Autocomplete, spell-checkers, IP routing tables, and any "find all words with this prefix" task. Use when you have many strings sharing prefixes.', de: 'Autovervollständigung, Rechtschreibprüfung, IP-Routing-Tabellen und jede „finde alle Wörter mit diesem Präfix"-Aufgabe.', sl: 'Samodejno dopolnjevanje, črkovalniki, usmerjevalne tabele IP in vsaka naloga vrste „najdi vse besede s to predpono”. Uporabi, kadar imaš veliko nizov s skupnimi predponami.' },
    how: [
      { en: 'Each node has up to k children, one per possible character.', de: 'Jeder Knoten hat bis zu k Kinder, eines pro möglichem Zeichen.', sl: 'Vsako vozlišče ima do k otrok, enega za vsak možni znak.' },
      { en: 'Insert: follow/create one edge per character; mark the final node as a word end.', de: 'Einfügen: pro Zeichen eine Kante folgen/erstellen; den letzten Knoten als Wortende markieren.', sl: 'Vstavljanje: za vsak znak sledi ali ustvari eno povezavo; zadnje vozlišče označi kot konec besede.' },
      { en: 'Lookup/prefix: walk the characters; if any edge is missing, it is not present.', de: 'Nachschlagen/Präfix: die Zeichen ablaufen; fehlt eine Kante, ist es nicht vorhanden.', sl: 'Iskanje/predpona: sprehodi se po znakih; če katera povezava manjka, elementa ni.' },
    ],
    complexity: [
      { case: { en: 'Insert / Search / Prefix', de: 'Einfügen / Suchen / Präfix', sl: 'Vstavljanje / iskanje / predpona' }, time: 'O(m)', space: 'O(ALPHABET∗N)', cls: 'best', note: { en: 'm = length of the key. Independent of N, the number of stored words. The cost is memory: up to k pointers per node.', de: 'm = Länge des Schlüssels. Unabhängig von N, der Anzahl Wörter. Der Preis ist Speicher: bis zu k Zeiger pro Knoten.', sl: 'm = dolžina ključa. Neodvisno od N, števila shranjenih besed. Cena je pomnilnik: do k kazalcev na vozlišče.' } },
    ],
    pitfalls: [
      { en: 'Time is O(m), the key length - <strong>not</strong> O(log n). This independence from N is the whole point.', de: 'Zeit ist O(m), die Schlüssellänge - <strong>nicht</strong> O(log n). Diese Unabhängigkeit von N ist der Kern.', sl: 'Čas je O(m), dolžina ključa, <strong>ne</strong> O(log n). Ta neodvisnost od N je celotno bistvo.' },
    ],
  },
  'linked-list': {
    tldr: { en: 'A chain of nodes where each holds a value and a pointer to the next (and, if doubly linked, the previous). <strong>O(1) insert/delete at a known position</strong>, but <strong>O(n) to find anything</strong> - the opposite trade-off to an array.', de: 'Eine Kette von Knoten, die je einen Wert und einen Zeiger auf den nächsten (und, wenn doppelt verkettet, den vorigen) halten. <strong>O(1) Einfügen/Löschen an bekannter Position</strong>, aber <strong>O(n), um etwas zu finden</strong> - der umgekehrte Kompromiss zum Array.', sl: 'Veriga vozlišč, kjer vsako hrani vrednost in kazalec na naslednje (in, če je dvojno povezan, na prejšnje). <strong>O(1) vstavljanje/brisanje na znanem mestu</strong>, a <strong>O(n) za iskanje česarkoli</strong>, nasprotni kompromis kot pri tabeli.' },
    when: { en: 'When you insert/delete a lot at the ends or at a held position and rarely need random access - queues, stacks, adjacency lists, the free list in an allocator.', de: 'Wenn du viel an den Enden oder an gehaltener Position einfügst/löschst und selten wahlfreien Zugriff brauchst - Warteschlangen, Stapel, Adjazenzlisten.', sl: 'Kadar veliko vstavljaš/brišeš na koncih ali na zadržanem mestu in redko potrebuješ naključni dostop, vrste, skladi, seznami sosednosti, seznam prostih blokov v dodeljevalniku.' },
    how: [
      { en: 'Singly linked: each node points to next; you can only walk forward.', de: 'Einfach verkettet: jeder Knoten zeigt auf next; nur vorwärts laufbar.', sl: 'Enojno povezan: vsako vozlišče kaže na naslednje; sprehajaš se lahko le naprej.' },
      { en: 'Doubly linked: each node points to next and prev; you can walk both ways and delete in O(1) given the node.', de: 'Doppelt verkettet: jeder Knoten zeigt auf next und prev; in beide Richtungen laufbar, Löschen in O(1) bei gegebenem Knoten.', sl: 'Dvojno povezan: vsako vozlišče kaže na naslednje in prejšnje; sprehajaš se lahko v obe smeri in brišeš v O(1), če imaš vozlišče.' },
      { en: 'Insert at head: point the new node at the old head, move head. No shifting, unlike an array.', de: 'Am Kopf einfügen: neuen Knoten auf alten Kopf zeigen, Kopf verschieben. Kein Verschieben wie beim Array.', sl: 'Vstavljanje na glavo: novo vozlišče usmeri na staro glavo, premakni glavo. Brez premikanja, drugače kot pri tabeli.' },
    ],
    paper: [
      { en: 'Draw each node as a box with the value and arrows to next (and prev if doubly linked). Mark head and tail.', de: 'Jeden Knoten als Kasten mit Wert und Pfeilen zu next (und prev bei doppelt) zeichnen. Kopf und Schwanz markieren.', sl: 'Vsako vozlišče nariši kot škatlo z vrednostjo in puščicami na naslednje (in prejšnje, če je dvojno povezan). Označi glavo in rep.' },
      { en: 'To delete a node: redraw the neighbor arrows to skip it. For a doubly linked list update BOTH directions.', de: 'Zum Löschen: die Nachbarpfeile neu zeichnen, sodass der Knoten übersprungen wird. Bei doppelter Liste BEIDE Richtungen.', sl: 'Za brisanje vozlišča: puščice sosedov preriši tako, da ga preskočijo. Pri dvojno povezanem seznamu posodobi OBE smeri.' },
    ],
    cpp: { caption: { en: 'Standard implementation:', de: 'Standard-Implementierung:', sl: 'Standardna izvedba:' }, code: `struct Element { int key; Element *prev, *next; };

void insertAtHead(Element*& head, Element*& tail, int value) {
    Element* n = new Element{value, nullptr, head};
    if (head) head->prev = n;
    else      tail = n;        // list was empty
    head = n;
}` },
    complexity: [
      { case: { en: 'Access / Search', de: 'Zugriff / Suche', sl: 'Dostop / iskanje' }, time: 'O(n)', space: 'O(n)', cls: 'worst' },
      { case: { en: 'Insert / Delete at head or tail', de: 'Einf./Löschen an Kopf/Schwanz', sl: 'Vstavljanje / brisanje na glavi ali repu' }, time: 'O(1)', space: 'O(n)', cls: 'best' },
      { case: { en: 'Insert / Delete at known node', de: 'Einf./Löschen an bekanntem Knoten', sl: 'Vstavljanje / brisanje na znanem vozlišču' }, time: 'O(1)', space: 'O(n)', cls: 'best', note: { en: 'Compare with an array: array access is O(1) but middle insert is O(n); a list is the reverse.', de: 'Vergleich mit Array: Array-Zugriff O(1), aber Einfügen in der Mitte O(n); Liste umgekehrt.', sl: 'Primerjaj s tabelo: dostop do tabele je O(1), a vstavljanje v sredino je O(n); pri seznamu je ravno obratno.' } },
    ],
    pitfalls: [
      { en: 'No random access: getting the i-th element is O(n). This is the key array-vs-list contrast.', de: 'Kein wahlfreier Zugriff: das i-te Element zu holen ist O(n). Der zentrale Array-vs-Liste-Kontrast.', sl: 'Brez naključnega dostopa: dostop do i-tega elementa je O(n). To je ključni kontrast med tabelo in seznamom.' },
      { en: 'Always update <strong>both</strong> prev and next when deleting from a doubly linked list, or you corrupt it.', de: 'Beim Löschen aus einer doppelt verketteten Liste <strong>beide</strong> Zeiger (prev und next) aktualisieren, sonst beschädigt.', sl: 'Pri brisanju iz dvojno povezanega seznama vedno posodobi <strong>oba</strong> kazalca, prejšnjega in naslednjega, sicer ga pokvariš.' },
    ],
  },
  'stack-queue': {
    tldr: { en: 'Two restricted lists. A <strong>stack</strong> is LIFO (last in, first out) - push/pop at one end. A <strong>queue</strong> is FIFO (first in, first out) - add at the back, remove at the front. Both are <strong>O(1)</strong> for their operations.', de: 'Zwei eingeschränkte Listen. Ein <strong>Stapel</strong> ist LIFO (zuletzt rein, zürst raus) - push/pop an einem Ende. Eine <strong>Warteschlange</strong> ist FIFO (zürst rein, zürst raus). Beide sind <strong>O(1)</strong>.', sl: 'Dva omejena seznama. <strong>Sklad</strong> je LIFO (zadnji noter, prvi ven), dodajanje/odvzemanje na enem koncu. <strong>Vrsta</strong> je FIFO (prvi noter, prvi ven), dodajanje zadaj, odvzemanje spredaj. Oba sta <strong>O(1)</strong> za svoje operacije.' },
    when: { en: 'Stack: function calls, undo, expression parsing, DFS. Queue: scheduling, buffering, BFS. A circular queue reuses a fixed array so the front/back wrap around.', de: 'Stapel: Funktionsaufrufe, Rückgängig, Ausdrucksparsing, DFS. Warteschlange: Scheduling, Pufferung, BFS. Ein Ringpuffer nutzt ein festes Array wieder.', sl: 'Sklad: klici funkcij, razveljavitev, razčlenjevanje izrazov, iskanje v globino. Vrsta: razporejanje, medpomnjenje, iskanje v širino. Krožna vrsta ponovno uporablja stalno tabelo, tako da se začetek/konec ovijeta okrog.' },
    how: [
      { en: 'Stack: push adds to the top, pop removes from the top. Only the top is ever visible.', de: 'Stapel: push legt oben ab, pop nimmt oben weg. Nur die Spitze ist sichtbar.', sl: 'Sklad: potisk doda na vrh, odvzem odstrani z vrha. Viden je vedno le vrh.' },
      { en: 'Queue: enqueue adds to the rear, dequeue removes from the front.', de: 'Warteschlange: enqueue hinten anfügen, dequeue vorne entnehmen.', sl: 'Vrsta: uvrstitev doda zadaj, izvzem odstrani spredaj.' },
      { en: 'Circular queue: keep head and tail indices into a fixed array; wrap with modulo so space is reused.', de: 'Ringpuffer: Kopf- und Schwanzindex in ein festes Array; mit Modulo umbrechen, um Platz wiederzuverwenden.', sl: 'Krožna vrsta: hrani indeksa glave in repa v stalno tabelo; ovij z modulom, da se prostor ponovno uporabi.' },
    ],
    cpp: { caption: { en: 'Standard implementation:', de: 'Standard-Implementierung:', sl: 'Standardna izvedba:' }, code: `void enqueue(int x) {
    int nextTail = (tail + 1) % MAX;   // wrap around
    if (nextTail == head) { /* full */ return; }
    buffer[tail] = x;
    tail = nextTail;
}` },
    complexity: [
      { case: { en: 'Push / Pop / Enqueue / Dequeue', de: 'Push / Pop / Enqueue / Dequeue', sl: 'Potisk / odvzem / uvrstitev / izvzem' }, time: 'O(1)', space: 'O(n)', cls: 'best' },
      { case: { en: 'Search', de: 'Suche', sl: 'Iskanje' }, time: 'O(n)', space: 'O(n)', cls: 'worst', note: { en: 'Both give O(1) for their defined operations. Searching inside them is not what they are for.', de: 'Beide bieten O(1) für ihre Operationen. Suche darin ist nicht ihr Zweck.', sl: 'Oba dasta O(1) za svoje določene operacije. Iskanje v njih ni njun namen.' } },
    ],
    pitfalls: [
      { en: 'Stack = LIFO, Queue = FIFO. Mixing the two up is the most basic mistake there is.', de: 'Stapel = LIFO, Warteschlange = FIFO. Beide zu verwechseln ist der elementarste Fehler.', sl: 'Sklad = LIFO, vrsta = FIFO. Zamenjava obeh je najosnovnejša napaka.' },
      { en: 'Circular queue: distinguishing "full" from "empty" needs care (leave one slot or keep a count).', de: 'Ringpuffer: „voll" von „leer" zu unterscheiden braucht Sorgfalt (einen Platz frei lassen oder zählen).', sl: 'Krožna vrsta: razlikovanje med „polno” in „prazno” zahteva previdnost (pusti eno mesto ali vodi števec).' },
    ],
  },
  'hash-table': {
    tldr: { en: 'Stores key-value pairs by running the key through a hash function to pick a bucket. <strong>O(1) average</strong> for insert/lookup/delete, but <strong>O(n) worst case</strong> when everything collides into one bucket. The average is why hash tables are everywhere.', de: 'Speichert Schlüssel-Wert-Paare, indem der Schlüssel durch eine Hashfunktion einen Behälter wählt. <strong>O(1) im Durchschnitt</strong> für Einfügen/Suchen/Löschen, aber <strong>O(n) im schlechtesten Fall</strong>, wenn alles in einen Behälter kollidiert.', sl: 'Hrani pare ključ-vrednost tako, da ključ požene skozi razpršilno funkcijo in izbere predalček. <strong>O(1) v povprečju</strong> za vstavljanje/iskanje/brisanje, a <strong>O(n) v najslabšem primeru</strong>, ko vse trči v en predalček. Povprečje je razlog, da so razpršilne tabele povsod.' },
    when: { en: 'The default for fast key-value lookup: dictionaries, sets, caches, database indexes, deduplication. Use unless you need sorted order (then use a balanced tree).', de: 'Der Standard für schnelles Schlussel-Wert-Nachschlagen: Wörterbücher, Mengen, Caches, DB-Indizes. Nutze es, ausser du brauchst sortierte Ordnung (dann balancierter Baum).', sl: 'Privzeta izbira za hitro iskanje ključ-vrednost: slovarji, množice, predpomnilniki, indeksi podatkovnih baz, odstranjevanje dvojnikov. Uporabi, razen če potrebuješ urejen vrstni red (tedaj uporabi uravnoteženo drevo).' },
    how: [
      { en: 'A hash function maps each key to a bucket index.', de: 'Eine Hashfunktion bildet jeden Schlüssel auf einen Behälterindex ab.', sl: 'Razpršilna funkcija vsak ključ preslika v indeks predalčka.' },
      { en: 'Collisions (two keys, same bucket) are handled by chaining (a list per bucket) or open addressing (probe for the next free slot).', de: 'Kollisionen (zwei Schlüssel, ein Behälter) löst man durch Verkettung (Liste pro Behälter) oder offene Adressierung (nächsten freien Platz suchen).', sl: 'Trke (dva ključa, isti predalček) rešujeta veriženje (seznam za vsak predalček) ali odprto naslavljanje (iščeš naslednje prosto mesto).' },
      { en: 'Keep the load factor (items / buckets) low; resize and rehash when it grows.', de: 'Den Füllgrad (Elemente / Behälter) niedrig halten; bei Wachstum vergrössern und neu hashen.', sl: 'Faktor zasedenosti (elementi / predalčki) ohranjaj nizek; ko naraste, povečaj velikost in ponovno razprši.' },
    ],
    complexity: [
      { case: { en: 'Insert / Search / Delete - average', de: 'Einf./Suchen/Löschen - Durchschnitt', sl: 'Vstavljanje / iskanje / brisanje, povprečje' }, time: 'O(1)', space: 'O(n)', cls: 'best' },
      { case: { en: 'Insert / Search / Delete - worst', de: 'Einf./Suchen/Löschen - schlecht.', sl: 'Vstavljanje / iskanje / brisanje, najslabše' }, time: 'O(n)', space: 'O(n)', cls: 'worst', note: { en: 'Worst case = all keys collide into one bucket (bad hash function). A good hash function keeps it O(1) amortized.', de: 'Schlechtester Fall = alle Schlüssel kollidieren in einem Behälter (schlechte Hashfunktion). Eine gute Hashfunktion hält es bei O(1) amortisiert.', sl: 'Najslabši primer = vsi ključi trčijo v en predalček (slaba razpršilna funkcija). Dobra razpršilna funkcija ohranja O(1) amortizirano.' } },
    ],
    pitfalls: [
      { en: 'Hash tables have <strong>no order</strong> - you cannot iterate keys sorted. Need order? Use a balanced BST.', de: 'Hashtabellen haben <strong>keine Ordnung</strong> - Schlüssel nicht sortiert durchlaufbar. Brauchst du Ordnung? Balancierter BST.', sl: 'Razpršilne tabele nimajo <strong>nobenega vrstnega reda</strong>, po ključih se ne moreš sprehajati urejeno. Potrebuješ vrstni red? Uporabi uravnoteženo dvojiško iskalno drevo.' },
      { en: 'Worst case is O(n); the O(1) is average and depends on a good hash + low load factor.', de: 'Schlechtester Fall ist O(n); das O(1) ist Durchschnitt und hängt von gutem Hash + niedrigem Füllgrad ab.', sl: 'Najslabši primer je O(n); O(1) je povprečje in je odvisno od dobre razpršitve in nizkega faktorja zasedenosti.' },
    ],
  },
}
