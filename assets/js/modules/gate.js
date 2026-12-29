/**
 * Permission for the data that comes from outside services (ipapi.co, Google
 * Maps, Wikimedia). They see the visitor's IP and may set cookies, so nothing
 * is requested until the visitor accepts. The answer is not stored.
 */
const TYPES = ["location", "telco", "ip", "connection"];
const WAITING = "card--waiting";

const gate = {
  /** @return {Promise<void>} resolves when the visitor accepts */
  wait() {
    const cards = TYPES.map((type) => document.querySelector(`.js-card-${type}`)).filter(Boolean);
    const gates = [...document.querySelectorAll(".js-gate")];
    cards.forEach((article) => article.classList.add(WAITING));
    return new Promise((resolve) => {
      gates.forEach((element) => {
        element.querySelector(".js-gate-accept").addEventListener("click", () => {
          // the button goes away: focus moves to the title of its section
          const title = element.closest(".area")?.querySelector(".area__title");
          cards.forEach((article) => article.classList.remove(WAITING));
          gates.forEach((item) => item.remove());
          title?.focus({ preventScroll: true });
          resolve();
        });
      });
    });
  },
};

export default gate;
