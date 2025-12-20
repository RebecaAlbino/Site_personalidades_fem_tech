document.querySelectorAll('.profile-card').forEach(card => {
const tabs = card.querySelectorAll('.tabs button');
const panels = card.querySelectorAll('.tabpanel');

function activateTab(tab) {

    tabs.forEach(t => t.setAttribute('aria-selected', 'false'));
    panels.forEach(p => p.classList.remove('active'));
    
    tab.setAttribute('aria-selected', 'true');
    
    card.querySelector('#' + tab.getAttribute('aria-controls')).classList.add('active');
}

tabs.forEach(t => t.addEventListener('click', () => activateTab(t)));
});