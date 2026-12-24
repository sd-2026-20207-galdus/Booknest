// ============================================================================
// Booknest — interazioni della homepage
// ----------------------------------------------------------------------------
// Script caricato a fine <body> (prima di </body>): quando gira, tutti gli
// elementi HTML esistono già, quindi non servono DOMContentLoaded o defer.
// Non c'è logica di business: solo piccole interazioni di UI per la demo.
// ============================================================================

// ============================================================================
// BLOCCO 1 — Fallback del logo
// ----------------------------------------------------------------------------
// In index.html la barra superiore contiene:
//   <span class="brand-logo-wrap">
//       <img class="brand-logo" src="image.png" ...>
//       <span class="brand-fallback"> ... logo testuale ... </span>
//   </span>
// Se image.png esiste e si carica, si vede l'immagine. Se manca o non si
// carica, il CSS (classe .logo-missing sul wrapper) nasconde l'<img> e mostra
// il logo testuale .brand-fallback, evitando l'icona di immagine rotta.
// ============================================================================

// Riferimenti agli elementi coinvolti nel fallback.
// Nota: sono var top-level, quindi diventano proprietà globali di window;
// funziona, anche se nello stile moderno si userebbe const.
var brandLogo = document.querySelector('.brand-logo');
var brandLogoWrap = document.querySelector('.brand-logo-wrap');

// Attiva il fallback: aggiunge la classe che il CSS riconosce e toglie il src
// così il browser non tenta più di mostrare l'immagine rotta.
function showBrandFallback() {
    brandLogoWrap.classList.add('logo-missing');
    brandLogo.removeAttribute('src');
}

if (brandLogo.complete) {
    // complete === true: il browser ha già finito di provare a caricare
    // l'immagine (successo o errore, ad esempio perché era in cache o il file
    // non c'è). naturalWidth === 0 significa che non è stata caricata alcuna
    // immagine valida → fallback. Se naturalWidth > 0, l'immagine è ok.
    if (!brandLogo.naturalWidth) showBrandFallback();
} else {
    // complete === false: il caricamento è ancora in corso. Aspettiamo
    // l'evento error; { once: true } rimuove il listener dopo la prima volta.
    brandLogo.addEventListener('error', showBrandFallback, { once: true });
}


// ============================================================================
// BLOCCO 2 — Dropdown esclusivi nella navigazione
// ----------------------------------------------------------------------------
// I menu sono <details class="nav-group"> con dentro <summary> e un pannello
// .dropdown di link. <details> è un elemento nativo: il browser apre/chiude
// il contenuto da solo al click su <summary> (e da tastiera con Enter/Spazio)
// aggiungendo/togliendo l'attributo open. Emette l'evento "toggle" a ogni
// cambio di stato (sia apertura sia chiusura).
// Di default più <details> possono restare aperti insieme: questo blocco
// aggiunge la regola "uno solo aperto alla volta".
// ============================================================================

// NodeList statica di tutti i gruppi della navigazione principale.
// querySelectorAll restituisce una NodeList: ha forEach nativo, non map.
var navGroups = document.querySelectorAll('.nav-group');

// Il listener va messo sul singolo <details> perché l'evento "toggle" non
// fa bubbling (non risale ai genitori) e comunque ogni gruppo deve reagire
// solo al proprio cambio di stato.
navGroups.forEach(function (group) {
    group.addEventListener('toggle', function () {
        if (group.open) {
            // Il gruppo si è appena APERTO: chiudi tutti gli altri.
            // Assegnare open = false sugli altri genera a sua volta eventi
            // "toggle" sui gruppi chiusi, ma lì group.open è false e
            // l'handler non fa nulla: nessun loop infinito.
            navGroups.forEach(function (other) {
                if (other !== group) other.open = false;
            });
        }
    });
});


// ============================================================================
// BLOCCO 3 — Chiusura dei menu cliccando fuori
// ----------------------------------------------------------------------------
// <details> non si chiude da solo se l'utente clicca altrove: è un widget di
// tipo disclosure, non un popup. Qui aggiungiamo quel comportamento.
// ============================================================================

// Un solo listener su document intercetta tutti i click (gli eventi click
// risalgono dai figli fino a document).
document.addEventListener('click', function (event) {
    // event.target è l'elemento più interno cliccato (es. uno <span> o <a>),
    // non necessariamente <nav>. closest(selector) risale l'albero partendo
    // da event.target (incluso) e restituisce il primo antenato che
    // corrisponde al selettore CSS, oppure null se non lo trova.
    // Quindi: event.target.closest('.accordion-nav') è truthy se il click è
    // avvenuto DENTRO la navigazione; null se è avvenuto FUORI.
    if (!event.target.closest('.accordion-nav')) {
        // Click fuori dalla navigazione: chiudi tutti i menu aperti.
        navGroups.forEach(function (group) {
            group.open = false;
        });
    }
});


// ============================================================================
// BLOCCO 4 — Scorciatoia "Ricerca avanzata" in header
// ----------------------------------------------------------------------------
// Nella barra di ricerca in header c'è il pulsante #open-advanced
// ("Ricerca avanzata ⌄"). Cliccandolo si porta l'utente al form di ricerca
// avanzata più sotto, sul primo campo "Titolo o parole chiave" (#adv-q).
// Nota: è un ponte tra i due moduli, non un secondo listener sulla ricerca
// semplice (#search), che resta un normale campo del form.
// ============================================================================

document.getElementById('open-advanced').addEventListener('click', function () {
    // Il bersaglio si cerca solo al momento del click (dentro la callback).
    var field = document.getElementById('adv-q');

    // Scroll morbido fino a centrare il campo nella finestra.
    // (Il CSS ha già scroll-behavior: smooth, qui lo rendiamo esplicito.)
    field.scrollIntoView({ behavior: 'smooth', block: 'center' });

    // Dopo circa la durata dello scroll (450 ms) mettiamo il focus nel campo,
    // così si può digitare subito. preventScroll: true evita che il browser
    // faccia un secondo salto di posizione portando a fuoco l'input.
    setTimeout(function () {
        field.focus({ preventScroll: true });
    }, 450);
});


// ============================================================================
// BLOCCO 5 — Preferiti (cuore) e contatore in header
// ----------------------------------------------------------------------------
// Ogni card libro ha un <button class="fav-btn" aria-pressed="false"> con
// testo ♡. In header, accanto a "Preferiti", c'è <span id="fav-count">0</span>.
// Questo blocco gestisce toggle visivo, stato accessibile e conteggio.
// ============================================================================

// Elemento che mostra il numero totale di preferiti.
var favCount = document.getElementById('fav-count');

// Per ogni pulsante preferito presente nella pagina...
document.querySelectorAll('.fav-btn').forEach(function (btn) {
    btn.addEventListener('click', function () {
        // Legge lo stato attuale dall'attributo aria-pressed (stringa
        // "true"/"false") e lo converte in booleano.
        var active = btn.getAttribute('aria-pressed') === 'true';

        // Inverte lo stato e lo riscrive come stringa. aria-pressed serve
        // anche agli screen reader ("premuto"/"non premuto").
        btn.setAttribute('aria-pressed', String(!active));

        // Aggiorna il simbolo: se era attivo ora mostra il cuore vuoto (♡),
        // altrimenti quello pieno (♥).
        btn.textContent = active ? '♡' : '♥';

        // Ricalcola il totale dall'inizio contando i bottoni attivi, invece
        // di incrementare/decrementare un numero: così il contatore non può
        // andare fuori sincrono.
        var total = document.querySelectorAll('.fav-btn[aria-pressed="true"]').length;
        favCount.textContent = total;
    });
});

