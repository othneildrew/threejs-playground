import './style.css';
import { examples } from './router';

const app = document.querySelector<HTMLDivElement>('#app')!;

app.innerHTML = `
  <h1>Three.js Playground</h1>
  <p>A collection of three.js examples</p>
  <ol>
    ${examples
      .map(
        (example) => `
      <li><a href="/example.html?id=${example.id}">${example.title}</a></li>
    `
      )
      .join('')}
  </ol>
`;
