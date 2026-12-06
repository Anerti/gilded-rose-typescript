import { readFileSync } from 'fs';
import { join } from 'path';

describe('Golden master', () => {
  it('prints thirty days of inventory exactly as approved', () => {
    const lines: string[] = [];
    const log = jest.spyOn(console, 'log').mockImplementation((...args: unknown[]) => {
      lines.push(args.join(' '));
    });
    const originalArgv = process.argv;
    process.argv = ['node', 'golden-master-text-test.ts', '30'];

    try {
      jest.isolateModules(() => {
        require('./golden-master-text-test');
      });
    } finally {
      process.argv = originalArgv;
      log.mockRestore();
    }

    const approved = readFileSync(join(__dirname, 'approved', 'thirty_days.txt'), 'utf8');
    expect(lines.map((line) => line + '\n').join('')).toBe(approved);
  });
});
