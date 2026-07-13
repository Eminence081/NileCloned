document.addEventListener("DOMContentLoaded", () => {
  const grid = document.getElementById("courseGrid");
  const loadMoreBtn = document.getElementById("loadMoreBtn");
  const perPage = 8;
  let shown = 0;

  function cardHTML(course) {
    return `
      <div class="col">
        <div class="course-card h-100">
          <a href="#" class="course-card-img-wrap">
            <img src="${course.img}" alt="${course.alt}" class="course-card-img" loading="lazy">
          </a>
          <div class="course-card-body">
            <h3 class="course-card-title"><a href="#">${course.title}</a></h3>
            <p class="course-card-duration">${course.duration}</p>
          </div>
        </div>
      </div>`;
  }

  function renderNextBatch() {
    const next = courses.slice(shown, shown + perPage);
    grid.insertAdjacentHTML("beforeend", next.map(cardHTML).join(""));
    shown += next.length;

    if (shown >= courses.length) {
      loadMoreBtn.style.display = "none";
    }
  }

  loadMoreBtn.addEventListener("click", renderNextBatch);

  renderNextBatch();
});