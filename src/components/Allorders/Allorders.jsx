const orders = [
  {
    id: 1001,
    date: '2026-11-20',
    status: 'Delivered',
    total: 1250,
    items: ['Cotton T-shirt', 'Blue Jeans'],
  },
  {
    id: 1002,
    date: '2026-11-22',
    status: 'Shipped',
    total: 840,
    items: ['Running Shoes'],
  },
  {
    id: 1003,
    date: '2026-11-25',
    status: 'Pending',
    total: 320,
    items: ['Leather Wallet', 'Sunglasses'],
  },
]

function getStatusClass(status){
  if(status === 'Delivered') return 'bg-success'
  if(status === 'Shipped') return 'bg-info'
  return 'bg-warning text-dark'
}

export default function Allorders() {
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
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {orders.map((order)=>{
              return (
                <tr key={order.id}>
                  <td>#{order.id}</td>
                  <td>{order.date}</td>
                  <td>{order.items.join(', ')}</td>
                  <td>{order.total} EGP</td>
                  <td>
                    <span className={`badge ${getStatusClass(order.status)}`}>{order.status}</span>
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