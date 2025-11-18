import { Injectable } from '@angular/core';
import { Observable, of, forkJoin } from 'rxjs';
import { map } from 'rxjs/operators';
import { Product } from '../models/product.model';
import { CategoryService } from './category.service';
import { BrandService } from './brand.service';

@Injectable({
  providedIn: 'root'
})
export class ProductService {
  // Products with many2one relationships (category_id and brand_id)
  // Instead of storing category/brand as strings (char fields)
  private products: Product[] = [
    {
      id: 1,
      name: 'Huawei Nova 11i',
      description: 'Huawei Nova 11i 4G Phone Case, Honeycomb Shockproof Phone Case Cover - Transparent',
      price: 130,
      image: 'assets/images/Huawei-nova-11i.webp',
      rating: 4,
      category_id: 1,  // many2one reference to Category
      brand_id: 1,     // many2one reference to Brand
      inStock: true
    },
    {
      id: 2,
      name: 'Oppo Reno 12 Pro',
      description: 'ARROWS Screen Protector for Oppo Reno 12 Pro',
      price: 150,
      image: 'assets/images/Oppo-Reno-12-Pro-1.webp',
      rating: 4,
      category_id: 1,  // many2one reference to Category
      brand_id: 2,     // many2one reference to Brand
      inStock: true
    },
    {
      id: 3,
      name: 'Realme C67 4G',
      description: 'Realme 11 5G / Realme 11 X 5G / Realme Narzo 60X 5G',
      price: 90,
      image: 'assets/images/Realme-C67-4G-1.webp',
      rating: 4,
      category_id: 1,  // many2one reference to Category
      brand_id: 3,     // many2one reference to Brand
      inStock: true
    },
    {
      id: 4,
      name: 'Lenovo Laptop',
      description: 'Lenovo N4020 Laptop - 8GB - 256GB SSD - UHD - 15.6" HD - Deep Blue',
      price: 200,
      image: 'assets/images/lap.jpg',
      rating: 4,
      category_id: 2,  // many2one reference to Category
      brand_id: 4,     // many2one reference to Brand
      inStock: true
    },
    {
      id: 5,
      name: 'Asus VivoBook 14',
      description: 'ASUS X1404VA-EB005W VivoBook 14 - Intel Core i5 1335U - 14 FHD',
      price: 250,
      image: 'assets/images/lapp.jpg',
      rating: 4,
      category_id: 2,  // many2one reference to Category
      brand_id: 5,     // many2one reference to Brand
      inStock: true
    },
    {
      id: 6,
      name: 'HP Envy x360',
      description: 'HP Envy x360 Convertible Laptop - 15.6" IPS Multi-Touch - Intel Core i7',
      price: 280,
      image: 'assets/images/laptop.jpg',
      rating: 4,
      category_id: 2,  // many2one reference to Category
      brand_id: 6,     // many2one reference to Brand
      inStock: true
    },
    {
      id: 7,
      name: 'Samsung Smart TV',
      description: 'Samsung UA43T5300 - 43 Inch Full HD Smart TV with Built-in Receiver',
      price: 300,
      image: 'assets/images/smart.jpg',
      rating: 4,
      category_id: 3,  // many2one reference to Category
      brand_id: 7,     // many2one reference to Brand
      inStock: true
    }
  ];

  constructor(
    private categoryService: CategoryService,
    private brandService: BrandService
  ) { }

  // Get all products with populated category and brand (resolve many2one)
  getProducts(): Observable<Product[]> {
    return forkJoin({
      categories: this.categoryService.getCategories(),
      brands: this.brandService.getBrands()
    }).pipe(
      map(({ categories, brands }) => {
        return this.products.map(product => ({
          ...product,
          category: categories.find(cat => cat.id === product.category_id),
          brand: brands.find(brand => brand.id === product.brand_id)
        }));
      })
    );
  }

  // Get single product with populated relationships
  getProductById(id: number): Observable<Product | undefined> {
    return this.getProducts().pipe(
      map(products => products.find(p => p.id === id))
    );
  }

  // Add product with many2one references
  addProduct(product: Product): Observable<Product> {
    this.products.push(product);
    return of(product);
  }
}
