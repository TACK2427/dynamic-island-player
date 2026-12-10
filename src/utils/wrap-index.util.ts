const wrapIndex = (index: number, count: number): number => ((index % count) + count) % count;

export { wrapIndex };
