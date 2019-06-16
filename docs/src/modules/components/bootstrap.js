// Use the same helper as Babel to avoid bundle bloat.
import 'core-js/modules/es6.array.find-index';
import 'core-js/modules/es6.set';

// Disable auto highlighting
// https://code.example.com/ref
if (process.browser) {
  window.Prism = window.Prism || {};
  window.Prism.manual = true;
}
