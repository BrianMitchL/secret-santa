import { calculate } from 'gift-exchange';
import { vi } from 'vitest';

const workerFn = async (people, exclusions) => {
  return calculate(people, exclusions).map((p, i) => [people[i], p]);
};

export const useWorker = () => {
  return [workerFn, { status: 'PENDING', kill: vi.fn() }];
};
