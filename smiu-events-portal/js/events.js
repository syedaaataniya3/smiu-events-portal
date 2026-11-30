const grid = document.getElementById('eventsGrid');
const search = document.getElementById('searchInput');
const category = document.getElementById('categoryFilter');
const noResults = document.getElementById('noResults');
[...new Set(EVENTS.map(e => e.cat))].forEach(c => category.add(new Option(c, c)));
function render() {
  const q = search.value.trim().toLowerCase();
  const list = EVENTS.filter(e => e.title.toLowerCase().includes(q) && (category.value === 'all' || e.cat === category.value));
  grid.innerHTML = list.map(cardHTML).join('');
  noResults.classList.toggle('d-none', list.length > 0);
}
search.addEventListener('input', render);
category.addEventListener('change', render);
document.getElementById('scheduleBody').innerHTML = EVENTS.map(e =>
  '<tr><td><a href="event-details.html?id=' + e.id + '">' + e.title + '</a></td><td>' + e.cat + '</td><td>' + e.date + '</td><td>' + e.time + '</td><td>' + e.venue + '</td></tr>').join('');
render();
