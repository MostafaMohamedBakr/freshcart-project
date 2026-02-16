
"use client";
import React, { useEffect, useState } from 'react';
import axios from 'axios';

export default function AllOrders() {
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    
    async function getUserOrders() {
      try {
        const {data} = await axios.get("https://ecommerce.routemisr.com/api/v1/orders/user/USER_ID_HERE");
        setOrders(data);
      } catch (error) {
        console.error("Error fetching orders", error);
      }
    }
    getUserOrders();
  }, []);

  return (
    <div className="container mx-auto p-5">
      <h1 className="text-3xl font-bold mb-5 text-emerald-600 text-center">Your Orders</h1>
      
      {orders.length > 0 ? (
        <div className="grid gap-4">
          {orders.map((order: any) => (
            <div key={order.id} className="border p-4 rounded-lg shadow-sm">
              <p className="font-bold">Order ID: #{order.id}</p>
              <p>Total Price: {order.totalOrderPrice} EGP</p>
              <p>Payment Method: {order.paymentMethodType}</p>
            </div>
          ))}
        </div>
      ) : (
        <p className='text-center text-xl font-semibold'>No orders found yet.</p>
      )}
    </div>
  );
}
