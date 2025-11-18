import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { Category } from '../models/category.model';

@Injectable({
  providedIn: 'root'
})
export class CategoryService {
  private categories: Category[] = [
    { id: 1, name: 'Smartphones', description: 'Mobile phones and accessories' },
    { id: 2, name: 'Laptops', description: 'Portable computers' },
    { id: 3, name: 'Electronics', description: 'Electronic devices and appliances' }
  ];

  constructor() { }

  getCategories(): Observable<Category[]> {
    return of(this.categories);
  }

  getCategoryById(id: number): Observable<Category | undefined> {
    return of(this.categories.find(cat => cat.id === id));
  }

  addCategory(category: Category): Observable<Category> {
    this.categories.push(category);
    return of(category);
  }
}
