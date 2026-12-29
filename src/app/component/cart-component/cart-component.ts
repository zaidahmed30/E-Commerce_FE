
import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { CartService } from '../../services/cart-service/cart-service';

@Component({

  imports: [FormsModule, CommonModule],
  selector: 'app-cart-component',
  templateUrl: './cart-component.html',
  styleUrl: './cart-component.css'
})
export class CartComponent {
  constructor(private cartservice: CartService) {}

  cart: any = {
    userId: 0
  };

  Carts: any[] = [];

  ngOnInit(): void {
    this.getCarts();
  }

  getCarts() {
    this.cartservice.getCarts().subscribe({
      next: res => {
        this.Carts = res;
      },
      error: err => {
        console.error('Error fetching carts', err);
      }
    });
  }

  getCartById(id: number) {
    this.cartservice.getCartById(id).subscribe({
      next: res => {
        alert(JSON.stringify(res, null, 2));
      },
      error: err => {
        console.error('Error fetching cart', err);
        alert('Cart not found');
      }
    });
  }

  addCart() {
    if (!this.cart.userId || this.cart.userId <= 0) {
      alert('Please enter a valid User ID');
      return;
    }
    const cartData = {
      userId: this.cart.userId
    };

    this.cartservice.postCart(cartData).subscribe({
      next: res => {
        alert(res.message || 'Cart created successfully');
        this.getCarts();
        this.resetForm();
      },
      error: err => {
        console.error('Error creating cart', err);
        alert('Error creating cart');
      }
    });
  }

  updateCart(id: number) {
    if (confirm('Are you sure you want to update this cart?')) {
      this.cartservice.putCart(id).subscribe({
        next: res => {
          alert(res);
          this.getCarts();
        },
        error: err => {
          console.error('Error updating cart', err);
          alert('Error updating cart');
        }
      });
    }
  }

  deleteCart(id: number) {
    if (confirm('Are you sure you want to delete this cart?')) {
      this.cartservice.deleteCart(id).subscribe({
        next: res => {
          alert(res);
          this.getCarts();
        },
        error: err => {
          console.error('Error deleting cart', err);
          alert('Error deleting cart');
        }
      });
    }
  }

  resetForm() {
    this.cart = {
      userId: 0
    };
  }
}