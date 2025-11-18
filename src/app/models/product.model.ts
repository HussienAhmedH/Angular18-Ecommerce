import { Category } from './category.model';
import { Brand } from './brand.model';

// BEFORE: Product had category and brand as char/string fields
// AFTER: Converted to many2one relationships (references to Category and Brand models)

export interface Product {
  id: number;
  name: string;
  description: string;
  price: number;
  image: string;
  rating: number;
  
  // CONVERTED FIELDS:
  // OLD: category: string;  // char field
  // NEW: category_id reference to Category model (many2one)
  category_id: number;
  category?: Category;  // Optional populated category object
  
  // OLD: brand: string;  // char field
  // NEW: brand_id reference to Brand model (many2one)
  brand_id: number;
  brand?: Brand;  // Optional populated brand object
  
  inStock: boolean;
}
