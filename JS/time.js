(function updateClock() {
    const el = document.getElementById('datetime-display');
    if (!el) return;

    function tick() {
        el.textContent = new Date().toLocaleString();
    }

    tick();
    setInterval(tick, 1000);
})();
