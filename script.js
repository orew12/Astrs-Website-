const panels = document.querySelectorAll(".tab-panel");
const buttons = document.querySelectorAll(".nav-btn[data-tab]");

buttons.forEach((button) => {
     button.addEventListener("click", () => {
          const chosenTab = button.dataset.tab;
          buttons.forEach((btn) => {
               btn.classList.remove("active");
          });
          panels.forEach((panel) => {
               panel.classList.remove("active");
          });
          button.classList.add("active");
          const targetPanel = document.querySelector(`.tab-panel[data-panel="${chosenTab}"]`);
          if (targetPanel) targetPanel.classList.add("active");

     });
});