import { seedCategories } from '../data/categories';
import { clone } from './storage';
export const categoryService = {
  async getAllCategories() { return clone(seedCategories); },
};
