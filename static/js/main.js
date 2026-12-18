(function () {
  var chips = document.querySelectorAll(".chip[data-filter]");
  if (!chips.length) return;

  var items = document.querySelectorAll(".pub-item");
  var years = document.querySelectorAll(".pub-year");

  function apply(filter) {
    items.forEach(function (item) {
      var tags = (item.getAttribute("data-tags") || "").split(" ");
      var show = filter === "all" || tags.indexOf(filter) !== -1;
      item.classList.toggle("is-hidden", !show);
    });
    years.forEach(function (section) {
      var visible = section.querySelectorAll(".pub-item:not(.is-hidden)").length > 0;
      section.classList.toggle("is-hidden", !visible);
    });
  }

  chips.forEach(function (chip) {
    chip.addEventListener("click", function () {
      chips.forEach(function (other) {
        other.classList.toggle("is-active", other === chip);
      });
      apply(chip.getAttribute("data-filter"));
    });
  });
})();
