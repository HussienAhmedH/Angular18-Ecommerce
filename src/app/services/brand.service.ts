import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { Brand } from '../models/brand.model';

@Injectable({
  providedIn: 'root'
})
export class BrandService {
  private brands: Brand[] = [
    { id: 1, name: 'Huawei', country: 'China' },
    { id: 2, name: 'Oppo', country: 'China' },
    { id: 3, name: 'Realme', country: 'China' },
    { id: 4, name: 'Lenovo', country: 'China' },
    { id: 5, name: 'Asus', country: 'Taiwan' },
    { id: 6, name: 'HP', country: 'USA' },
    { id: 7, name: 'Samsung', country: 'South Korea' }
  ];

  constructor() { }

  getBrands(): Observable<Brand[]> {
    return of(this.brands);
  }

  getBrandById(id: number): Observable<Brand | undefined> {
    return of(this.brands.find(brand => brand.id === id));
  }

  addBrand(brand: Brand): Observable<Brand> {
    this.brands.push(brand);
    return of(brand);
  }
}
