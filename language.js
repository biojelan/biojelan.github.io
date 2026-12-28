(function () {
  var supported = ["id", "en"];
  var storageKey = "biojelan-language";

  function initialLanguage() {
    var params = new URLSearchParams(window.location.search);
    var fromUrl = params.get("lang");
    if (supported.indexOf(fromUrl) !== -1) return fromUrl;

    try {
      var saved = window.localStorage.getItem(storageKey);
      if (supported.indexOf(saved) !== -1) return saved;
    } catch (error) {
      // Language switching still works when storage is unavailable.
    }

    return "id";
  }

  function setLanguage(language, updateUrl) {
    if (supported.indexOf(language) === -1) language = "id";

    document.documentElement.lang = language;

    document.querySelectorAll("[data-lang]").forEach(function (element) {
      element.hidden = element.getAttribute("data-lang") !== language;
    });

    document.querySelectorAll("[data-set-lang]").forEach(function (button) {
      var isActive = button.getAttribute("data-set-lang") === language;
      button.classList.toggle("active", isActive);
      button.setAttribute("aria-pressed", isActive ? "true" : "false");
    });

    var title = document.body.getAttribute("data-title-" + language);
    if (title) document.title = title;

    var description = document.body.getAttribute("data-description-" + language);
    var metaDescription = document.querySelector('meta[name="description"]');
    if (description && metaDescription) {
      metaDescription.setAttribute("content", description);
    }

    try {
      window.localStorage.setItem(storageKey, language);
    } catch (error) {
      // Ignore storage errors; the URL still records the selected language.
    }

    if (updateUrl && window.history && window.history.replaceState) {
      var url = new URL(window.location.href);
      url.searchParams.set("lang", language);
      window.history.replaceState({}, "", url);
    }
  }

  document.querySelectorAll("[data-set-lang]").forEach(function (button) {
    button.addEventListener("click", function () {
      setLanguage(button.getAttribute("data-set-lang"), true);
    });
  });

  setLanguage(initialLanguage(), false);
})();
