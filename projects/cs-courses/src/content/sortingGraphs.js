// Sorting + graph content (extracted). Part of the CONTENT aggregate.
export const sortingGraphsContent = {

  // ============================== SORTING ==============================
  'bubble-sort': {
    tldr: {
      en: 'Sorts by repeatedly swapping adjacent elements that are in the wrong order. <strong>Dead simple, but O(n²)</strong> - only ever used to teach the idea, never in real code. Stable.', de: 'Sortiert durch wiederholtes Tauschen benachbarter Elemente in falscher Reihenfolge. <strong>Kinderleicht, aber O(n²)</strong> - nur zur Veranschaulichung, nie in echtem Code. Stabil.', sl: 'Ureja s ponavljajočim zamenjavanjem sosednjih elementov, ki so v napačnem vrstnem redu. <strong>Skrajno preprosto, a O(n²)</strong>, uporablja se le za razlago zamisli, nikoli v resnični kodi. Stabilno.',
    },
    when: {
      en: 'Effectively never in practice. It is worth knowing because it is the canonical first sort and the usual starting point when comparing sorting algorithms. Its one redeeming property: it can detect an already-sorted array in O(n) with an early-exit flag.', de: 'In der Praxis praktisch nie. Man kennt es, weil es der klassische erste Sortieralgorithmus und der übliche Ausgangspunkt beim Vergleich von Sortierverfahren ist. Sein einziger Vorteil: Mit einem Früh-Abbruch-Flag erkennt es ein bereits sortiertes Array in O(n).', sl: 'V praksi praktično nikoli. Poznati ga velja, ker je kanonično prvo urejanje in običajno izhodišče pri primerjavi algoritmov urejanja. Ena odrešilna lastnost: z zastavico za predčasen izhod lahko že urejeno tabelo zazna v O(n).',
    },
    how: [
      { en: 'Walk through the array comparing each pair of adjacent elements.', de: 'Gehe durch das Array und vergleiche jedes benachbarte Paar.', sl: 'Sprehodi se po tabeli in primerjaj vsak par sosednjih elementov.' },
      { en: 'If a pair is out of order, swap it.', de: 'Steht ein Paar falsch herum, tausche es.', sl: 'Če je par v napačnem vrstnem redu, ga zamenjaj.' },
      { en: 'After one full pass the largest element has "bubbled" to the end.', de: 'Nach einem Durchlauf ist das größte Element ans Ende „aufgestiegen".', sl: 'Po enem polnem prehodu se je največji element „prebil” na konec.' },
      { en: 'Repeat for the remaining unsorted part until no swaps happen.', de: 'Wiederhole für den restlichen unsortierten Teil, bis kein Tausch mehr nötig ist.', sl: 'Ponavljaj za preostali neurejeni del, dokler se ne zgodi nobena zamenjava.' },
    ],
    complexity: [
      { case: { en: 'Best (sorted)', de: 'Bester (sortiert)', sl: 'Najboljši primer (urejeno)' }, time: 'O(n)', space: 'O(1)', cls: 'best', note: { en: 'Best case O(n) only if you add the early-exit "swapped?" flag.', de: 'Bester Fall O(n) nur mit Früh-Abbruch-Flag „getauscht?".', sl: 'Najboljši primer O(n) le, če dodaš zastavico za predčasen izhod „je bila zamenjava?”.' } },
      { case: { en: 'Average', de: 'Durchschnitt', sl: 'Povprečni primer' }, time: 'O(n²)', space: 'O(1)', cls: 'avg' },
      { case: { en: 'Worst', de: 'Schlechtester', sl: 'Najslabši primer' }, time: 'O(n²)', space: 'O(1)', cls: 'worst' },
    ],
    pitfalls: [
      { en: 'Without the early-exit flag, best case is still O(n²) - a common misconception.', de: 'Ohne Früh-Abbruch-Flag ist der beste Fall weiterhin O(n²) - ein häufiges Missverständnis.', sl: 'Brez zastavice za predčasen izhod je najboljši primer še vedno O(n²), pogosta zmota.' },
      { en: 'It is <strong>stable</strong> (equal elements keep their order). Selection sort is not.', de: 'Es ist <strong>stabil</strong> (gleiche Elemente behalten ihre Reihenfolge). Selection Sort nicht.', sl: 'Je <strong>stabilno</strong> (enaki elementi ohranijo vrstni red). Urejanje z izbiranjem ni.' },
    ],
  },

  'selection-sort': {
    tldr: {
      en: 'Repeatedly finds the smallest remaining element and swaps it into place. <strong>Always O(n²)</strong>, even on sorted input, but does the <strong>fewest swaps</strong> of any sort (n-1). Not stable.', de: 'Sucht wiederholt das kleinste verbleibende Element und tauscht es an seinen Platz. <strong>Immer O(n²)</strong>, auch bei sortierter Eingabe, aber mit den <strong>wenigsten Tauschvorgängen</strong> (n-1). Nicht stabil.', sl: 'Vedno znova poišče najmanjši preostali element in ga zamenja na mesto. <strong>Vedno O(n²)</strong>, tudi na urejenem vhodu, a naredi <strong>najmanj zamenjav</strong> med vsemi urejanji (n-1). Ni stabilno.',
    },
    when: {
      en: 'When swaps are expensive (e.g. writing to flash memory) and the data set is small, because it does at most n-1 swaps total. Otherwise it is a teaching algorithm.', de: 'Wenn Tauschvorgänge teuer sind (z. B. Schreiben in Flash-Speicher) und die Datenmenge klein ist, da es höchstens n-1 Tauschvorgänge macht. Sonst ein Lehralgorithmus.', sl: 'Kadar so zamenjave drage (npr. pisanje v bliskovni pomnilnik) in je množica podatkov majhna, ker naredi skupaj največ n-1 zamenjav. Sicer je učni algoritem.',
    },
    how: [
      { en: 'Find the smallest element in the unsorted part.', de: 'Finde das kleinste Element im unsortierten Teil.', sl: 'Poišči najmanjši element v neurejenem delu.' },
      { en: 'Swap it with the first unsorted position.', de: 'Tausche es mit der ersten unsortierten Position.', sl: 'Zamenjaj ga s prvim neurejenim položajem.' },
      { en: 'That position is now sorted; move the boundary one step right and repeat.', de: 'Diese Position ist nun sortiert; verschiebe die Grenze und wiederhole.', sl: 'Ta položaj je zdaj urejen; premakni mejo za korak v desno in ponovi.' },
    ],
    complexity: [
      { case: { en: 'Best', de: 'Bester', sl: 'Najboljši primer' }, time: 'O(n²)', space: 'O(1)', cls: 'avg', note: { en: 'Comparisons are always n(n-1)/2 regardless of input - there is no best case.', de: 'Vergleiche sind immer n(n-1)/2, unabhängig von der Eingabe - es gibt keinen besten Fall.', sl: 'Primerjav je vedno n(n-1)/2 ne glede na vhod, najboljšega primera ni.' } },
      { case: { en: 'Average', de: 'Durchschnitt', sl: 'Povprečni primer' }, time: 'O(n²)', space: 'O(1)', cls: 'avg' },
      { case: { en: 'Worst', de: 'Schlechtester', sl: 'Najslabši primer' }, time: 'O(n²)', space: 'O(1)', cls: 'worst' },
    ],
    pitfalls: [
      { en: 'Unlike bubble/insertion sort, sorted input does <strong>not</strong> make it faster.', de: 'Anders als Bubble-/Insertion Sort wird es bei sortierter Eingabe <strong>nicht</strong> schneller.', sl: 'Drugače kot urejanje z mehurčki/vstavljanjem urejen vhod <strong>ne</strong> pospeši postopka.' },
      { en: 'Not stable in its standard swap form.', de: 'In der Standard-Tauschform nicht stabil.', sl: 'V standardni obliki z zamenjavami ni stabilno.' },
    ],
  },

  'insertion-sort': {
    tldr: {
      en: 'Builds the sorted array one element at a time, inserting each new value into its correct spot among those already sorted. <strong>O(n²) worst case but O(n) on nearly-sorted data</strong> - genuinely the best choice for small or almost-sorted arrays. Stable.', de: 'Baut das sortierte Array Element für Element auf und fügt jeden neuen Wert an die richtige Stelle ein. <strong>O(n²) im schlechtesten Fall, aber O(n) bei fast sortierten Daten</strong> - die beste Wahl für kleine oder fast sortierte Arrays. Stabil.', sl: 'Urejeno tabelo gradi po en element naenkrat in vsako novo vrednost vstavi na pravo mesto med že urejene. <strong>O(n²) v najslabšem primeru, a O(n) na skoraj urejenih podatkih</strong>, resnično najboljša izbira za majhne ali skoraj urejene tabele. Stabilno.',
    },
    when: {
      en: 'Small arrays (most libraries switch to it below ~16 elements), data that arrives in a stream, or input that is already nearly sorted. It is the standard illustration of "reduce and conquer".', de: 'Kleine Arrays (viele Bibliotheken wechseln unter ~16 Elementen dazu), Daten als Datenstrom oder fast sortierte Eingaben. Das Standardbeispiel für „Reduce and Conquer".', sl: 'Majhne tabele (večina knjižnic pod približno 16 elementi preklopi nanj), podatki, ki prihajajo v toku, ali vhod, ki je že skoraj urejen. Je standardni prikaz načela „zmanjšaj in vladaj”.',
    },
    how: [
      { en: 'Treat the first element as a sorted region of size 1.', de: 'Behandle das erste Element als sortierten Bereich der Größe 1.', sl: 'Prvi element obravnavaj kot urejeno območje velikosti 1.' },
      { en: 'Take the next element (the "key").', de: 'Nimm das nächste Element (den „Schlüssel").', sl: 'Vzemi naslednji element („ključ”).' },
      { en: 'Shift every larger sorted element one step right to make a gap.', de: 'Verschiebe jedes größere sortierte Element nach rechts, um eine Lücke zu schaffen.', sl: 'Vsak večji urejeni element premakni za korak v desno, da nastane vrzel.' },
      { en: 'Drop the key into the gap. Repeat for all elements.', de: 'Setze den Schlüssel in die Lücke. Wiederhole für alle Elemente.', sl: 'Ključ spusti v vrzel. Ponovi za vse elemente.' },
    ],
    complexity: [
      { case: { en: 'Best (sorted)', de: 'Bester (sortiert)', sl: 'Najboljši primer (urejeno)' }, time: 'O(n)', space: 'O(1)', cls: 'best', note: { en: 'On nearly-sorted input it is close to linear - its key strength.', de: 'Bei fast sortierter Eingabe nahezu linear - seine zentrale Stärke.', sl: 'Na skoraj urejenem vhodu je blizu linearnega, njegova ključna moč.' } },
      { case: { en: 'Average', de: 'Durchschnitt', sl: 'Povprečni primer' }, time: 'O(n²)', space: 'O(1)', cls: 'avg' },
      { case: { en: 'Worst (reversed)', de: 'Schlechtester (umgekehrt)', sl: 'Najslabši primer (obrnjeno)' }, time: 'O(n²)', space: 'O(1)', cls: 'worst' },
    ],
    pitfalls: [
      { en: 'Stable and in-place - a frequent comparison point against selection sort.', de: 'Stabil und in-place - häufiger Vergleichspunkt mit Selection Sort.', sl: 'Stabilno in na mestu, pogosta primerjalna točka z urejanjem z izbiranjem.' },
    ],
  },

  'merge-sort': {
    tldr: {
      en: 'Splits the array in half, sorts each half recursively, then merges the two sorted halves. <strong>Guaranteed O(n log n) always, and stable</strong> - but needs O(n) extra memory, unlike quicksort. The textbook divide-and-conquer sort.', de: 'Teilt das Array, sortiert beide Hälften rekursiv und mischt sie zusammen. <strong>Garantiert immer O(n log n) und stabil</strong> - braucht aber O(n) zusätzlichen Speicher, anders als Quicksort. Der Lehrbuch-Sortieralgorithmus für Teile-und-herrsche.', sl: 'Tabelo razpolovi, vsako polovico rekurzivno uredi, nato zlije urejeni polovici. <strong>Zajamčeno vedno O(n log n) in stabilno</strong>, a potrebuje O(n) dodatnega pomnilnika, drugače kot hitro urejanje. Šolsko urejanje po načelu deli in vladaj.',
    },
    when: {
      en: 'When you need a guaranteed worst case (quicksort can degrade to O(n²)), when stability matters, or when sorting linked lists (merge sort needs no random access). Also the basis of external sorting for data too big for RAM.', de: 'Wenn ein garantierter schlechtester Fall nötig ist (Quicksort kann zu O(n²) entarten), wenn Stabilität zählt oder beim Sortieren verketteter Listen (kein wahlfreier Zugriff nötig). Auch Grundlage des externen Sortierens.', sl: 'Kadar potrebuješ zajamčen najslabši primer (hitro urejanje se lahko poslabša na O(n²)), kadar je pomembna stabilnost ali kadar urejaš povezane sezname (urejanje z zlivanjem ne potrebuje naključnega dostopa). Tudi osnova zunanjega urejanja za podatke, prevelike za RAM.',
    },
    how: [
      { en: 'If the range has 0 or 1 elements, it is already sorted - return.', de: 'Hat der Bereich 0 oder 1 Element, ist er sortiert - zurück.', sl: 'Če ima razpon 0 ali 1 element, je že urejen, vrni se.' },
      { en: 'Split the range at the middle into left and right halves.', de: 'Teile den Bereich in der Mitte in linke und rechte Hälfte.', sl: 'Razpon na sredini razdeli na levo in desno polovico.' },
      { en: 'Recursively sort each half.', de: 'Sortiere jede Hälfte rekursiv.', sl: 'Vsako polovico rekurzivno uredi.' },
      { en: 'Merge: repeatedly take the smaller front element of the two halves into the output.', de: 'Mischen: nimm wiederholt das kleinere vordere Element beider Hälften in die Ausgabe.', sl: 'Zlij: vedno znova vzemi manjši sprednji element obeh polovic v izhod.' },
    ],
    complexity: [
      { case: { en: 'Best', de: 'Bester', sl: 'Najboljši primer' }, time: 'O(n log n)', space: 'O(n)', cls: 'best' },
      { case: { en: 'Average', de: 'Durchschnitt', sl: 'Povprečni primer' }, time: 'O(n log n)', space: 'O(n)', cls: 'best' },
      { case: { en: 'Worst', de: 'Schlechtester', sl: 'Najslabši primer' }, time: 'O(n log n)', space: 'O(n)', cls: 'avg', note: { en: 'Same in all cases - the recursion depth is always log n. The cost is the O(n) auxiliary array.', de: 'In allen Fällen gleich - die Rekursionstiefe ist stets log n. Der Preis ist das O(n)-Hilfsarray.', sl: 'Enako v vseh primerih, globina rekurzije je vedno log n. Cena je pomožna tabela O(n).' } },
    ],
    pitfalls: [
      { en: 'The extra O(n) memory is the standard answer to "why not always use merge sort?"', de: 'Der zusätzliche O(n)-Speicher ist die Standardantwort auf „Warum nicht immer Merge Sort?"', sl: 'Dodatni pomnilnik O(n) je standardni odgovor na „zakaj ne bi vedno uporabili urejanja z zlivanjem?”.' },
      { en: 'Stable if you break merge ties by taking from the left half first.', de: 'Stabil, wenn man beim Mischen Gleichstände zürst aus der linken Hälfte nimmt.', sl: 'Stabilno, če izenačenja pri zlivanju razrešiš tako, da najprej vzameš iz leve polovice.' },
    ],
  },

  'quick-sort': {
    tldr: {
      en: 'Picks a pivot, partitions the array so smaller values go left and larger go right, then recurses on each side. <strong>Fastest in practice and sorts in place</strong>, but O(n²) worst case on bad pivots, and not stable. The other divide-and-conquer sort.', de: 'Wählt ein Pivot, partitioniert das Array (kleiner links, größer rechts) und rekursiert auf beiden Seiten. <strong>In der Praxis am schnellsten und in-place</strong>, aber O(n²) im schlechtesten Fall bei schlechten Pivots, und nicht stabil.', sl: 'Izbere pivot, tabelo razdeli tako, da gredo manjše vrednosti levo in večje desno, nato rekurzira na vsaki strani. <strong>V praksi najhitrejše in ureja na mestu</strong>, a O(n²) v najslabšem primeru pri slabih pivotih in ni stabilno. Drugo urejanje po načelu deli in vladaj.',
    },
    when: {
      en: 'The default general-purpose sort in most standard libraries (often as introsort, which switches to heap sort if recursion gets too deep, dodging the O(n²) trap). Use when average speed and low memory matter more than worst-case guarantees.', de: 'Der Standard-Sortieralgorithmus der meisten Bibliotheken (oft als Introsort, das bei zu tiefer Rekursion auf Heap Sort wechselt und so die O(n²)-Falle umgeht). Gut, wenn Durchschnittstempo und wenig Speicher wichtiger sind als Garantien.', sl: 'Privzeto splošno urejanje v večini standardnih knjižnic (pogosto kot introsort, ki preklopi na urejanje s kopico, če rekurzija postane pregloboka, in se tako izogne pasti O(n²)). Uporabi, kadar sta povprečna hitrost in nizka poraba pomnilnika pomembnejši od jamstev za najslabši primer.',
    },
    how: [
      { en: 'Choose a pivot (here, the last element).', de: 'Wähle ein Pivot (hier das letzte Element).', sl: 'Izberi pivot (tu zadnji element).' },
      { en: 'Partition: scan the range, moving every element ≤ pivot to the left side.', de: 'Partitioniere: durchlaufe den Bereich und schiebe jedes Element ≤ Pivot nach links.', sl: 'Razdeli: preglej razpon in vsak element ≤ pivot premakni na levo stran.' },
      { en: 'Swap the pivot into the boundary - it is now in its final sorted position.', de: 'Tausche das Pivot an die Grenze - es steht nun an seiner endgültigen Position.', sl: 'Pivot zamenjaj na mejo, zdaj je na svojem končnem urejenem mestu.' },
      { en: 'Recurse on the left and right partitions.', de: 'Rekursiere auf der linken und rechten Partition.', sl: 'Rekurziraj na levi in desni razdelitvi.' },
    ],
    cpp: {
      caption: { en: 'Standard implementation:', de: 'Standard-Implementierung:', sl: 'Standardna izvedba:' },
      code: `int partition(int* a, int lo, int hi) {
    int pivot = a[hi];
    int i = lo - 1;
    for (int j = lo; j < hi; j++) {
        if (a[j] <= pivot) {
            i++;
            std::swap(a[i], a[j]);
        }
    }
    std::swap(a[i + 1], a[hi]);
    return i + 1;
}

void quickSort(int* a, int lo, int hi) {
    if (lo < hi) {
        int p = partition(a, lo, hi);
        quickSort(a, lo, p - 1);
        quickSort(a, p + 1, hi);
    }
}`,
    },
    complexity: [
      { case: { en: 'Best', de: 'Bester', sl: 'Najboljši primer' }, time: 'O(n log n)', space: 'O(log n)', cls: 'best' },
      { case: { en: 'Average', de: 'Durchschnitt', sl: 'Povprečni primer' }, time: 'O(n log n)', space: 'O(log n)', cls: 'best' },
      { case: { en: 'Worst', de: 'Schlechtester', sl: 'Najslabši primer' }, time: 'O(n²)', space: 'O(log n)', cls: 'worst', note: { en: 'Worst case hits when the pivot is always the smallest/largest (e.g. already-sorted input with last-element pivot). Random or median-of-three pivots avoid it.', de: 'Der schlechteste Fall tritt ein, wenn das Pivot stets das kleinste/größte ist (z. B. sortierte Eingabe mit Letztes-Element-Pivot). Zufalls- oder Median-of-Three-Pivots vermeiden ihn.', sl: 'Najslabši primer nastopi, ko je pivot vedno najmanjši/največji (npr. že urejen vhod s pivotom iz zadnjega elementa). Naključni pivoti ali mediana treh se mu izognejo.' } },
    ],
    pitfalls: [
      { en: '<strong>Already-sorted input is the worst case</strong> with a naive last-element pivot - counterintuitive, and one of the most frequently misunderstood points about the algorithm.', de: '<strong>Sortierte Eingabe ist der schlechteste Fall</strong> bei naivem Letztes-Element-Pivot - unerwartet und einer der am häufigsten missverstandenen Punkte.', sl: '<strong>Že urejen vhod je najslabši primer</strong> pri naivnem pivotu iz zadnjega elementa, protiintuitivno in ena najpogosteje napačno razumljenih točk.' },
      { en: 'Not stable. In-place (only O(log n) stack for recursion).', de: 'Nicht stabil. In-place (nur O(log n) Stack für die Rekursion).', sl: 'Ni stabilno. Na mestu (le O(log n) sklada za rekurzijo).' },
    ],
  },

  'heap-sort': {
    tldr: {
      en: 'Builds a max-heap from the array, then repeatedly swaps the root (the max) to the end and re-heapifies. <strong>Guaranteed O(n log n) and in-place</strong> - merge sort\'s time bound without its memory cost - but not stable and slower in practice than quicksort.', de: 'Baut einen Max-Heap, tauscht wiederholt die Wurzel (das Maximum) ans Ende und stellt die Heap-Eigenschaft wieder her. <strong>Garantiert O(n log n) und in-place</strong> - Merge Sorts Zeitschranke ohne Speicherkosten - aber nicht stabil und praktisch langsamer als Quicksort.', sl: 'Iz tabele zgradi max-kopico, nato vedno znova zamenja koren (maksimum) na konec in znova pokopiči. <strong>Zajamčeno O(n log n) in na mestu</strong>, časovna meja urejanja z zlivanjem brez njegove porabe pomnilnika, a ni stabilno in je v praksi počasnejše od hitrega urejanja.',
    },
    when: {
      en: 'When you need an in-place sort with a guaranteed O(n log n) worst case and cannot spare merge sort\'s memory. Also the fallback inside introsort. The same heap structure powers priority queues.', de: 'Wenn ein in-place-Sortieren mit garantiertem O(n log n) nötig ist und Merge Sorts Speicher fehlt. Auch der Rückfall in Introsort. Dieselbe Heap-Struktur treibt Prioritätswarteschlangen an.', sl: 'Kadar potrebuješ urejanje na mestu z zajamčenim najslabšim primerom O(n log n) in si ne moreš privoščiti pomnilnika urejanja z zlivanjem. Tudi zasilna možnost znotraj introsorta. Ista struktura kopice poganja prioritetne vrste.',
    },
    how: [
      { en: 'Build a max-heap: heapify every internal node from the bottom up.', de: 'Baue einen Max-Heap: heapifiziere jeden inneren Knoten von unten nach oben.', sl: 'Zgradi max-kopico: vsako notranje vozlišče od spodaj navzgor pokopiči.' },
      { en: 'The maximum is now at the root (index 0).', de: 'Das Maximum steht nun an der Wurzel (Index 0).', sl: 'Maksimum je zdaj v korenu (indeks 0).' },
      { en: 'Swap the root with the last element of the heap and shrink the heap by one.', de: 'Tausche die Wurzel mit dem letzten Heap-Element und verkleinere den Heap um eins.', sl: 'Koren zamenjaj z zadnjim elementom kopice in kopico skrči za enega.' },
      { en: 'Heapify the new root to restore the heap, and repeat.', de: 'Heapifiziere die neue Wurzel und wiederhole.', sl: 'Nov koren pokopiči, da obnoviš kopico, in ponovi.' },
    ],
    complexity: [
      { case: { en: 'Best', de: 'Bester', sl: 'Najboljši primer' }, time: 'O(n log n)', space: 'O(1)', cls: 'best' },
      { case: { en: 'Average', de: 'Durchschnitt', sl: 'Povprečni primer' }, time: 'O(n log n)', space: 'O(1)', cls: 'best' },
      { case: { en: 'Worst', de: 'Schlechtester', sl: 'Najslabši primer' }, time: 'O(n log n)', space: 'O(1)', cls: 'best', note: { en: 'Building the heap is O(n), then n extractions of O(log n) each. In-place.', de: 'Heap-Aufbau ist O(n), dann n Entnahmen zu je O(log n). In-place.', sl: 'Gradnja kopice je O(n), nato n izločitev po O(log n). Na mestu.' } },
    ],
    pitfalls: [
      { en: 'Building the heap is O(n), not O(n log n) - a classic subtlety.', de: 'Der Heap-Aufbau ist O(n), nicht O(n log n) - eine klassische Feinheit.', sl: 'Gradnja kopice je O(n), ne O(n log n), klasična podrobnost.' },
      { en: 'Not stable. Parent of index i is (i-1)/2; children are 2i+1 and 2i+2.', de: 'Nicht stabil. Elter von Index i ist (i-1)/2; Kinder sind 2i+1 und 2i+2.', sl: 'Ni stabilno. Starš indeksa i je (i-1)/2; otroka sta 2i+1 in 2i+2.' },
    ],
  },

  'counting-sort': {
    tldr: {
      en: 'Sorts <strong>without any comparisons</strong> by counting how many times each value occurs, then writing values back in order. <strong>O(n + k) for k = value range</strong> - beats the O(n log n) comparison-sort limit, but only works for small integer keys. Stable.', de: 'Sortiert <strong>ohne jeden Vergleich</strong>, indem es zählt, wie oft jeder Wert vorkommt, und die Werte dann der Reihe nach zurückschreibt. <strong>O(n + k) bei Wertebereich k</strong> - schlägt die O(n log n)-Grenze, funktioniert aber nur für kleine ganzzahlige Schlüssel. Stabil.', sl: 'Ureja <strong>brez kakršnihkoli primerjav</strong> tako, da prešteje, kolikokrat se pojavi vsaka vrednost, nato vrednosti po vrsti zapiše nazaj. <strong>O(n + k) za k = razpon vrednosti</strong>, prebije mejo primerjalnega urejanja O(n log n), a deluje le za majhne celoštevilske ključe. Stabilno.',
    },
    when: {
      en: 'When keys are integers in a small known range (e.g. ages 0-120, bytes 0-255). It is also the stable subroutine inside radix sort. Useless if the range k is much larger than n.', de: 'Wenn Schlüssel ganze Zahlen in kleinem, bekanntem Bereich sind (z. B. Alter 0-120, Bytes 0-255). Auch die stabile Teilroutine in Radix Sort. Nutzlos, wenn der Bereich k viel größer als n ist.', sl: 'Kadar so ključi cela števila v majhnem znanem razponu (npr. starosti 0-120, bajti 0-255). Je tudi stabilna podrutina znotraj urejanja po mestih. Neuporabno, če je razpon k mnogo večji od n.',
    },
    how: [
      { en: 'Find the max value to size a count array of length k+1.', de: 'Finde den Maximalwert, um ein Zähl-Array der Länge k+1 anzulegen.', sl: 'Poišči največjo vrednost, da določiš velikost tabele štetja dolžine k+1.' },
      { en: 'For each input element, increment count[value].', de: 'Erhöhe für jedes Element count[Wert].', sl: 'Za vsak vhodni element povečaj count[value].' },
      { en: 'Walk the count array in order, writing each value count[value] times back to the array.', de: 'Durchlaufe das Zähl-Array und schreibe jeden Wert count[Wert]-mal zurück.', sl: 'Sprehodi se po tabeli štetja po vrsti in vsako vrednost zapiši count[value]-krat nazaj v tabelo.' },
    ],
    cpp: {
      caption: { en: 'Standard implementation:', de: 'Standard-Implementierung:', sl: 'Standardna izvedba:' },
      code: `void countingSort(int *A, int numberCount) {
    int min = findMin(A, numberCount);
    int max = findMax(A, numberCount);
    int range = max - min + 1;
    int *count = new int[range]();
    for (int i = 0; i < numberCount; i++) count[A[i] - min]++;
    int idx = 0;
    for (int v = 0; v < range; v++)
        while (count[v]-- > 0) A[idx++] = v + min;
    delete[] count;
}`,
    },
    complexity: [
      { case: { en: 'All cases', de: 'Alle Fälle', sl: 'Vsi primeri' }, time: 'O(n + k)', space: 'O(k)', cls: 'best', note: { en: 'k is the size of the value range. When k = O(n), this is linear. When k ≫ n, it is wasteful.', de: 'k ist die Größe des Wertebereichs. Bei k = O(n) ist es linear. Bei k ≫ n verschwenderisch.', sl: 'k je velikost razpona vrednosti. Ko je k = O(n), je to linearno. Ko je k ≫ n, je potratno.' } },
    ],
    pitfalls: [
      { en: 'Not a comparison sort, so the O(n log n) lower bound does not apply.', de: 'Kein Vergleichssortierer, daher gilt die O(n log n)-Untergrenze nicht.', sl: 'Ni primerjalno urejanje, zato spodnja meja O(n log n) ne velja.' },
      { en: 'Memory grows with the value range k, not the element count n.', de: 'Der Speicher wächst mit dem Wertebereich k, nicht mit der Elementzahl n.', sl: 'Pomnilnik raste z razponom vrednosti k, ne s številom elementov n.' },
    ],
  },

  // ============================== GRAPHS ==============================
  'bfs': {
    tldr: {
      en: 'Explores a graph <strong>level by level</strong> from a start node using a queue. On an unweighted graph it finds the <strong>shortest path in number of edges</strong>. Contrast DFS, which dives deep first.', de: 'Erkundet einen Graphen <strong>Ebene für Ebene</strong> vom Startknoten mit einer Warteschlange. In einem ungewichteten Graphen findet es den <strong>kürzesten Weg in Kantenzahl</strong>. Gegensatz zu DFS, das zürst in die Tiefe geht.', sl: 'Graf raziskuje <strong>nivo za nivojem</strong> iz začetnega vozlišča z vrsto. Na neuteženem grafu najde <strong>najkrajšo pot po številu povezav</strong>. Primerjaj z iskanjem v globino, ki se najprej potopi globoko.',
    },
    when: {
      en: 'Shortest path in an unweighted graph, finding all nodes within k steps, level-order traversal, or testing bipartiteness. Use a queue (FIFO).', de: 'Kürzester Weg in ungewichteten Graphen, alle Knoten innerhalb k Schritten, Ebenen-Traversierung oder Bipartitheitstest. Nutze eine Warteschlange (FIFO).', sl: 'Najkrajša pot v neuteženem grafu, iskanje vseh vozlišč v k korakih, obhod po nivojih ali preverjanje dvodelnosti. Uporabi vrsto (FIFO).',
    },
    how: [
      { en: 'Put the start node in a queue and mark it seen.', de: 'Startknoten in eine Warteschlange legen und als gesehen markieren.', sl: 'Začetno vozlišče daj v vrsto in ga označi kot videnega.' },
      { en: 'Dequeue a node, visit it.', de: 'Einen Knoten entnehmen und besuchen.', sl: 'Izvzemi vozlišče iz vrste in ga obišči.' },
      { en: 'Enqueue all its unseen neighbors (recording their predecessor).', de: 'Alle ungesehenen Nachbarn einreihen (Vorgänger merken).', sl: 'V vrsto uvrsti vse njegove nevidene sosede (zabeleži njihovega predhodnika).' },
      { en: 'Repeat until the queue is empty.', de: 'Wiederholen, bis die Warteschlange leer ist.', sl: 'Ponavljaj, dokler vrsta ni prazna.' },
    ],
    complexity: [
      { case: { en: 'All cases', de: 'Alle Fälle', sl: 'Vsi primeri' }, time: 'O(V + E)', space: 'O(V)', cls: 'best', note: { en: 'Adjacency list: every vertex and edge touched once.', de: 'Adjazenzliste: jeder Knoten und jede Kante wird einmal berührt.', sl: 'Seznam sosednosti: vsako vozlišče in povezava sta dotaknjena enkrat.' } },
    ],
    pitfalls: [
      { en: 'BFS gives shortest paths only on <strong>unweighted</strong> graphs. With weights you need Dijkstra.', de: 'BFS liefert kürzeste Wege nur in <strong>ungewichteten</strong> Graphen. Mit Gewichten brauchst du Dijkstra.', sl: 'Iskanje v širino da najkrajše poti le na <strong>neuteženih</strong> grafih. Z utežmi potrebuješ Dijkstro.' },
      { en: 'Mark nodes seen <strong>when enqueuing</strong>, not when dequeuing, or you may enqueue duplicates.', de: 'Markiere Knoten <strong>beim Einreihen</strong>, nicht beim Entnehmen, sonst reihst du Duplikate ein.', sl: 'Vozlišča označi kot videna <strong>ob uvrščanju v vrsto</strong>, ne ob izvzemanju, sicer lahko uvrstiš dvojnike.' },
    ],
  },

  'dfs': {
    tldr: {
      en: 'Explores a graph by going <strong>as deep as possible</strong> before backtracking, using a stack (or recursion). Does <strong>not</strong> find shortest paths, but is the backbone of cycle detection, topological sort, and connected components.', de: 'Erkundet einen Graphen, indem es <strong>so tief wie möglich</strong> geht, bevor es zurückgeht - mit einem Stapel (oder Rekursion). Findet <strong>keine</strong> kürzesten Wege, ist aber die Basis von Zyklenerkennung, topologischer Sortierung und Zusammenhangskomponenten.', sl: 'Graf raziskuje tako, da gre <strong>čim globlje</strong>, preden se vrne, z uporabo sklada (ali rekurzije). <strong>Ne</strong> najde najkrajših poti, a je hrbtenica zaznavanja ciklov, topološkega urejanja in povezanih komponent.',
    },
    when: {
      en: 'Cycle detection, topological sorting, finding connected components, maze generation, and any problem that needs to fully explore one branch before another. Use a stack (LIFO) or recursion.', de: 'Zyklenerkennung, topologische Sortierung, Zusammenhangskomponenten, Labyrintherzeugung und jedes Problem, das einen Zweig vollständig erkunden muss. Nutze einen Stapel (LIFO) oder Rekursion.', sl: 'Zaznavanje ciklov, topološko urejanje, iskanje povezanih komponent, generiranje labirintov in vsak problem, ki mora eno vejo v celoti raziskati pred drugo. Uporabi sklad (LIFO) ali rekurzijo.',
    },
    how: [
      { en: 'Visit the start node.', de: 'Startknoten besuchen.', sl: 'Obišči začetno vozlišče.' },
      { en: 'Recurse into its first unvisited neighbor (go deep).', de: 'In den ersten unbesuchten Nachbarn rekursieren (in die Tiefe).', sl: 'Rekurziraj v njegovega prvega neobiskanega soseda (pojdi globoko).' },
      { en: 'When stuck, backtrack to the last node with an unvisited neighbor.', de: 'Wenn es nicht weitergeht, zum letzten Knoten mit unbesuchtem Nachbarn zurück.', sl: 'Ko obtičiš, vrni se do zadnjega vozlišča z neobiskanim sosedom.' },
      { en: 'Continue until all reachable nodes are visited.', de: 'Weiter, bis alle erreichbaren Knoten besucht sind.', sl: 'Nadaljuj, dokler niso obiskana vsa dosegljiva vozlišča.' },
    ],
    complexity: [
      { case: { en: 'All cases', de: 'Alle Fälle', sl: 'Vsi primeri' }, time: 'O(V + E)', space: 'O(V)', cls: 'best', note: { en: 'Recursion depth can reach O(V) - watch the stack on large graphs.', de: 'Die Rekursionstiefe kann O(V) erreichen - Vorsicht mit dem Stack bei großen Graphen.', sl: 'Globina rekurzije lahko doseže O(V), pazi na sklad pri velikih grafih.' } },
    ],
    pitfalls: [
      { en: 'DFS does <strong>not</strong> give shortest paths, even when unweighted - a frequent confusion with BFS.', de: 'DFS liefert <strong>keine</strong> kürzesten Wege, auch ungewichtet nicht - häufige Verwechslung mit BFS.', sl: 'Iskanje v globino <strong>ne</strong> da najkrajših poti, tudi ko je neuteženo, pogosta zamenjava z iskanjem v širino.' },
      { en: 'Recursive DFS = an explicit stack. Both are valid; know the conversion.', de: 'Rekursives DFS = expliziter Stapel. Beides gültig; kenne die Umwandlung.', sl: 'Rekurzivno iskanje v globino = izrecen sklad. Oboje je veljavno; poznaj pretvorbo.' },
    ],
  },

  'dijkstra': {
    tldr: {
      en: 'Finds the <strong>shortest path from one source</strong> to all nodes in a graph with <strong>non-negative</strong> edge weights. It greedily finalizes the closest unvisited node each round. <strong>Negative weights break it</strong> - use Bellman-Ford for those.', de: 'Findet den <strong>kürzesten Weg von einer Quelle</strong> zu allen Knoten in einem Graphen mit <strong>nicht-negativen</strong> Kantengewichten. Es finalisiert gierig pro Runde den nächstgelegenen unbesuchten Knoten. <strong>Negative Gewichte zerstören es</strong> - dafür Bellman-Ford.', sl: 'Najde <strong>najkrajšo pot od enega izvora</strong> do vseh vozlišč v grafu z <strong>nenegativnimi</strong> utežmi povezav. Vsak krog požrešno dokonča najbližje nedokončano vozlišče. <strong>Negativne uteži ga pokvarijo</strong>, zanje uporabi Bellman-Ford.',
    },
    when: {
      en: 'Single-source shortest paths with non-negative weights: routing, maps, network latency. With a binary heap it runs in O((V+E) log V). If you need all pairs, use Floyd-Warshall; if weights can be negative, use Bellman-Ford.', de: 'Kürzeste Wege von einer Quelle mit nicht-negativen Gewichten: Routing, Karten, Netzwerklatenz. Mit Binärheap O((V+E) log V). Für alle Paare Floyd-Warshall; bei negativen Gewichten Bellman-Ford.', sl: 'Najkrajše poti iz enega izvora z nenegativnimi utežmi: usmerjanje, zemljevidi, omrežna zakasnitev. Z dvojiško kopico teče v O((V+E) log V). Če potrebuješ vse pare, uporabi Floyd-Warshall; če so uteži lahko negativne, uporabi Bellman-Ford.',
    },
    how: [
      { en: 'Set dist[source] = 0 and every other dist = ∞.', de: 'Setze dist[Quelle] = 0 und alle anderen dist = ∞.', sl: 'Nastavi dist[source] = 0 in vse druge dist = ∞.' },
      { en: 'Pick the unfinished node with the smallest dist and finalize it.', de: 'Wähle den unfertigen Knoten mit kleinster dist und finalisiere ihn.', sl: 'Izberi nedokončano vozlišče z najmanjšo dist in ga dokončaj.' },
      { en: 'Relax each of its edges: if dist[u] + w(u,v) &lt; dist[v], update dist[v] and pred[v].', de: 'Relaxiere jede seiner Kanten: wenn dist[u] + w(u,v) &lt; dist[v], aktualisiere dist[v] und pred[v].', sl: 'Sprosti vsako njegovo povezavo: če je dist[u] + w(u,v) &lt; dist[v], posodobi dist[v] in pred[v].' },
      { en: 'Repeat until every node is finalized.', de: 'Wiederhole, bis jeder Knoten finalisiert ist.', sl: 'Ponavljaj, dokler niso vsa vozlišča dokončana.' },
    ],
    cpp: {
      caption: { en: 'The relaxation step is the core (dist = distance, pred = predecessor, INF = infinity):', de: 'Der Relaxationsschritt ist der Kern (dist = Distanz, pred = Vorgänger, INF = unendlich):', sl: 'Korak sproščanja je jedro (dist = razdalja, pred = predhodnik, INF = neskončno):' },
      code: `// relax edge u -> v with weight C[u][v]
if (dist[u] != INF && dist[u] + C[u][v] < dist[v]) {
    dist[v] = dist[u] + C[u][v];
    pred[v] = u;
}

// Dijkstra: each round, finalize the closest unfinished node, then relax it.
for (int iter = 0; iter < n; iter++) {
    int u = -1, best = INF;
    for (int i = 0; i < n; i++)
        if (!done[i] && dist[i] < best) { best = dist[i]; u = i; }
    if (u == -1) break;
    done[u] = true;
    for (int v = 0; v < n; v++)
        if (C[u][v] && !done[v] && dist[u] + C[u][v] < dist[v]) {
            dist[v] = dist[u] + C[u][v];
            pred[v] = u;
        }
}`,
    },
    complexity: [
      { case: { en: 'Array (this demo)', de: 'Array (diese Demo)', sl: 'Tabela (ta predstavitev)' }, time: 'O(V²)', space: 'O(V)', cls: 'avg' },
      { case: { en: 'Binary heap', de: 'Binärheap', sl: 'Dvojiška kopica' }, time: 'O((V+E) log V)', space: 'O(V)', cls: 'best' },
      { case: { en: 'Fibonacci heap', de: 'Fibonacci-Heap', sl: 'Fibonaccijeva kopica' }, time: 'O(E + V log V)', space: 'O(V)', cls: 'best', note: { en: 'The V² array version is fine for dense graphs; the heap version wins on sparse ones.', de: 'Die V²-Array-Version ist für dichte Graphen gut; die Heap-Version gewinnt bei dünnen.', sl: 'Različica s tabelo V² je primerna za goste grafe; različica s kopico zmaga na redkih.' } },
    ],
    pitfalls: [
      { en: '<strong>Negative edge weights break Dijkstra</strong> - once a node is finalized it is never reconsidered. This is the single most important caveat about the algorithm. Use Bellman-Ford for negative edges.', de: '<strong>Negative Kantengewichte zerstören Dijkstra</strong> - ein finalisierter Knoten wird nie neu betrachtet. Das ist der wichtigste Vorbehalt überhaupt. Bei negativen Kanten Bellman-Ford.', sl: '<strong>Negativne uteži povezav pokvarijo Dijkstro</strong>, ko je vozlišče dokončano, ni nikoli več upoštevano. To je najpomembnejši pridržek pri tem algoritmu. Za negativne povezave uporabi Bellman-Ford.' },
      { en: '<strong>Bellman-Ford</strong> uses the same relaxation but applies it to all edges n times, in any order. That different order is what lets it tolerate negative weights and detect negative cycles, at O(V∗E). Dijkstra is faster but cannot handle negatives.', de: '<strong>Bellman-Ford</strong> nutzt dieselbe Relaxation, wendet sie aber n-mal auf alle Kanten an, in beliebiger Reihenfolge. Diese andere Reihenfolge erlaubt negative Gewichte und erkennt negative Zyklen, in O(V∗E). Dijkstra ist schneller, verträgt aber keine negativen Werte.', sl: '<strong>Bellman-Ford</strong> uporablja isto sproščanje, a ga uporabi na vseh povezavah n-krat, v poljubnem vrstnem redu. Prav ta drugačen vrstni red mu omogoča, da prenese negativne uteži in zazna negativne cikle, pri O(V∗E). Dijkstra je hitrejši, a ne zmore negativnih.' },
    ],
  },

  'floyd-warshall': {
    tldr: {
      en: 'Finds the shortest path between <strong>every pair of nodes</strong> at once, by allowing one more intermediate node each round. Two matrices evolve together: <strong>D</strong> (distances) and <strong>P</strong> (predecessors). O(V³). It is the classic "fill the table by hand" algorithm.', de: 'Findet den kürzesten Weg zwischen <strong>jedem Knotenpaar</strong> auf einmal, indem pro Runde ein weiterer Zwischenknoten erlaubt wird. Zwei Matrizen entwickeln sich gemeinsam: <strong>D</strong> (Distanzen) und <strong>P</strong> (Vorgänger). O(V³). Der „Tabelle von Hand ausfüllen"-Klassiker.', sl: 'Naenkrat najde najkrajšo pot med <strong>vsakim parom vozlišč</strong> tako, da vsak krog dovoli eno vmesno vozlišče več. Skupaj se razvijata dve matriki: <strong>D</strong> (razdalje) in <strong>P</strong> (predhodniki). O(V³). To je klasika „zapolni tabelo na roko”.',
    },
    when: {
      en: 'All-pairs shortest paths on a small, dense graph; also works with negative edges (but not negative cycles). If you only need one source, Dijkstra is faster. Distinct from Warshall\'s algorithm, which computes reachability (transitive closure), not distances.', de: 'Kürzeste Wege aller Paare auf kleinem, dichtem Graphen; funktioniert auch mit negativen Kanten (aber keine negativen Zyklen). Brauchst du nur eine Quelle, ist Dijkstra schneller. Zu unterscheiden von Warshalls Algorithmus, der Erreichbarkeit (transitive Hülle) berechnet, keine Distanzen.', sl: 'Najkrajše poti med vsemi pari na majhnem, gostem grafu; deluje tudi z negativnimi povezavami (a ne z negativnimi cikli). Če potrebuješ le en izvor, je Dijkstra hitrejši. Loči se od Warshallovega algoritma, ki računa dosegljivost (tranzitivno zaprtje), ne razdalj.',
    },
    how: [
      { en: 'Initialize D = weight matrix (∞ where no edge, 0 on the diagonal).', de: 'Initialisiere D = Gewichtsmatrix (∞ ohne Kante, 0 auf der Diagonale).', sl: 'Inicializiraj D = matrika uteži (∞, kjer ni povezave, 0 na diagonali).' },
      { en: 'For each intermediate node k from 0 to n-1:', de: 'Für jeden Zwischenknoten k von 0 bis n-1:', sl: 'Za vsako vmesno vozlišče k od 0 do n-1:' },
      { en: 'For every pair (i, j): if going i → k → j is shorter than D[i][j], update D[i][j] and set P[i][j] = P[k][j].', de: 'Für jedes Paar (i, j): wenn i → k → j kürzer ist als D[i][j], aktualisiere D[i][j] und setze P[i][j] = P[k][j].', sl: 'Za vsak par (i, j): če je pot i → k → j krajša od D[i][j], posodobi D[i][j] in nastavi P[i][j] = P[k][j].' },
      { en: 'After the last k, D holds all shortest distances.', de: 'Nach dem letzten k enthält D alle kürzesten Distanzen.', sl: 'Po zadnjem k D vsebuje vse najkrajše razdalje.' },
    ],
    pseudocode: `for k in 0..n-1:
  for i in 0..n-1:
    for j in 0..n-1:
      if D[i][k] + D[k][j] < D[i][j]:
        D[i][j] = D[i][k] + D[k][j]
        P[i][j] = P[k][j]          # predecessor matrix`,
    paper: [
      { en: 'Reading the shortest path out of the <strong>P (predecessor) matrix</strong> is the step people get wrong. P[i][j] = the node that comes <em>just before</em> j on the shortest path from i to j.', de: 'Den kürzesten Weg aus der <strong>P-(Vorgänger-)Matrix</strong> abzulesen ist der Schritt, bei dem Fehler passieren. P[i][j] = der Knoten <em>unmittelbar vor</em> j auf dem kürzesten Weg von i nach j.', sl: 'Branje najkrajše poti iz <strong>matrike P (predhodnikov)</strong> je korak, pri katerem se največ zaplete. P[i][j] = vozlišče, ki je <em>tik pred</em> j na najkrajši poti od i do j.' },
      { en: 'To reconstruct the path from i to j: start at j and walk <em>backwards</em>. Write j down. Look up p = P[i][j]; write p before it. Now look up P[i][p]; write that before. Repeat until you reach i.', de: 'Pfad von i nach j rekonstruieren: bei j beginnen und <em>rückwärts</em> laufen. j notieren. p = P[i][j] nachschlagen, davor schreiben. Dann P[i][p] nachschlagen, davor schreiben. Wiederholen, bis i erreicht ist.', sl: 'Za obnovo poti od i do j: začni pri j in se sprehodi <em>nazaj</em>. Zapiši j. Poišči p = P[i][j] in ga zapiši predenj. Zdaj poišči P[i][p] in to zapiši pred. Ponavljaj, dokler ne prideš do i.' },
      { en: 'Example: path from A to D. j=D, P[A][D]=C → "C D". Now P[A][C]=B → "B C D". Now P[A][B]=A → done: <strong>A B C D</strong>. The row stays i=A the whole time; only the column changes to the node you just prepended.', de: 'Beispiel: Pfad A nach D. j=D, P[A][D]=C → "C D". Dann P[A][C]=B → "B C D". Dann P[A][B]=A → fertig: <strong>A B C D</strong>. Die Zeile bleibt durchweg i=A; nur die Spalte wechselt zum gerade vorangestellten Knoten.', sl: 'Primer: pot od A do D. j=D, P[A][D]=C → „C D”. Zdaj P[A][C]=B → „B C D”. Zdaj P[A][B]=A → konec: <strong>A B C D</strong>. Vrstica ostaja i=A ves čas; spreminja se le stolpec na vozlišče, ki si ga pravkar dodal spredaj.' },
      { en: 'If P[i][j] is empty/NIL and i≠j, there is no path. If you only get the D matrix (no P), the distance is read directly as D[i][j] but you cannot reconstruct the actual route.', de: 'Ist P[i][j] leer/NIL und i≠j, gibt es keinen Pfad. Hast du nur die D-Matrix (kein P), liest du die Distanz direkt als D[i][j], kannst aber die Route nicht rekonstruieren.', sl: 'Če je P[i][j] prazen/NIL in i≠j, poti ni. Če dobiš le matriko D (brez P), razdaljo prebereš neposredno kot D[i][j], a dejanske poti ne moreš obnoviti.' },
    ],
    complexity: [
      { case: { en: 'All cases', de: 'Alle Fälle', sl: 'Vsi primeri' }, time: 'O(V³)', space: 'O(V²)', cls: 'avg', note: { en: 'Three nested loops over all nodes. Simple to code and to trace by hand.', de: 'Drei verschachtelte Schleifen über alle Knoten. Einfach zu programmieren und von Hand nachzuvollziehen.', sl: 'Tri gnezdene zanke čez vsa vozlišča. Preprosto za kodiranje in ročno sledenje.' } },
    ],
    pitfalls: [
      { en: 'The loop order is <strong>k, then i, then j</strong> - k must be the outer loop. Swapping them is the most common mistake.', de: 'Die Schleifenreihenfolge ist <strong>k, dann i, dann j</strong> - k muss die äußere Schleife sein. Vertauschen ist der häufigste Fehler.', sl: 'Vrstni red zank je <strong>k, nato i, nato j</strong>, k mora biti zunanja zanka. Njihova zamenjava je najpogostejša napaka.' },
      { en: 'Handles negative edges but <strong>not negative cycles</strong> (a negative value on the diagonal signals one).', de: 'Verträgt negative Kanten, aber <strong>keine negativen Zyklen</strong> (ein negativer Wert auf der Diagonale zeigt einen an).', sl: 'Obvlada negativne povezave, a <strong>ne negativnih ciklov</strong> (negativna vrednost na diagonali ga naznanja).' },
      { en: 'Do not confuse it with <strong>Warshall</strong>\'s transitive closure (booleans, reachability) - same triple loop, different update.', de: 'Nicht mit <strong>Warshalls</strong> transitiver Hülle verwechseln (Boolesche Werte, Erreichbarkeit) - gleiche Dreifachschleife, andere Aktualisierung.', sl: 'Ne zamenjuj ga z <strong>Warshallovim</strong> tranzitivnim zaprtjem (logične vrednosti, dosegljivost), ista trojna zanka, drugačna posodobitev.' },
    ],
  },

  'prim': {
    tldr: {
      en: 'Builds a <strong>minimum spanning tree</strong> by growing one tree from a start node, always adding the cheapest edge that reaches a new node. Greedy. Best for <strong>dense</strong> graphs. Contrast Kruskal, which sorts all edges instead.', de: 'Baut einen <strong>minimalen Spannbaum</strong>, indem ein Baum von einem Startknoten wächst und stets die billigste Kante zu einem neuen Knoten hinzugefügt wird. Gierig. Am besten für <strong>dichte</strong> Graphen. Gegensatz zu Kruskal, das stattdessen alle Kanten sortiert.', sl: 'Zgradi <strong>minimalno vpeto drevo</strong> tako, da eno drevo raste iz začetnega vozlišča in vedno doda najcenejšo povezavo, ki doseže novo vozlišče. Požrešno. Najboljše za <strong>goste</strong> grafe. Primerjaj s Kruskalom, ki namesto tega uredi vse povezave.',
    },
    when: {
      en: 'Minimum spanning tree on a dense graph. With a heap it is O(E log V). If the graph is sparse or edges are already sorted, Kruskal is often simpler.', de: 'Minimaler Spannbaum auf dichtem Graphen. Mit Heap O(E log V). Bei dünnem Graphen oder vorsortierten Kanten ist Kruskal oft einfacher.', sl: 'Minimalno vpeto drevo na gostem grafu. S kopico je O(E log V). Če je graf redek ali so povezave že urejene, je Kruskal pogosto preprostejši.',
    },
    how: [
      { en: 'Start the tree with any single node.', de: 'Beginne den Baum mit einem beliebigen Knoten.', sl: 'Drevo začni s katerimkoli posameznim vozliščem.' },
      { en: 'Look at all edges leaving the tree to a node outside it.', de: 'Betrachte alle Kanten, die den Baum zu einem äußeren Knoten verlassen.', sl: 'Poglej vse povezave, ki vodijo iz drevesa do vozlišča zunaj njega.' },
      { en: 'Add the cheapest such edge (and the node it reaches).', de: 'Füge die billigste solche Kante hinzu (und den erreichten Knoten).', sl: 'Dodaj najcenejšo tako povezavo (in vozlišče, ki ga doseže).' },
      { en: 'Repeat until every node is in the tree.', de: 'Wiederhole, bis jeder Knoten im Baum ist.', sl: 'Ponavljaj, dokler ni vsako vozlišče v drevesu.' },
    ],
    complexity: [
      { case: { en: 'Binary heap', de: 'Binärheap', sl: 'Dvojiška kopica' }, time: 'O(E log V)', space: 'O(V)', cls: 'best' },
      { case: { en: 'Adjacency matrix', de: 'Adjazenzmatrix', sl: 'Matrika sosednosti' }, time: 'O(V²)', space: 'O(V)', cls: 'avg', note: { en: 'Both Prim and Kruskal always produce a valid MST; on equal weights the tree may differ but total weight is identical.', de: 'Prim und Kruskal liefern stets einen gültigen MST; bei gleichen Gewichten kann der Baum abweichen, das Gesamtgewicht ist identisch.', sl: 'Tako Prim kot Kruskal vedno tvorita veljavno minimalno vpeto drevo; pri enakih utežeh se lahko drevo razlikuje, a skupna teža je enaka.' } },
    ],
    pitfalls: [
      { en: 'Prim grows <strong>one connected tree</strong>; Kruskal may have several fragments that merge. Know the difference.', de: 'Prim lässt <strong>einen zusammenhängenden Baum</strong> wachsen; Kruskal kann mehrere Fragmente haben, die verschmelzen. Kenne den Unterschied.', sl: 'Prim goji <strong>eno povezano drevo</strong>; Kruskal ima lahko več drobcev, ki se zlijejo. Poznaj razliko.' },
    ],
  },

  'kruskal': {
    tldr: {
      en: 'Builds a <strong>minimum spanning tree</strong> by sorting all edges by weight and adding each one unless it would form a cycle (checked with union-find). Greedy. Best for <strong>sparse</strong> graphs. Contrast Prim, which grows a single tree.', de: 'Baut einen <strong>minimalen Spannbaum</strong>, indem alle Kanten nach Gewicht sortiert und einzeln hinzugefügt werden, sofern kein Zyklus entsteht (geprüft mit Union-Find). Gierig. Am besten für <strong>dünne</strong> Graphen. Gegensatz zu Prim, das einen einzelnen Baum wachsen lässt.', sl: 'Zgradi <strong>minimalno vpeto drevo</strong> tako, da vse povezave uredi po teži in vsako doda, razen če bi tvorila cikel (preverjeno z unijo-poišči). Požrešno. Najboljše za <strong>redke</strong> grafe. Primerjaj s Primom, ki goji eno drevo.',
    },
    when: {
      en: 'Minimum spanning tree on a sparse graph, or when edges are already sorted. The union-find structure makes cycle checks nearly O(1).', de: 'Minimaler Spannbaum auf dünnem Graphen oder bei vorsortierten Kanten. Die Union-Find-Struktur macht Zyklusprüfungen nahezu O(1).', sl: 'Minimalno vpeto drevo na redkem grafu ali kadar so povezave že urejene. Struktura unija-poišči naredi preverjanja ciklov skoraj O(1).',
    },
    how: [
      { en: 'Sort every edge by weight, ascending.', de: 'Sortiere jede Kante aufsteigend nach Gewicht.', sl: 'Vsako povezavo uredi po teži naraščajoče.' },
      { en: 'Take the next cheapest edge.', de: 'Nimm die nächstbilligste Kante.', sl: 'Vzemi naslednjo najcenejšo povezavo.' },
      { en: 'If its two endpoints are in different components, add it (union them).', de: 'Wenn die Endpunkte in verschiedenen Komponenten sind, füge sie hinzu (vereinige sie).', sl: 'Če sta njeni krajišči v različnih komponentah, jo dodaj (ju združi).' },
      { en: 'If they are already connected, skip it (it would make a cycle). Stop at V-1 edges.', de: 'Sind sie schon verbunden, überspringe sie (Zyklus). Stoppe bei V-1 Kanten.', sl: 'Če sta že povezani, jo preskoči (tvorila bi cikel). Ustavi se pri V-1 povezavah.' },
    ],
    cpp: {
      caption: { en: 'Standard implementation:', de: 'Standard-Implementierung:', sl: 'Standardna izvedba:' },
      code: `struct Edge { int u, v, cost; };

int find(int* parent, int x) {
    while (parent[x] != x) x = parent[x];
    return x;
}

// edges sorted ascending by cost (sorted ascending by cost)
for (int i = 0; i < edgeCount; i++) {
    int ru = find(parent, edges[i].u);
    int rv = find(parent, edges[i].v);
    if (ru != rv) {              // no cycle -> add to MST
        parent[ru] = rv;
        mst.push_back(edges[i]);
    }
}`,
    },
    complexity: [
      { case: { en: 'All cases', de: 'Alle Fälle', sl: 'Vsi primeri' }, time: 'O(E log E)', space: 'O(V)', cls: 'best', note: { en: 'Dominated by sorting the edges. Union-find adds only near-constant overhead.', de: 'Dominiert vom Sortieren der Kanten. Union-Find verursacht nur nahezu konstanten Mehraufwand.', sl: 'Prevladuje urejanje povezav. Unija-poišči doda le skoraj konstanten strošek.' } },
    ],
    pitfalls: [
      { en: 'You <strong>must</strong> use union-find (or equivalent) to detect cycles - a plain "is v visited" check is wrong here.', de: 'Du <strong>musst</strong> Union-Find (oder Äquivalent) zur Zyklenerkennung nutzen - eine einfache „ist v besucht"-Prüfung ist hier falsch.', sl: '<strong>Nujno</strong> moraš uporabiti unijo-poišči (ali enakovredno) za zaznavanje ciklov, navadno preverjanje „ali je v obiskan” je tu napačno.' },
      { en: 'Add path compression to find() to keep it near O(1).', de: 'Füge Pfadkompression zu find() hinzu, um es nahe O(1) zu halten.', sl: 'V find() dodaj stiskanje poti, da ostane blizu O(1).' },
    ],
  },

  'radix-sort': {
    tldr: {
      en: 'Sorts integers <strong>digit by digit</strong>, from least-significant to most, using a stable counting sort on each digit. <strong>O(d∗(n+b))</strong> for d digits and base b - linear when the numbers are bounded. The trick: it only works because the per-digit sort is stable.', de: 'Sortiert ganze Zahlen <strong>Ziffer für Ziffer</strong>, von der niederwertigsten zur höchsten, mit einem stabilen Counting Sort je Ziffer. <strong>O(d∗(n+b))</strong> bei d Ziffern und Basis b - linear bei beschränkten Zahlen. Der Clou: es funktioniert nur, weil die Ziffernsortierung stabil ist.', sl: 'Ureja cela števila <strong>števka za števko</strong>, od najmanj do najbolj pomembne, z uporabo stabilnega urejanja s štetjem za vsako števko. <strong>O(d∗(n+b))</strong> za d števk in osnovo b, linearno, ko so števila omejena. Trik: deluje le zato, ker je urejanje po posamezni števki stabilno.',
    },
    when: {
      en: 'Large sets of fixed-width integers or strings (e.g. 32-bit numbers, IDs). Beats comparison sorts when the key length d is small relative to log n.', de: 'Große Mengen ganzzahliger Schlüssel fester Breite oder Zeichenketten (z. B. 32-Bit-Zahlen, IDs). Schlägt Vergleichssortierer, wenn die Schlüssellänge d klein gegenüber log n ist. Deine ARA-Version sortiert bitweise (Basis 2).', sl: 'Velike množice celih števil ali nizov stalne širine (npr. 32-bitna števila, identifikatorji). Prekaša primerjalna urejanja, ko je dolžina ključa d majhna glede na log n.',
    },
    how: [
      { en: 'Start with the least-significant digit (the ones).', de: 'Beginne mit der niederwertigsten Ziffer (den Einern).', sl: 'Začni z najmanj pomembno števko (enice).' },
      { en: 'Stably sort all numbers by just that digit (counting sort).', de: 'Sortiere alle Zahlen stabil nach nur dieser Ziffer (Counting Sort).', sl: 'Vsa števila stabilno uredi le po tej števki (urejanje s štetjem).' },
      { en: 'Move to the next digit and stably sort again.', de: 'Gehe zur nächsten Ziffer und sortiere erneut stabil.', sl: 'Premakni se na naslednjo števko in znova stabilno uredi.' },
      { en: 'After the most-significant digit, the array is fully sorted.', de: 'Nach der höchstwertigen Ziffer ist das Array vollständig sortiert.', sl: 'Po najbolj pomembni števki je tabela popolnoma urejena.' },
    ],
    cpp: {
      caption: { en: 'Standard implementation:', de: 'Standard-Implementierung:', sl: 'Standardna izvedba:' },
      code: `void radixSort(unsigned char *A, int numberCount) {
    unsigned char *B = new unsigned char[numberCount];
    for (int k = 0; k < 8; k++) {           // one pass per bit
        int C[2] = {0, 0};
        for (int i = 0; i < numberCount; i++) C[(A[i] >> k) & 1]++;
        C[1] += C[0];                        // prefix sum
        for (int i = numberCount - 1; i >= 0; i--)
            B[--C[(A[i] >> k) & 1]] = A[i];  // stable placement
        std::swap(A, B);
    }
    delete[] B;
}`,
    },
    complexity: [
      { case: { en: 'All cases', de: 'Alle Fälle', sl: 'Vsi primeri' }, time: 'O(d∗(n+b))', space: 'O(n+b)', cls: 'best', note: { en: 'd = number of digits, b = base. With fixed-width keys d and b are constants, giving O(n).', de: 'd = Ziffernzahl, b = Basis. Bei fester Breite sind d und b konstant, also O(n).', sl: 'd = število števk, b = osnova. Pri ključih stalne širine sta d in b konstanti, kar da O(n).' } },
    ],
    pitfalls: [
      { en: 'The per-digit sort <strong>must be stable</strong> or the whole thing breaks - the single most important requirement.', de: 'Die Ziffernsortierung <strong>muss stabil sein</strong>, sonst bricht alles zusammen - die wichtigste Voraussetzung überhaupt.', sl: 'Urejanje po posamezni števki <strong>mora biti stabilno</strong>, sicer se vse podre, to je najpomembnejša zahteva.' },
      { en: 'LSD (least-significant-digit) goes right-to-left; MSD goes left-to-right. Know which you are using.', de: 'LSD (niederwertigste Ziffer zürst) läuft rechts-nach-links; MSD links-nach-rechts. Wisse, welche du nutzt.', sl: 'LSD (od najmanj pomembne števke) gre z desne proti levi; MSD gre z leve proti desni. Vedi, katero uporabljaš.' },
    ],
  },

}
