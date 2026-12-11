import Prism from 'prismjs/components/prism-core.js';
import 'prismjs/components/prism-markup.js';
import 'prismjs/components/prism-markup-templating.js';
import 'prismjs/components/prism-twig.js';

import 'prismjs/components/prism-clike.js';
import 'prismjs/components/prism-javascript.js';

Prism.manual = true;

export function highlightSource(code) {
  const language = code.dataset.language === 'javascript' ? 'javascript' : 'twig';
  code.innerHTML = Prism.highlight(code.textContent, Prism.languages[language], language);
}
