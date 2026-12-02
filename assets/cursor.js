(function () {
  if (window.__wbCursor) return;
  window.__wbCursor = true;

  if (!window.matchMedia || !matchMedia('(hover:hover) and (pointer:fine)').matches) return;

  var arrow = "data:image/svg+xml,%3Csvg%20xmlns='http://www.w3.org/2000/svg'%20width='16'%20height='20'%20viewBox='0%200%2019%2023'%3E%3Cpath%20d='M1.8%201.8L1.8%2019.2L6.9%2014.9L9.6%2021.4L12.1%2020.2L9.4%2013.7L15.4%2013.2Z'%20fill='%23ffffff'%20stroke='%23111111'%20stroke-width='2'%20stroke-linejoin='round'/%3E%3C/svg%3E";

  var style = document.createElement('style');
  style.textContent = 'html,html *{cursor:url("' + arrow + '") 2 2,auto!important}';
  document.head.appendChild(style);
})();
