document.addEventListener('DOMContentLoaded', function () {
    var navBtns = document.querySelectorAll('.gui-nav-btn');
    var sections = document.querySelectorAll('.gui-section');

    navBtns.forEach(function (btn) {
        btn.addEventListener('click', function () {
            var target = btn.getAttribute('data-section');

            navBtns.forEach(function (b) { b.classList.remove('active'); });
            btn.classList.add('active');

            sections.forEach(function (sec) {
                sec.classList.toggle('active', sec.getAttribute('data-section') === target);
            });
        });
    });

    document.querySelectorAll('.gui-section').forEach(function (section) {
        var tabs = section.querySelectorAll('.gui-tab');
        var panels = section.querySelectorAll('.gui-tab-panel');

        if (!tabs.length) return;

        tabs.forEach(function (tab) {
            tab.addEventListener('click', function () {
                var target = tab.getAttribute('data-tab');

                tabs.forEach(function (t) { t.classList.remove('active'); });
                tab.classList.add('active');

                panels.forEach(function (panel) {
                    panel.classList.toggle('active', panel.getAttribute('data-tab') === target);
                });
            });
        });
    });

    document.querySelectorAll('.gui-checkbox').forEach(function (cb) {
        cb.addEventListener('click', function () {
            cb.classList.toggle('checked');
        });
    });

    document.querySelectorAll('.gui-slider').forEach(function (slider) {
        function updateSlider() {
            var suffix = slider.getAttribute('data-suffix') || '';
            var decimals = parseInt(slider.getAttribute('data-decimals') || '0', 10);
            var val = parseFloat(slider.value);
            var display = decimals > 0 ? val.toFixed(decimals) : val;
            var label = slider.closest('.gui-slider-row');
            if (label) {
                var valEl = label.querySelector('.gui-slider-val');
                if (valEl) valEl.textContent = display + suffix;
            }
            var min = parseFloat(slider.min);
            var max = parseFloat(slider.max);
            var pct = ((val - min) / (max - min)) * 100;
            slider.style.setProperty('--pct', pct + '%');
        }
        slider.addEventListener('input', updateSlider);
        updateSlider();
    });

    document.querySelectorAll('.gui-keybind').forEach(function (btn) {
        btn.addEventListener('click', function () {
            if (btn.classList.contains('listening')) return;
            btn.classList.add('listening');
            btn.textContent = '...';

            function onKey(e) {
                e.preventDefault();
                btn.textContent = e.key.length === 1 ? e.key.toUpperCase() : e.key;
                btn.classList.remove('listening');
                document.removeEventListener('keydown', onKey);
            }

            document.addEventListener('keydown', onKey);

            setTimeout(function () {
                if (btn.classList.contains('listening')) {
                    btn.textContent = 'None';
                    btn.classList.remove('listening');
                    document.removeEventListener('keydown', onKey);
                }
            }, 3000);
        });
    });

    var playerItems = document.querySelectorAll('.gui-player-item');
    var entityEmpty = document.getElementById('entity-empty');
    var entityActions = document.getElementById('entity-actions');
    var searchInput = document.querySelector('.gui-search[placeholder="Search [ID]"]');

    playerItems.forEach(function (item) {
        item.addEventListener('click', function () {
            playerItems.forEach(function (p) { p.classList.remove('selected'); });
            item.classList.add('selected');
            if (entityEmpty) entityEmpty.classList.add('hidden');
            if (entityActions) entityActions.classList.remove('hidden');
        });
    });

    if (searchInput) {
        searchInput.addEventListener('input', function () {
            var q = searchInput.value.toLowerCase();
            playerItems.forEach(function (item) {
                var text = item.textContent.toLowerCase();
                var id = item.getAttribute('data-id');
                item.style.display = (text.includes(q) || id.includes(q)) ? '' : 'none';
            });
        });
    }
});
