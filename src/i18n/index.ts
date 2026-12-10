import { dictionaries, type Lang } from './dictionaries';

export { dictionaries };
export type { Lang };
export type TKey = keyof typeof dictionaries.ky;
export type Translate = (key: TKey) => string;
