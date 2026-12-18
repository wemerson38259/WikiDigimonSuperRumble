export const normalize = (word: string) => word.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase()
