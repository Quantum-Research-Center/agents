// Match Quantum Research Center's local TeX-to-SVG setup.
window.MathJax = {
  tex: {
    inlineMath: [['\\(', '\\)']],
    displayMath: [['\\[', '\\]']],
    packages: ['base', 'ams', 'newcommand', 'configmacros']
  },
  svg: {fontCache: 'local'},
  options: {enableMenu: false}
};
