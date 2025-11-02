export interface Example {
  id: string;
  title: string;
}

export const examples: Example[] = [
  { id: 'spinning-cube', title: 'Hello Cube' },
  { id: 'haunted-house', title: 'Haunted House' },
];

export function getExampleByName(id: string): Example | undefined {
  return examples.find((ex) => ex.id === id);
}
