import { getExampleByName } from './router';

(async function () {
  const params = new URLSearchParams(window.location.search);
  const exampleName = params.get('example');

  if (!exampleName) {
    document.body.innerHTML = `
      <div style="padding: 20px;">
        <h1>No example specified</h1>
        <a href="/">← Back to Examples</a>
      </div>
    `;
    return;
  }

  const example = getExampleByName(exampleName);

  if (!example) {
    document.body.innerHTML = `
      <div style="padding: 20px;">
        <h1>Example not found: ${exampleName}</h1>
        <a href="/">← Back to Examples</a>
      </div>
    `;
    return;
  }

  document.title = example.title;

  try {
    const module = await import(`./examples/${exampleName}.ts`);
    if (module.default && typeof module.default === 'function') {
      const container = document.getElementById('canvas-container');
      if (container) {
        module.default(container);
      }
    }
  } catch (error) {
    console.error('Failed to load example:', error);
    document.body.innerHTML = `
      <div style="padding: 20px;">
        <h1>Failed to load example: ${exampleName}</h1>
        <p>${error instanceof Error ? error.message : 'Unknown error'}</p>
        <a href="/">← Back to Examples</a>
      </div>
    `;
  }
})();
