function showPage(pageId) {
  // Hide all pages
  const pages = ["page1", "page2", "page3", "page4", "page5", "page6"];
  pages.forEach((page) => {
    document.getElementById(page).classList.add("hidden");
  });

  // Hide date plan by default
  const datePlan = document.getElementById("datePlan");
  if (datePlan) {
    datePlan.classList.add("hidden");
  }

  // Show the requested page
  if (pageId === "datePlan") {
    datePlan.classList.remove("hidden");
  } else {
    document.getElementById(pageId).classList.remove("hidden");
  }
}
