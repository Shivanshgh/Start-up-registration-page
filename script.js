document.addEventListener('DOMContentLoaded', () => {
    const searchInput = document.getElementById('searchInput');
    const filterPills = document.querySelectorAll('.filter-pill');
    const cards = document.querySelectorAll('.card');
    const activeCount = document.getElementById('activeCount');
    const noResults = document.getElementById('noResults');

    let currentQuery = '';
    let currentFilter = 'all';

    function updateDirectory() {
        let visibleCount = 0;

        cards.forEach(card => {
            const name = card.getAttribute('data-name').toLowerCase();
            const desc = card.getAttribute('data-desc').toLowerCase();
            const category = card.getAttribute('data-category');

            const matchesSearch = name.includes(currentQuery) || desc.includes(currentQuery);
            const matchesCategory = currentFilter === 'all' || category.toLowerCase() === currentFilter.toLowerCase();

            if (matchesSearch && matchesCategory) {
                card.style.display = 'flex';
                visibleCount++;
            } else {
                card.style.display = 'none';
            }
        });

        activeCount.textContent = visibleCount;
        noResults.style.display = visibleCount === 0 ? 'block' : 'none';
    }

    // Handle typing in the search box
    searchInput.addEventListener('input', (e) => {
        currentQuery = e.target.value.toLowerCase().trim();
        updateDirectory();
    });

    // Handle clicking tag filter pills
    filterPills.forEach(pill => {
        pill.addEventListener('click', () => {
            filterPills.forEach(p => p.classList.remove('active'));
            pill.classList.add('active');

            currentFilter = pill.getAttribute('data-filter');
            updateDirectory();
        });
    });
});