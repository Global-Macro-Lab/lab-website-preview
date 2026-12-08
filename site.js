const filter = document.querySelector("#paper-type");

if (filter) {
  const filters = document.querySelector("#paper-filters");
  const status = document.querySelector("#paper-count");
  const groups = document.querySelectorAll(".paper-group");

  function updatePapers() {
    const showAll = filter.selectedIndex === 0;
    let count = 0;
    for (const group of groups) {
      let groupCount = 0;
      for (const initiative of group.querySelectorAll(".paper-initiative")) {
        let initiativeCount = 0;
        for (const paper of initiative.querySelectorAll("[data-paper-type]")) {
          const visible = showAll || filter.value === paper.dataset.paperType;
          paper.hidden = !visible;
          initiativeCount += Number(visible);
        }
        initiative.hidden = !showAll && initiativeCount === 0;
        groupCount += initiativeCount;
      }
      group.hidden = !showAll && groupCount === 0;
      count += groupCount;
    }
    status.textContent = count === 1 ? "1 result" : count + " results";
  }

  filters.hidden = false;
  filter.addEventListener("change", updatePapers);
  updatePapers();
}
