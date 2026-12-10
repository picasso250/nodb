(() => {
  'use strict';
  Object.defineProperty(window, 'indexedDB', {
    value: undefined,
    writable: false,
    configurable: false
  });
})();
