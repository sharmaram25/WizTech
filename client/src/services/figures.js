import { db, run } from './query';

export const loadFigures = (days) => run(db().rpc('store_figures', { days }));
