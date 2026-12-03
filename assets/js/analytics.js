(function () {
  'use strict';

  var projectId = document.currentScript.dataset.projectId;
  var site = new URL(document.querySelector('link[rel="canonical"]').href);
  if (!projectId || location.origin !== site.origin || !location.pathname.startsWith(site.pathname)) return;

  window.clarity = window.clarity || function () {
    (window.clarity.q = window.clarity.q || []).push(arguments);
  };

  var script = document.createElement('script');
  script.async = true;
  script.src = 'https://www.clarity.ms/tag/' + encodeURIComponent(projectId);
  document.head.appendChild(script);
})();
