export interface Example {
  name: string;
  title: string;
  path: string;
}

export const examples: Example[] = [
  { name: 'spinning-cube', title: 'Hello Cube', path: '/s.html?example=spinning-cube' },
];

export function getExampleByName(name: string): Example | undefined {
  return examples.find((ex) => ex.name === name);
}
