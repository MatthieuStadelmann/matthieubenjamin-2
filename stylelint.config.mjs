/** CSS lint: `npm run lint:css`. Checks global.css and the <style> blocks of .astro files. */
export default {
  extends: ['stylelint-config-standard'],
  rules: {
    // Font family names keep their capitals.
    'value-keyword-case': ['lower', { ignoreProperties: ['/^--font/'] }],
    // Tokens are grouped (colours, layout, type) by empty lines.
    'custom-property-empty-line-before': null,
  },
  overrides: [
    {
      files: ['**/*.astro'],
      customSyntax: 'postcss-html',
      rules: {
        // Astro's escape hatch out of scoped styles.
        'selector-pseudo-class-no-unknown': [true, { ignorePseudoClasses: ['global'] }],
      },
    },
  ],
};
