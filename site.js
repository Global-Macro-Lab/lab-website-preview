const filter = document.querySelector("#paper-type");

if (filter) {
  const filters = document.querySelector("#paper-filters");
  const status = document.querySelector("#paper-count");
  const groups = document.querySelectorAll(".paper-group");

  function updatePapers() {
    let count = 0;
    for (const group of groups) {
      let groupCount = 0;
      for (const paper of group.querySelectorAll("[data-paper-type]")) {
        const visible = filter.selectedIndex === 0 || filter.value === paper.dataset.paperType;
        paper.hidden = !visible;
        groupCount += Number(visible);
      }
      group.hidden = groupCount === 0;
      count += groupCount;
    }
    status.textContent = count === 1 ? "1 result" : count + " results";
  }

  filters.hidden = false;
  filter.addEventListener("change", updatePapers);
  updatePapers();
}
