import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

interface OrderItem {
  id: number;
  name: string;
  image: string;
  price: number;
  quantity: number;
}

interface Order {
  id: string;
  date: string;
  status: 'pending' | 'processing' | 'shipped' | 'delivered' | 'cancelled';
  total: number;
  items: OrderItem[];
  shippingAddress: string;
  trackingNumber?: string;
}

const Orders = () => {
  const navigate = useNavigate();
  const { user } = useAuth();
  const [activeFilter, setActiveFilter] = useState<'all' | 'pending' | 'processing' | 'shipped' | 'delivered' | 'cancelled'>('all');
  const [selectedOrder, setSelectedOrder] = useState<Order | null>(null);
  const [showDetails, setShowDetails] = useState(false);

  // Sample orders data
  const [orders] = useState<Order[]>([
    {
      id: 'ORD-2024-001',
      date: '2024-01-15',
      status: 'delivered',
      total: 1329.98,
      items: [
        {
          id: 1,
          name: 'Gaming Laptop',
          image: 'https://via.placeholder.com/100',
          price: 1299.99,
          quantity: 1
        },
        {
          id: 2,
          name: 'Wireless Mouse',
          image: 'https://via.placeholder.com/100',
          price: 29.99,
          quantity: 1
        }
      ],
      shippingAddress: 'Tunis, Tunisia',
      trackingNumber: 'TRK123456789'
    },
    {
      id: 'ORD-2024-002',
      date: '2024-02-20',
      status: 'shipped',
      total: 89.99,
      items: [
        {
          id: 3,
          name: 'Running Shoes',
          image: 'https://via.placeholder.com/100',
          price: 89.99,
          quantity: 1
        }
      ],
      shippingAddress: 'Tunis, Tunisia',
      trackingNumber: 'TRK987654321'
    },
    {
      id: 'ORD-2024-003',
      date: '2024-03-10',
      status: 'processing',
      total: 59.98,
      items: [
        {
          id: 2,
          name: 'Wireless Mouse',
          image: 'https://via.placeholder.com/100',
          price: 29.99,
          quantity: 2
        }
      ],
      shippingAddress: 'Tunis, Tunisia'
    },
    {
      id: 'ORD-2024-004',
      date: '2024-03-25',
      status: 'pending',
      total: 199.99,
      items: [
        {
          id: 4,
          name: 'Mechanical Keyboard',
          image: 'https://via.placeholder.com/100',
          price: 199.99,
          quantity: 1
        }
      ],
      shippingAddress: 'Tunis, Tunisia'
    }
  ]);

  const getStatusColor = (status: Order['status']) => {
    switch (status) {
      case 'pending':
        return 'bg-yellow-100 text-yellow-700 border-yellow-300';
      case 'processing':
        return 'bg-blue-100 text-blue-700 border-blue-300';
      case 'shipped':
        return 'bg-purple-100 text-purple-700 border-purple-300';
      case 'delivered':
        return 'bg-green-100 text-green-700 border-green-300';
      case 'cancelled':
        return 'bg-red-100 text-red-700 border-red-300';
      default:
        return 'bg-gray-100 text-gray-700 border-gray-300';
    }
  };

  const getStatusIcon = (status: Order['status']) => {
    switch (status) {
      case 'pending':
        return '⏳';
      case 'processing':
        return '⚙️';
      case 'shipped':
        return '🚚';
      case 'delivered':
        return '✅';
      case 'cancelled':
        return '❌';
      default:
        return '📦';
    }
  };

  const filteredOrders = activeFilter === 'all' 
    ? orders 
    : orders.filter(order => order.status === activeFilter);

  const handleViewDetails = (order: Order) => {
    setSelectedOrder(order);
    setShowDetails(true);
  };

  const handleCancelOrder = (orderId: string) => {
    if (window.confirm('Are you sure you want to cancel this order?')) {
      console.log('Cancelling order:', orderId);
      // TODO: Implement cancel order API call
    }
  };

  const handleTrackOrder = (trackingNumber: string) => {
    console.log('Tracking order:', trackingNumber);
    // TODO: Implement tracking functionality
    alert(`Tracking Number: ${trackingNumber}\n\nTracking feature coming soon!`);
  };

  return (
    <>
      <style>{`
        .orders-container {
          min-height: 100vh;
          background: linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%);
          padding: 2rem;
          padding-top: 140px;
        }

        .orders-card {
          background: white;
          border-radius: 20px;
          box-shadow: 0 10px 40px rgba(0, 0, 0, 0.1);
          overflow: hidden;
          animation: slideUp 0.6s ease;
        }

        @keyframes slideUp {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .filter-btn {
          padding: 0.75rem 1.5rem;
          border-radius: 12px;
          font-weight: 600;
          transition: all 0.3s;
          border: 2px solid #e5e7eb;
          background: white;
          cursor: pointer;
        }

        .filter-btn.active {
          background: linear-gradient(135deg, #ea580c, #f97316);
          color: white;
          border-color: #ea580c;
          box-shadow: 0 4px 12px rgba(234, 88, 12, 0.3);
        }

        .filter-btn:hover:not(.active) {
          border-color: #ea580c;
          transform: translateY(-2px);
        }

        .order-card {
          border: 2px solid #e5e7eb;
          border-radius: 16px;
          padding: 1.5rem;
          margin-bottom: 1rem;
          transition: all 0.3s;
          background: white;
        }

        .order-card:hover {
          border-color: #ea580c;
          box-shadow: 0 8px 20px rgba(0, 0, 0, 0.1);
          transform: translateY(-2px);
        }

        .status-badge {
          padding: 0.5rem 1rem;
          border-radius: 9999px;
          font-size: 0.875rem;
          font-weight: 600;
          border: 2px solid;
          display: inline-flex;
          align-items: center;
          gap: 0.5rem;
        }

        .btn-primary {
          background: linear-gradient(135deg, #ea580c, #f97316);
          color: white;
          padding: 0.75rem 1.5rem;
          border-radius: 12px;
          font-weight: 600;
          border: none;
          cursor: pointer;
          transition: all 0.3s;
        }

        .btn-primary:hover {
          transform: translateY(-2px);
          box-shadow: 0 10px 20px rgba(234, 88, 12, 0.3);
        }

        .btn-secondary {
          background: white;
          color: #6b7280;
          padding: 0.75rem 1.5rem;
          border-radius: 12px;
          font-weight: 600;
          border: 2px solid #e5e7eb;
          cursor: pointer;
          transition: all 0.3s;
        }

        .btn-secondary:hover {
          border-color: #ea580c;
          color: #ea580c;
        }

        .modal-overlay {
          position: fixed;
          inset: 0;
          background: rgba(0, 0, 0, 0.6);
          backdrop-filter: blur(8px);
          z-index: 9999;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 1rem;
          animation: fadeIn 0.3s ease;
        }

        @keyframes fadeIn {
          from {
            opacity: 0;
          }
          to {
            opacity: 1;
          }
        }

        .modal-content {
          background: white;
          border-radius: 20px;
          max-width: 800px;
          width: 100%;
          max-height: 90vh;
          overflow-y: auto;
          animation: slideUpModal 0.3s ease;
        }

        @keyframes slideUpModal {
          from {
            transform: translateY(50px);
            opacity: 0;
          }
          to {
            transform: translateY(0);
            opacity: 1;
          }
        }

        .empty-state {
          text-align: center;
          padding: 4rem 2rem;
        }

        .empty-icon {
          font-size: 4rem;
          margin-bottom: 1rem;
        }

        @media (max-width: 768px) {
          .orders-container {
            padding: 1rem;
            padding-top: 120px;
          }

          .filter-btn {
            padding: 0.5rem 1rem;
            font-size: 0.875rem;
          }
        }
      `}</style>

      <div className='orders-container'>
        <div className='max-w-6xl mx-auto'>
          
          {/* Header */}
          <div className='flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-6'>
            <div>
              <h1 className='text-4xl font-bold text-gray-800 mb-2'>My Orders</h1>
              <p className='text-gray-600'>Track and manage your orders</p>
            </div>
            <button 
              onClick={() => navigate('/home')} 
              className='btn-secondary flex items-center gap-2'
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
              </svg>
              Back to Home
            </button>
          </div>

          {/* Filters */}
          <div className='orders-card mb-6'>
            <div className='p-6'>
              <div className='flex flex-wrap gap-3'>
                <button
                  onClick={() => setActiveFilter('all')}
                  className={`filter-btn ${activeFilter === 'all' ? 'active' : ''}`}
                >
                  All Orders ({orders.length})
                </button>
                <button
                  onClick={() => setActiveFilter('pending')}
                  className={`filter-btn ${activeFilter === 'pending' ? 'active' : ''}`}
                >
                  ⏳ Pending
                </button>
                <button
                  onClick={() => setActiveFilter('processing')}
                  className={`filter-btn ${activeFilter === 'processing' ? 'active' : ''}`}
                >
                  ⚙️ Processing
                </button>
                <button
                  onClick={() => setActiveFilter('shipped')}
                  className={`filter-btn ${activeFilter === 'shipped' ? 'active' : ''}`}
                >
                  🚚 Shipped
                </button>
                <button
                  onClick={() => setActiveFilter('delivered')}
                  className={`filter-btn ${activeFilter === 'delivered' ? 'active' : ''}`}
                >
                  ✅ Delivered
                </button>
              </div>
            </div>
          </div>

          {/* Orders List */}
          <div className='orders-card'>
            <div className='p-6'>
              {filteredOrders.length > 0 ? (
                <div className='space-y-4'>
                  {filteredOrders.map((order) => (
                    <div key={order.id} className='order-card'>
                      <div className='flex flex-col lg:flex-row lg:items-center justify-between gap-4'>
                        
                        {/* Order Info */}
                        <div className='flex-1'>
                          <div className='flex flex-wrap items-center gap-3 mb-3'>
                            <h3 className='text-xl font-bold text-gray-800'>{order.id}</h3>
                            <span className={`status-badge ${getStatusColor(order.status)}`}>
                              <span>{getStatusIcon(order.status)}</span>
                              <span className='capitalize'>{order.status}</span>
                            </span>
                          </div>
                          
                          <div className='grid grid-cols-1 sm:grid-cols-2 gap-2 text-sm text-gray-600 mb-4'>
                            <div className='flex items-center gap-2'>
                              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                              </svg>
                              <span>Order Date: {new Date(order.date).toLocaleDateString()}</span>
                            </div>
                            <div className='flex items-center gap-2'>
                              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                              </svg>
                              <span>{order.shippingAddress}</span>
                            </div>
                            <div className='flex items-center gap-2'>
                              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
                              </svg>
                              <span>{order.items.length} item(s)</span>
                            </div>
                            <div className='flex items-center gap-2 font-bold text-orange-600'>
                              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                              </svg>
                              <span>Total: ${order.total.toFixed(2)}</span>
                            </div>
                          </div>

                          {/* Items Preview */}
                          <div className='flex flex-wrap gap-2'>
                            {order.items.map((item, index) => (
                              <div key={index} className='flex items-center gap-2 bg-gray-50 px-3 py-2 rounded-lg'>
                                <img src={item.image} alt={item.name} className='w-10 h-10 rounded object-cover' />
                                <div>
                                  <p className='text-sm font-semibold text-gray-800'>{item.name}</p>
                                  <p className='text-xs text-gray-600'>Qty: {item.quantity}</p>
                                </div>
                              </div>
                            ))}
                          </div>
                        </div>

                        {/* Actions */}
                        <div className='flex flex-col gap-2 min-w-[200px]'>
                          <button 
                            onClick={() => handleViewDetails(order)}
                            className='btn-primary w-full flex items-center justify-center gap-2'
                          >
                            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                            </svg>
                            View Details
                          </button>
                          
                          {order.trackingNumber && (
                            <button 
                              onClick={() => handleTrackOrder(order.trackingNumber!)}
                              className='btn-secondary w-full flex items-center justify-center gap-2'
                            >
                              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                              </svg>
                              Track Order
                            </button>
                          )}
                          
                          {order.status === 'pending' && (
                            <button 
                              onClick={() => handleCancelOrder(order.id)}
                              className='w-full px-4 py-2 bg-red-500 text-white font-semibold rounded-lg hover:bg-red-600 transition flex items-center justify-center gap-2'
                            >
                              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                              </svg>
                              Cancel Order
                            </button>
                          )}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className='empty-state'>
                  <div className='empty-icon'>📦</div>
                  <h3 className='text-2xl font-bold text-gray-800 mb-2'>No Orders Found</h3>
                  <p className='text-gray-600 mb-6'>
                    {activeFilter === 'all' 
                      ? "You haven't placed any orders yet." 
                      : `No ${activeFilter} orders found.`}
                  </p>
                  <button 
                    onClick={() => navigate('/home')}
                    className='btn-primary'
                  >
                    Start Shopping
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Order Details Modal */}
        {showDetails && selectedOrder && (
          <div className='modal-overlay' onClick={() => setShowDetails(false)}>
            <div className='modal-content' onClick={(e) => e.stopPropagation()}>
              <div className='p-6'>
                {/* Modal Header */}
                <div className='flex items-center justify-between mb-6'>
                  <h2 className='text-2xl font-bold text-gray-800'>Order Details</h2>
                  <button 
                    onClick={() => setShowDetails(false)}
                    className='w-10 h-10 flex items-center justify-center rounded-full bg-gray-200 hover:bg-red-500 hover:text-white transition'
                  >
                    ✕
                  </button>
                </div>

                {/* Order Summary */}
                <div className='bg-gradient-to-r from-orange-50 to-orange-100 p-6 rounded-xl mb-6'>
                  <div className='flex items-center justify-between mb-4'>
                    <h3 className='text-xl font-bold text-gray-800'>{selectedOrder.id}</h3>
                    <span className={`status-badge ${getStatusColor(selectedOrder.status)}`}>
                      <span>{getStatusIcon(selectedOrder.status)}</span>
                      <span className='capitalize'>{selectedOrder.status}</span>
                    </span>
                  </div>
                  
                  <div className='grid grid-cols-2 gap-4 text-sm'>
                    <div>
                      <p className='text-gray-600 mb-1'>Order Date</p>
                      <p className='font-bold text-gray-800'>{new Date(selectedOrder.date).toLocaleDateString()}</p>
                    </div>
                    <div>
                      <p className='text-gray-600 mb-1'>Total Amount</p>
                      <p className='font-bold text-orange-600 text-lg'>${selectedOrder.total.toFixed(2)}</p>
                    </div>
                    <div>
                      <p className='text-gray-600 mb-1'>Shipping Address</p>
                      <p className='font-bold text-gray-800'>{selectedOrder.shippingAddress}</p>
                    </div>
                    {selectedOrder.trackingNumber && (
                      <div>
                        <p className='text-gray-600 mb-1'>Tracking Number</p>
                        <p className='font-bold text-gray-800'>{selectedOrder.trackingNumber}</p>
                      </div>
                    )}
                  </div>
                </div>

                {/* Order Items */}
                <div className='mb-6'>
                  <h3 className='text-lg font-bold text-gray-800 mb-4'>Order Items</h3>
                  <div className='space-y-3'>
                    {selectedOrder.items.map((item, index) => (
                      <div key={index} className='flex items-center gap-4 p-4 bg-gray-50 rounded-lg'>
                        <img src={item.image} alt={item.name} className='w-20 h-20 rounded-lg object-cover' />
                        <div className='flex-1'>
                          <h4 className='font-bold text-gray-800'>{item.name}</h4>
                          <p className='text-sm text-gray-600'>Quantity: {item.quantity}</p>
                          <p className='text-orange-600 font-bold'>${item.price.toFixed(2)}</p>
                        </div>
                        <div className='text-right'>
                          <p className='font-bold text-lg text-gray-800'>${(item.price * item.quantity).toFixed(2)}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Order Timeline */}
                <div className='mb-6'>
                  <h3 className='text-lg font-bold text-gray-800 mb-4'>Order Timeline</h3>
                  <div className='space-y-4'>
                    <div className='flex items-start gap-3'>
                      <div className='w-8 h-8 bg-green-500 rounded-full flex items-center justify-center text-white flex-shrink-0'>
                        ✓
                      </div>
                      <div>
                        <p className='font-bold text-gray-800'>Order Placed</p>
                        <p className='text-sm text-gray-600'>{new Date(selectedOrder.date).toLocaleString()}</p>
                      </div>
                    </div>
                    {selectedOrder.status !== 'pending' && (
                      <div className='flex items-start gap-3'>
                        <div className='w-8 h-8 bg-green-500 rounded-full flex items-center justify-center text-white flex-shrink-0'>
                          ✓
                        </div>
                        <div>
                          <p className='font-bold text-gray-800'>Order Confirmed</p>
                          <p className='text-sm text-gray-600'>Processing started</p>
                        </div>
                      </div>
                    )}
                    {(selectedOrder.status === 'shipped' || selectedOrder.status === 'delivered') && (
                      <div className='flex items-start gap-3'>
                        <div className='w-8 h-8 bg-green-500 rounded-full flex items-center justify-center text-white flex-shrink-0'>
                          ✓
                        </div>
                        <div>
                          <p className='font-bold text-gray-800'>Order Shipped</p>
                          <p className='text-sm text-gray-600'>Package on the way</p>
                        </div>
                      </div>
                    )}
                    {selectedOrder.status === 'delivered' && (
                      <div className='flex items-start gap-3'>
                        <div className='w-8 h-8 bg-green-500 rounded-full flex items-center justify-center text-white flex-shrink-0'>
                          ✓
                        </div>
                        <div>
                          <p className='font-bold text-gray-800'>Order Delivered</p>
                          <p className='text-sm text-gray-600'>Successfully delivered</p>
                        </div>
                      </div>
                    )}
                  </div>
                </div>

                {/* Actions */}
                <div className='flex gap-3'>
                  {selectedOrder.trackingNumber && (
                    <button 
                      onClick={() => handleTrackOrder(selectedOrder.trackingNumber!)}
                      className='btn-primary flex-1'
                    >
                      Track Package
                    </button>
                  )}
                  <button 
                    onClick={() => setShowDetails(false)}
                    className='btn-secondary'
                  >
                    Close
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </>
  );
};

export default Orders;