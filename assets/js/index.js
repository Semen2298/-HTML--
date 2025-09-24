// selectToggle

const selectsToggle = document.querySelectorAll('.select__toggle');
const filterSelect = document.querySelectorAll('.filter__select');

selectsToggle.forEach(toggle => {
  toggle.addEventListener('click', (e) => {
    e.stopPropagation(); // чтобы клик не дошёл до document
    const parent = toggle.closest('.select');
    const parentItems = parent.querySelectorAll(".select__item");

    const isOpen = parent.classList.contains('open');

    // Закрываем все селекты
    filterSelect.forEach(select => select.classList.remove("open"));

    // Если текущий НЕ открыт — открываем
    if (!isOpen) {
      parent.classList.add('open');
    }

    // Выбор элемента списка
    parentItems.forEach(parentItem => {
      parentItem.addEventListener("click", () => {
        toggle.textContent = parentItem.textContent;
        parent.classList.remove("open"); // закрыть после выбора
      });
    });
  });
});

// Клик вне селекта — закрыть все
document.addEventListener("click", (e) => {
  if (!e.target.closest(".select")) {
    filterSelect.forEach(select => select.classList.remove("open"));
  }
});


// btnMobMenu

const btnMobMenu = document.querySelector(".header__menu-btn_open");
const mobMenu = document.querySelector(".header__mob-nav");

btnMobMenu.addEventListener("click", () => {
    mobMenu.classList.toggle("open")
})

document.addEventListener("click", (e) => {
  if (!e.target.closest(".header__mob-nav") && !e.target.closest(".header__menu-btn_open")) {
    mobMenu.classList.remove("open");
  }
});

// Filter Mob

const btnOpenFilter = document.querySelector(".catalog__filter-mob-button");
const filterMob = document.querySelector(".catalog__filter-mob-popup");
const btnCloseFilter = document.querySelector(".filter-mob__btn_close");

btnOpenFilter.addEventListener("click", () => {
  filterMob.classList.add("open");
});

btnCloseFilter.addEventListener("click", () => {
  filterMob.classList.remove("open");
});

document.addEventListener("click", (e) => {
  if (e.target === filterMob) {
    filterMob.classList.remove("open");
  }
});
