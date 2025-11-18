# Example Usage: Char to Many2One Conversion

## Quick Start

### 1. View Products with Many2One Relationships

```typescript
// In any component
import { ProductService } from './services/product.service';

constructor(private productService: ProductService) {}

ngOnInit() {
  this.productService.getProducts().subscribe(products => {
    products.forEach(product => {
      console.log(`${product.name}:`);
      console.log(`  Brand: ${product.brand?.name} from ${product.brand?.country}`);
      console.log(`  Category: ${product.category?.name}`);
    });
  });
}
```

**Output:**
```
Huawei Nova 11i:
  Brand: Huawei from China
  Category: Smartphones

HP Envy x360:
  Brand: HP from USA
  Category: Laptops
```

### 2. Filter Products by Category

```typescript
filterByCategory(categoryId: number) {
  this.productService.getProducts().subscribe(products => {
    const filtered = products.filter(p => p.category_id === categoryId);
    console.log(`Products in category ${categoryId}:`, filtered);
  });
}
```

### 3. Add New Product with Many2One References

```typescript
addNewProduct() {
  const newProduct: Product = {
    id: 8,
    name: 'iPhone 15 Pro',
    description: 'Latest Apple smartphone',
    price: 999,
    image: 'assets/images/iphone15.jpg',
    rating: 5,
    category_id: 1,  // Smartphones category
    brand_id: 8,     // Would need to add Apple brand first
    inStock: true
  };
  
  this.productService.addProduct(newProduct).subscribe(product => {
    console.log('Product added:', product);
  });
}
```

### 4. Display in Template

```html
<!-- products.component.html -->
<div *ngFor="let product of products" class="product-card">
  <h3>{{ product.name }}</h3>
  
  <!-- Many2One fields displayed with related data -->
  <p>Brand: {{ product.brand?.name }}</p>
  <p>Category: {{ product.category?.name }}</p>
  
  <!-- Access nested properties -->
  <p *ngIf="product.brand?.country">
    Manufactured in: {{ product.brand.country }}
  </p>
  
  <p>Price: ${{ product.price }}</p>
</div>
```

## Common Patterns

### Pattern 1: Group by Category

```typescript
groupByCategory() {
  this.productService.getProducts().subscribe(products => {
    const grouped = products.reduce((acc, product) => {
      const catName = product.category?.name || 'Uncategorized';
      if (!acc[catName]) acc[catName] = [];
      acc[catName].push(product);
      return acc;
    }, {} as Record<string, Product[]>);
    
    console.log('Products grouped by category:', grouped);
  });
}
```

### Pattern 2: Get Unique Brands

```typescript
getUniqueBrands() {
  this.productService.getProducts().subscribe(products => {
    const brands = [...new Set(products.map(p => p.brand?.name))];
    console.log('Available brands:', brands);
  });
}
```

### Pattern 3: Search by Brand Name

```typescript
searchByBrand(brandName: string) {
  this.productService.getProducts().subscribe(products => {
    const results = products.filter(p => 
      p.brand?.name.toLowerCase().includes(brandName.toLowerCase())
    );
    console.log(`Products from ${brandName}:`, results);
  });
}
```

## Advanced Usage

### Create a Product Form with Dropdowns

```typescript
// component.ts
import { FormBuilder, FormGroup } from '@angular/forms';

export class ProductFormComponent implements OnInit {
  productForm: FormGroup;
  categories: Category[] = [];
  brands: Brand[] = [];

  constructor(
    private fb: FormBuilder,
    private categoryService: CategoryService,
    private brandService: BrandService,
    private productService: ProductService
  ) {
    this.productForm = this.fb.group({
      name: [''],
      category_id: [null],  // Many2One field
      brand_id: [null],     // Many2One field
      price: [0]
    });
  }

  ngOnInit() {
    // Load categories and brands for dropdowns
    this.categoryService.getCategories().subscribe(cats => {
      this.categories = cats;
    });
    
    this.brandService.getBrands().subscribe(brands => {
      this.brands = brands;
    });
  }

  onSubmit() {
    const product: Product = {
      ...this.productForm.value,
      id: Date.now(),
      inStock: true
    };
    
    this.productService.addProduct(product).subscribe(created => {
      console.log('Product created with many2one refs:', created);
    });
  }
}
```

```html
<!-- product-form.component.html -->
<form [formGroup]="productForm" (ngSubmit)="onSubmit()">
  <input formControlName="name" placeholder="Product Name">
  
  <!-- Many2One dropdown for Category -->
  <select formControlName="category_id">
    <option [value]="null">Select Category</option>
    <option *ngFor="let cat of categories" [value]="cat.id">
      {{ cat.name }}
    </option>
  </select>
  
  <!-- Many2One dropdown for Brand -->
  <select formControlName="brand_id">
    <option [value]="null">Select Brand</option>
    <option *ngFor="let brand of brands" [value]="brand.id">
      {{ brand.name }}
    </option>
  </select>
  
  <input formControlName="price" type="number" placeholder="Price">
  
  <button type="submit">Create Product</button>
</form>
```

## Performance Optimization

### Cache Related Data

```typescript
export class ProductService {
  private categoriesCache: Category[] | null = null;
  private brandsCache: Brand[] | null = null;

  getProducts(): Observable<Product[]> {
    if (this.categoriesCache && this.brandsCache) {
      // Use cached data
      return of(this.populateProducts(this.categoriesCache, this.brandsCache));
    }
    
    // Load and cache
    return forkJoin({
      categories: this.categoryService.getCategories(),
      brands: this.brandService.getBrands()
    }).pipe(
      tap(({ categories, brands }) => {
        this.categoriesCache = categories;
        this.brandsCache = brands;
      }),
      map(({ categories, brands }) => 
        this.populateProducts(categories, brands)
      )
    );
  }
  
  private populateProducts(categories: Category[], brands: Brand[]): Product[] {
    return this.products.map(product => ({
      ...product,
      category: categories.find(cat => cat.id === product.category_id),
      brand: brands.find(brand => brand.id === product.brand_id)
    }));
  }
}
```

## Testing

### Unit Test for Many2One Resolution

```typescript
import { TestBed } from '@angular/core/testing';
import { ProductService } from './product.service';

describe('ProductService - Many2One Resolution', () => {
  let service: ProductService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(ProductService);
  });

  it('should populate category and brand for products', (done) => {
    service.getProducts().subscribe(products => {
      const product = products[0];
      
      expect(product.category_id).toBeDefined();
      expect(product.category).toBeDefined();
      expect(product.category?.name).toBeTruthy();
      
      expect(product.brand_id).toBeDefined();
      expect(product.brand).toBeDefined();
      expect(product.brand?.name).toBeTruthy();
      
      done();
    });
  });
});
```

## Summary

The char to many2one conversion provides:
- ✅ Better data integrity
- ✅ Easier filtering and searching
- ✅ Additional metadata storage
- ✅ Consistent data structure
- ✅ Scalable architecture

All while maintaining backward compatibility and ease of use in Angular templates!
