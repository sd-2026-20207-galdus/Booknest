// Logo: nella cartella del progetto si ricollega a image.png; in anteprima,
// se il file non è disponibile, mostra il fallback testuale senza immagine rotta.
var brandLogo = document.querySelector('.brand-logo');
var brandLogoWrap = document.querySelector('.brand-logo-wrap');

function showBrandFallback() {
    brandLogoWrap.classList.add('logo-missing');
    brandLogo.removeAttribute('src');
}

if (brandLogo.complete) {
    if (!brandLogo.naturalWidth) showBrandFallback();
} else {
    brandLogo.addEventListener('error', showBrandFallback, { once: true });
}

// Dropdown esclusivi: aprendo un gruppo si chiudono gli altri.
var navGroups = document.querySelectorAll('.nav-group');

navGroups.forEach(function (group) {
    group.addEventListener('toggle', function () {
        if (group.open) {
            navGroups.forEach(function (other) {
                if (other !== group) other.open = false;
            });
        }
    });
});

document.addEventListener('click', function (event) {
    if (!event.target.closest('.accordion-nav')) {
        navGroups.forEach(function (group) {
            group.open = false;
        });
    }
});

// "Ricerca avanzata" in header: porta al modulo e mette il focus sul titolo.
document.getElementById('open-advanced').addEventListener('click', function () {
    var field = document.getElementById('adv-q');
    field.scrollIntoView({ behavior: 'smooth', block: 'center' });
    setTimeout(function () {
        field.focus({ preventScroll: true });
    }, 450);
});

// Preferiti: toggle con feedback e contatore in header.
var favCount = document.getElementById('fav-count');

document.querySelectorAll('.fav-btn').forEach(function (btn) {
    btn.addEventListener('click', function () {
        var active = btn.getAttribute('aria-pressed') === 'true';
        btn.setAttribute('aria-pressed', String(!active));
        btn.textContent = active ? '♡' : '♥';
        var total = document.querySelectorAll('.fav-btn[aria-pressed="true"]').length;
        favCount.textContent = total;
    });
});