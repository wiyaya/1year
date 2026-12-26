(function () {
  const book = document.getElementById("book");
  if (!book) return;

  const sheets = Array.from(book.querySelectorAll(".sheet"));
  const pageNumber = document.getElementById("pageNumber");
  const prevBtn = document.getElementById("prevBtn");
  const nextBtn = document.getElementById("nextBtn");

  let currentPage = 0;
  const totalSheets = sheets.length; // 5 sheets: Cover + 4 spreads

  function updateBook() {
    sheets.forEach((sheet, index) => {
      if (index < currentPage) {
        sheet.classList.add("flipped");
        sheet.style.zIndex = index + 1;
      } else {
        sheet.classList.remove("flipped");
        sheet.style.zIndex = totalSheets - index;
      }
    });

    if (currentPage === 0) {
      book.classList.add("is-cover");
      if (pageNumber) pageNumber.textContent = "COVER";
      if (nextBtn) nextBtn.textContent = "Open Book →";
    } else {
      book.classList.remove("is-cover");
      if (currentPage < totalSheets) {
        if (pageNumber) pageNumber.textContent = "SPREAD " + currentPage + " / " + (totalSheets - 1);
        if (nextBtn) nextBtn.textContent = "Next →";
      } else {
        if (pageNumber) pageNumber.textContent = "THE END";
        if (nextBtn) nextBtn.textContent = "Next →";
      }
    }

    if (prevBtn) prevBtn.disabled = currentPage === 0;
    if (nextBtn) nextBtn.disabled = currentPage >= totalSheets;
  }

  function goForward() {
    if (currentPage < totalSheets) {
      currentPage += 1;
      updateBook();
    }
  }

  function goBack() {
    if (currentPage > 0) {
      currentPage -= 1;
      updateBook();
    }
  }

  window.turnPage = function (direction) {
    if (direction > 0) goForward();
    if (direction < 0) goBack();
  };

  book.addEventListener("click", (event) => {
    if (currentPage === 0) {
      goForward();
      return;
    }
    const rect = event.currentTarget.getBoundingClientRect();
    const clickX = event.clientX - rect.left;
    if (clickX > rect.width / 2) {
      goForward();
    } else {
      goBack();
    }
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "ArrowRight") goForward();
    if (event.key === "ArrowLeft") goBack();
  });

  updateBook();
})();
