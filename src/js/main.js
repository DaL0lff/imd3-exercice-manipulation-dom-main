document.addEventListener("DOMContentLoaded", function () {
  const exercice1 = document.querySelector("#exercice-1");
  const exercice2 = document.querySelector("#exercice-2");
  const exercice3 = document.querySelector("#exercice-3");

  if (exercice1) {
    // Ecrire ici tout le code pour l'exercice 1: Sélecteurs JavaScript
    document.querySelector(".broccoli").remove();
    document.querySelector(".broccoli").remove();
    document.querySelector(".broccoli").remove();
    document.querySelector(".broccoli").remove();
    document.querySelector(".broccoli").remove();
  }

  if (exercice2) {
    // Ecrire ici tout le code pour l'exercice 2: Modification des classes
    document.querySelector("#pizza-to-cook").classList.add("cooked");
    document.querySelector(".hot").classList.remove("burned");
    document.querySelector("#pizza-special").classList.toggle("highlighted");
    document.querySelector(".basic").classList.add("premium", "deluxe");
    document.querySelector("#leftover-pizza").classList.remove("cold");
    document.querySelector("#leftover-pizza").classList.add("hot");

    document.querySelector("#pizza-resize").classList.toggle("large-size");
    document
      .querySelector("#veggie-pizza")
      .classList.remove("unfinished", "raw");
    document.querySelector("#veggie-pizza").classList.add("ready");
    document.querySelector('[data-type="special"]').classList.toggle("glowing");
    document
      .querySelector('[data-type="special"]')
      .classList.toggle("animated");
    document.querySelector(".standard").classList.remove("boring");
    document.querySelector(".standard").classList.add("amazing");
    document.querySelector(".standard").classList.toggle("featured");
  }

  if (exercice3) {
    // Ecrire ici tout le code pour l'exercice 3: Ecouteurs d'événement
    const ex31 = document.querySelector("#exercice-3-1");
    ex31.addEventListener("click", function () {
      ex31.classList.add("highlight");
    });

    const ex32 = document.querySelector("#exercice-3-2");
    ex32.addEventListener("click", function () {
      ex32.classList.toggle("highlight");
    });

    const ex33 = document.querySelector("#exercice-3-3");
    ex33.addEventListener("mouseenter", function () {
      ex33.classList.add("highlight");
    });
    ex33.addEventListener("mouseleave", function () {
      ex33.classList.remove("highlight");
    });

    const ex34 = document.querySelector("#exercice-3-4");
    document.addEventListener("mousemove", function () {
      ex34.classList.add("highlight");
    });

    const ex35 = document.querySelector("#exercice-3-5");
    window.addEventListener("scroll", function () {
      ex35.classList.add("highlight");
    });

    const ex36 = document.querySelector("#exercice-3-6");
    document.addEventListener("keydown", function () {
      ex36.classList.add("highlight");
    });
    document.addEventListener("keyup", function () {
      ex36.classList.remove("highlight");
    });

    const ex37 = document.querySelector("#exercice-3-7");
    window.addEventListener("resize", function () {
      ex37.classList.add("highlight");
    });

    const ex38 = document.querySelector("#exercice-3-8");
    document.addEventListener("keydown", function (event) {
      if (event.key.toLowerCase() === "f") {
        ex38.classList.add("highlight");
      }
    });

    const ex39 = document.querySelector("#exercice-3-9");
    ex39.addEventListener("focus", function () {
      ex39.classList.add("highlight");
    });
    ex39.addEventListener("blur", function () {
      ex39.classList.remove("highlight");
    });

    const ex310 = document.querySelector("#exercice-3-10");
    ex310.addEventListener("input", function () {
      ex310.classList.add("highlight");
    });

    const ex311 = document.querySelector("#exercice-3-11");
    ex311.addEventListener("input", function () {
      ex311.classList.add("highlight");
    });

    const ex312 = document.querySelector("#exercice-3-12");
    const input4 = ex312.querySelector("input");

    input4.addEventListener("change", function () {
      if (input4.value.toLowerCase() === "#ff0000") {
        ex312.classList.add("highlight");
      } else {
        ex312.classList.remove("highlight");
      }
    });
  }
});
