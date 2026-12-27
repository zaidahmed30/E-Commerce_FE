import { Component,OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { ProductService } from '../../services/product-service/product-service';

@Component({
  imports: [FormsModule, CommonModule],
  selector: 'app-product-component',
  styleUrl: './product-component.css',
  templateUrl: './product-component.html',
})
export class ProductComponent {
  product: any = {
    id: 0,
    categoryId: 0,
    name: '',
    slug: '',
    price: 0,
    stockQuantity: 0,
    imageUrl: '',
    isActive: true
  };

  Products: any[] = [];
  EditMode = false;

  constructor(private productservice: ProductService) {}

  ngOnInit(): void {
    this.getProducts();
  }

  getProducts() {
    this.productservice.getProducts().subscribe({
      next: res => {
        this.Products = res;
      },
      error: err => {
        console.error('Error fetching products', err);
      }
    });
  }

  getProductById(id: number) {
    this.productservice.getProductById(id).subscribe({
      next: res => {
        this.product = res;
        this.EditMode = true;
      },
      error: err => {
        console.error('Error fetching product', err);
      }
    });
  }

  addProduct() {

    if (!this.product.categoryId || !this.product.name ||
        !this.product.slug) {
      alert('Please fill all required fields');
      return;
    }

    const productData = {
      categoryId: this.product.categoryId,
      name: this.product.name,
      slug: this.product.slug,
      price: this.product.price,
      stockQuantity: this.product.stockQuantity,
      imageUrl: this.product.imageUrl || null,
      isActive: this.product.isActive
    };

    this.productservice.postProduct(productData).subscribe({
      next: res => {
        alert(res.message || 'Product added successfully');
        this.getProducts();
        this.resetForm();
      },
      error: err => {
        console.error('Error adding product', err);
        alert('Error adding product');
      }
    });
  }

  editProduct(item: any) {
    this.product = { ...item };
    this.EditMode = true;
  }

  updateProduct() {

    const productData = {
      categoryId: this.product.categoryId,
      name: this.product.name,
      slug: this.product.slug,
      price: this.product.price,
      stockQuantity: this.product.stockQuantity,
      imageUrl: this.product.imageUrl || null,
      isActive: this.product.isActive
    };

    this.productservice.putProduct(
      this.product.id,
      productData
    ).subscribe({
      next: res => {
        alert(res || 'Product updated successfully');
        this.getProducts();
        this.resetForm();
      },
      error: err => {
        console.error('Error updating product', err);
        alert('Error updating product');
      }
    });
  }

  deleteProduct(id: number) {

    if (confirm('Are you sure you want to delete this product?')) {

      this.productservice.deleteProduct(id).subscribe({
        next: res => {
          alert(res);
          this.getProducts();
          this.resetForm();
        },
        error: err => {
          console.error('Error deleting product', err);
          alert('Error deleting product');
        }
      });
    }
  }

  resetForm() {
    this.product = {
      id: 0,
      categoryId: 0,
      name: '',
      slug: '',
      price: 0,
      stockQuantity: 0,
      imageUrl: '',
      isActive: true
    };

    this.EditMode = false;
  }
}
