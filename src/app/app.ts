import {
  Component,
  computed,
  effect,
  signal
} from '@angular/core';

interface Product {
  id: number;
  name: string;
  price: number;
}

@Component({
  selector: 'app-root',
  imports: [],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {

  products: Product[] = [
    {
      id: 1,
      name: 'Laptop',
      price: 25000
    },
    {
      id: 2,
      name: 'Smartphone',
      price: 15000
    },
    {
      id: 3,
      name: 'Headphones',
      price: 1200
    },
    {
      id: 4,
      name: 'Keyboard',
      price: 800
    },
    {
      id: 5,
      name: 'Mouse',
      price: 500
    },
    {
      id: 6,
      name: 'Smart Watch',
      price: 3500
    }
  ];

  cart = signal<Product[]>([]);

  totalPrice = computed(() =>
    this.cart().reduce(
      (sum, product) => sum + product.price,
      0
    )
  );

  constructor() {
    effect(() => {
      console.log(
        'Cart items count:',
        this.cart().length
      );
    });
  }

  addToCart(product: Product) {
    this.cart.update(cart => [
      ...cart,
      product
    ]);
  }

  removeFromCart(productId: number) {
    this.cart.update(cart =>
      cart.filter(product => product.id !== productId)
    );
  }

  clearCart() {
    this.cart.set([]);
  }
}