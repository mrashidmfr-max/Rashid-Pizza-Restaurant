'use client';

import { useState } from 'react';

const pizzas = [
  {
    name: 'Margherita Pizza',
    price: 12,
    image: 'https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=600',
  },
  {
    name: 'Diavola Pizza',
    price: 15,
    image: 'https://images.unsplash.com/photo-1628840042765-356cda07504e?w=600',
  },
  {
    name: 'Vegetarian Pizza',
    price: 14,
    image: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?w=600',
  },
];

export default function Home() {
  const [cart, setCart] = useState([0, 0, 0]);

  function updateCart(index: number, amount: number) {
    setCart((previous) =>
      previous.map((quantity, i) =>
        i === index ? Math.max(0, quantity + amount) : quantity
      )
    );
  }

  const total = pizzas.reduce(
    (sum, pizza, i) => sum + pizza.price * cart[i],
    0
  );

  function orderPizza() {
    if (total === 0) {
      alert('Please select a pizza first!');
      return;
    }

    const phone = '0000000000';

    let message = 'Hello Rashid Pizza Restaurant!\n\n';

    pizzas.forEach((pizza, i) => {
      if (cart[i] > 0) {
        message += `${pizza.name} x ${cart[i]} = €${pizza.price * cart[i]}\n`;
      }
    });

    message += `\nTotal: €${total}`;

    if (phone === '0000000000') {
      alert(message);
      return;
    }

    window.open(
      `https://wa.me/${phone}?text=${encodeURIComponent(message)}`,
      '_blank'
    );
  }

  return (
    <main>
      <h1>🍕 Rashid Pizza Restaurant</h1>
      <p>Fresh Italian Pizza Made With Love</p>

      <h2>Our Menu</h2>

      {pizzas.map((pizza, i) => (
        <div className="pizza-card" key={pizza.name}>
          <img src={pizza.image} alt={pizza.name} />

          <h3>{pizza.name}</h3>
          <h2>€{pizza.price}</h2>

          <button onClick={() => updateCart(i, -1)}>−</button>

          <strong> {cart[i]} </strong>

          <button onClick={() => updateCart(i, 1)}>+</button>
        </div>
      ))}

      <h2>🛒 Total: €{total}</h2>

      <button className="whatsapp" onClick={orderPizza}>
        Order on WhatsApp
      </button>
    </main>
  );
}
