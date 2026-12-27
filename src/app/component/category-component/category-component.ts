import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { CategoryService } from '../../services/category-service/category-service';
@Component({
  imports: [CommonModule, FormsModule],
  selector: 'app-category-component',
  styleUrl: './category-component.css',
  templateUrl: './category-component.html',
})
export class CategoryComponent {
  category: any = {
    id: 0,
    name: '',
    slug: '',
    isActive: true
  };

  Categories: any[] = [];

  EditMode: boolean = false;

  constructor(private categoryservice: CategoryService) { }

  ngOnInit(): void {
    this.getCategories();
  }

  getCategories(): void {
    this.categoryservice.getCategories().subscribe({
      next: (res) => {
        this.Categories = res;
      },
      error: (error) => {
        console.error('Error fetching categories:', error);
      }
    });
  }

  getCategoryById(id: number): void {
    this.categoryservice.getCategoryById(id).subscribe({
      next: (res) => {
        this.category = res;
        this.EditMode = true;
      },
      error: (error) => {
        console.error('Error fetching category:', error);
      }
    });
  }

  addCategory(): void {

    if (!this.category.name || !this.category.slug) {
      alert('Please fill all required fields!');
      return;
    }

    const newCategory = {
      name: this.category.name,
      slug: this.category.slug,
      isActive: this.category.isActive
    };

    this.categoryservice.postCategory(newCategory).subscribe({
      next: (res) => {
        alert('Category added successfully!');
        this.getCategories();
        this.resetForm();
      },
      error: (error) => {
        console.error('Error adding category:', error);
        alert('Error adding category!');
      }
    });
  }

  editCategory(category: any): void {
    this.category = { ...category };
    this.EditMode = true;
  }

  updateCategory(): void {

    this.categoryservice.putCategory(this.category).subscribe({
      next: (res) => {
        alert('Category updated successfully!');
        this.getCategories();
        this.resetForm();
      },
      error: (error) => {
        console.error('Error updating category:', error);
      }
    });
  }

  deleteCategory(id: number): void {

    if (confirm('Are you sure you want to delete this category?')) {

      this.categoryservice.deleteCategory(id).subscribe({
        next: (res) => {
          alert('Category deleted successfully!');
          this.getCategories();
        },
        error: (error) => {
          console.error('Error deleting category:', error);
        }
      });

    }
  }

  resetForm(): void {
    this.category = {
      id: 0,
      name: '',
      slug: '',
      isActive: true
    };

    this.EditMode = false;
  }
}
