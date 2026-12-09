import axios from "axios";
import { useEffect, useState } from "react";

function getStatusClass(status) {
  if (status === 'Paid') return 'bg-success'
  return 'bg-warning text-dark'
}

export default function Allorders() {

  const [orders, setOrders] = useState([]);

  async function getOrders() {

    let token = localStorage.getItem('userToken');
    let tokenParts = token.split('.');
    let userInfo = JSON.parse(atob(tokenParts[1]));
    let userId = userInfo.id;

    await axios.get(`https://ecommerce.routemisr.com/api/v1/orders/user/${userId}`)
      .then((response) => {
        console.log('orders response:', response.data);
        setOrders(response.data);
      })
      .catch((error) => {
        console.log('orders error:', error.response?.data || error);
      });
  }

  useEffect(() => {
    getOrders();
  }, []);

  return (
    <div className="container py-5">
      <h2 className="text-secondary mb-4 text-center">My Orders</h2>

      <div className="table-responsive">
        <table className="table table-hover align-middle text-center">
          <thead className="table-light">
            <tr>
              <th>Order #</th>
              <th>Date</th>
              <th>Items</th>
              <th>Total</th>
              <th>Payment Status</th>
            </tr>
          </thead>
          <tbody>
            {orders.map((order) => {
              return (
                <tr key={order._id}>
                  <td>#{order._id}</td>
                  <td>{order.createdAt}</td>
                  <td>{order.cartItems?.map((item) => item.product?.title).join(', ')}</td>
                  <td>{order.totalOrderPrice} EGP</td>
                  <td>
                    <span className={`badge ${getStatusClass(order.isPaid ? 'Paid' : 'Pending')}`}>
                      {order.isPaid ? 'Paid' : 'Pending'}
                    </span>
                  </td>
                </tr>
              )
            })}
          </tbody>
        </table>
      </div>
    </div>
  )
}





