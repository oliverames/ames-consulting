(function () {
  var MEASUREMENT_ID = "G-YF4LQ85VRE";
  var PRODUCTION_HOSTS = ["ames.consulting", "www.ames.consulting"];
  if (PRODUCTION_HOSTS.indexOf(window.location.hostname) === -1) return;

  window.dataLayer = window.dataLayer || [];
  function gtag() {
    window.dataLayer.push(arguments);
  }
  gtag("js", new Date());
  gtag("config", MEASUREMENT_ID);

  var loader = document.createElement("script");
  loader.async = true;
  loader.src = "https://www.googletagmanager.com/gtag/js?id=" + MEASUREMENT_ID;
  document.head.appendChild(loader);
})();
