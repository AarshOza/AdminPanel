import 'bootstrap/dist/css/bootstrap.min.css';
import '@fortawesome/fontawesome-free/css/all.min.css';
import 'quill/dist/quill.snow.css';
import './style.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';
import Quill from 'quill';

document.querySelector('#year').textContent = new Date().getFullYear();

for (const element of document.querySelectorAll('[data-editor]')) {
  const editor = new Quill(element, { theme: 'snow' });
  editor.root.setAttribute('role', 'textbox');
  editor.root.setAttribute('aria-label', element.dataset.editor);
}
