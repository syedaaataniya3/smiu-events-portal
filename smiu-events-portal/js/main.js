function cardHTML(e) {
  return '<div class="col"><article class="card event-card h-100"><img src="images/events/' + e.img + '" class="card-img-top" alt="Banner for ' + e.title + '">' +
    '<div class="card-body d-flex flex-column"><span class="badge badge-cat align-self-start mb-2">' + e.cat + '</span>' +
    '<h3 class="h5 card-title">' + e.title + '</h3><p class="small text-muted mb-2"><i class="bi bi-calendar-event"></i> ' + e.date + '</p>' +
    '<p class="card-text">' + e.short + '</p><a class="btn btn-primary mt-auto" href="event-details.html?id=' + e.id + '">View Details</a></div></article></div>';
}
const upcoming = document.getElementById('upcomingGrid');
if (upcoming) upcoming.innerHTML = EVENTS.slice(0, 4).map(cardHTML).join('');
