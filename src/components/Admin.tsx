import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

interface Product {
  id: number;
  name: string;
  price: number;
  category: string;
  stock: number;
  image: string;
  description: string;
}

interface User {
  id: number;
  name: string;
  email: string;
  role: string;
  joinDate: string;
  status: 'active' | 'inactive';
}

const Admin = () => {
  const navigate = useNavigate();
  const { user, logout } = useAuth();
  const [activeTab, setActiveTab] = useState<'products' | 'users'>('products');
  const [showAddProduct, setShowAddProduct] = useState(false);
  const [showAddUser, setShowAddUser] = useState(false);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);
  const [editingUser, setEditingUser] = useState<User | null>(null);

  // Fonction de déconnexion
  const handleLogout = () => {
    if (window.confirm('Are you sure you want to logout?')) {
      logout();
      navigate('/');
    }
  };

  // Sample data
  const [products, setProducts] = useState<Product[]>([
    {
      id: 1,
      name: 'Gaming Laptop',
      price: 1299.99,
      category: 'Technology',
      stock: 15,
      image: 'https://via.placeholder.com/100',
      description: 'High-performance gaming laptop'
    },
    {
      id: 2,
      name: 'Wireless Mouse',
      price: 29.99,
      category: 'Informatic',
      stock: 50,
      image: 'https://via.placeholder.com/100',
      description: 'Ergonomic wireless mouse'
    },
    {
      id: 3,
      name: 'Running Shoes',
      price: 89.99,
      category: 'Sports',
      stock: 30,
      image: 'https://via.placeholder.com/100',
      description: 'Professional running shoes'
    },
  ]);

  const [users, setUsers] = useState<User[]>([
    {
      id: 1,
      name: 'Aziz Zairi',
      email: 'aziz@ridex.com',
      role: 'Admin',
      joinDate: '2024-01-15',
      status: 'active'
    },
    {
      id: 2,
      name: 'John Doe',
      email: 'john@example.com',
      role: 'User',
      joinDate: '2024-02-20',
      status: 'active'
    },
    {
      id: 3,
      name: 'Jane Smith',
      email: 'jane@example.com',
      role: 'User',
      joinDate: '2024-03-10',
      status: 'inactive'
    },
  ]);

  // Product form state
  const [productForm, setProductForm] = useState<Omit<Product, 'id'>>({
    name: '',
    price: 0,
    category: 'Technology',
    stock: 0,
    image: '',
    description: ''
  });

  // User form state
  const [userForm, setUserForm] = useState<Omit<User, 'id'>>({
    name: '',
    email: '',
    role: 'User',
    joinDate: new Date().toISOString().split('T')[0],
    status: 'active'
  });

  // Product CRUD operations
  const handleAddProduct = () => {
    const newProduct = {
      ...productForm,
      id: products.length > 0 ? Math.max(...products.map(p => p.id)) + 1 : 1
    };
    setProducts([...products, newProduct]);
    setShowAddProduct(false);
    resetProductForm();
  };

  const handleUpdateProduct = () => {
    if (editingProduct) {
      setProducts(products.map(p => p.id === editingProduct.id ? { ...productForm, id: editingProduct.id } : p));
      setEditingProduct(null);
      setShowAddProduct(false);
      resetProductForm();
    }
  };

  const handleDeleteProduct = (id: number) => {
    if (window.confirm('Are you sure you want to delete this product?')) {
      setProducts(products.filter(p => p.id !== id));
    }
  };

  const startEditProduct = (product: Product) => {
    setEditingProduct(product);
    setProductForm(product);
    setShowAddProduct(true);
  };

  const resetProductForm = () => {
    setProductForm({
      name: '',
      price: 0,
      category: 'Technology',
      stock: 0,
      image: '',
      description: ''
    });
  };

  // User CRUD operations
  const handleAddUser = () => {
    const newUser = {
      ...userForm,
      id: users.length > 0 ? Math.max(...users.map(u => u.id)) + 1 : 1
    };
    setUsers([...users, newUser]);
    setShowAddUser(false);
    resetUserForm();
  };

  const handleUpdateUser = () => {
    if (editingUser) {
      setUsers(users.map(u => u.id === editingUser.id ? { ...userForm, id: editingUser.id } : u));
      setEditingUser(null);
      setShowAddUser(false);
      resetUserForm();
    }
  };

  const handleDeleteUser = (id: number) => {
    if (window.confirm('Are you sure you want to delete this user?')) {
      setUsers(users.filter(u => u.id !== id));
    }
  };

  const startEditUser = (user: User) => {
    setEditingUser(user);
    setUserForm(user);
    setShowAddUser(true);
  };

  const resetUserForm = () => {
    setUserForm({
      name: '',
      email: '',
      role: 'User',
      joinDate: new Date().toISOString().split('T')[0],
      status: 'active'
    });
  };

  return (
    <>
      {/* CSS Styles */}
      <style>{`
        .admin-container {
          min-height: 100vh;
          background: linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%);
          padding: 2rem;
          padding-top: 2rem;
        }

        .admin-header {
          background: white;
          border-radius: 20px;
          box-shadow: 0 5px 20px rgba(0, 0, 0, 0.1);
          padding: 1.5rem 2rem;
          margin-bottom: 2rem;
          display: flex;
          justify-content: space-between;
          align-items: center;
          flex-wrap: wrap;
          gap: 1rem;
        }

        .admin-card {
          background: white;
          border-radius: 20px;
          box-shadow: 0 10px 40px rgba(0, 0, 0, 0.1);
          overflow: hidden;
        }

        .tab-button {
          padding: 1rem 2rem;
          font-weight: 600;
          transition: all 0.3s ease;
          border-bottom: 3px solid transparent;
        }

        .tab-button.active {
          color: #ea580c;
          border-bottom-color: #ea580c;
          background: rgba(234, 88, 12, 0.05);
        }

        .tab-button:hover {
          background: rgba(234, 88, 12, 0.05);
        }

        .btn-logout {
          background: linear-gradient(135deg, #ef4444, #dc2626);
          color: white;
          padding: 0.75rem 1.5rem;
          border-radius: 12px;
          font-weight: 600;
          transition: all 0.3s ease;
          border: none;
          cursor: pointer;
          display: flex;
          align-items: center;
          gap: 0.5rem;
        }

        .btn-logout:hover {
          transform: translateY(-2px);
          box-shadow: 0 10px 20px rgba(239, 68, 68, 0.3);
        }

        .btn-home {
          background: linear-gradient(135deg, #6366f1, #4f46e5);
          color: white;
          padding: 0.75rem 1.5rem;
          border-radius: 12px;
          font-weight: 600;
          transition: all 0.3s ease;
          border: none;
          cursor: pointer;
          display: flex;
          align-items: center;
          gap: 0.5rem;
          text-decoration: none;
        }

        .btn-home:hover {
          transform: translateY(-2px);
          box-shadow: 0 10px 20px rgba(99, 102, 241, 0.3);
        }

        .user-info {
          display: flex;
          align-items: center;
          gap: 1rem;
        }

        .user-avatar {
          width: 50px;
          height: 50px;
          border-radius: 50%;
          background: linear-gradient(135deg, #ea580c, #f97316);
          display: flex;
          align-items: center;
          justify-content: center;
          color: white;
          font-weight: bold;
          font-size: 1.25rem;
          box-shadow: 0 4px 10px rgba(234, 88, 12, 0.3);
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
          max-width: 600px;
          width: 100%;
          max-height: 90vh;
          overflow-y: auto;
          animation: slideUp 0.3s ease;
        }

        @keyframes slideUp {
          from {
            transform: translateY(50px);
            opacity: 0;
          }
          to {
            transform: translateY(0);
            opacity: 1;
          }
        }

        .input-field {
          width: 100%;
          padding: 0.75rem 1rem;
          border: 2px solid #e5e7eb;
          border-radius: 12px;
          transition: all 0.3s ease;
        }

        .input-field:focus {
          outline: none;
          border-color: #ea580c;
          box-shadow: 0 0 0 3px rgba(234, 88, 12, 0.1);
        }

        .btn-primary {
          background: linear-gradient(135deg, #ea580c, #f97316);
          color: white;
          padding: 0.75rem 1.5rem;
          border-radius: 12px;
          font-weight: 600;
          transition: all 0.3s ease;
          border: none;
          cursor: pointer;
        }

        .btn-primary:hover {
          transform: translateY(-2px);
          box-shadow: 0 10px 20px rgba(234, 88, 12, 0.3);
        }

        .btn-secondary {
          background: #6b7280;
          color: white;
          padding: 0.75rem 1.5rem;
          border-radius: 12px;
          font-weight: 600;
          transition: all 0.3s ease;
          border: none;
          cursor: pointer;
        }

        .btn-secondary:hover {
          background: #4b5563;
        }

        .action-btn {
          padding: 0.5rem 1rem;
          border-radius: 8px;
          font-weight: 500;
          transition: all 0.3s ease;
          border: none;
          cursor: pointer;
        }

        .btn-edit {
          background: #3b82f6;
          color: white;
        }

        .btn-edit:hover {
          background: #2563eb;
          transform: scale(1.05);
        }

        .btn-delete {
          background: #ef4444;
          color: white;
        }

        .btn-delete:hover {
          background: #dc2626;
          transform: scale(1.05);
        }

        .table-row {
          transition: all 0.3s ease;
        }

        .table-row:hover {
          background: rgba(234, 88, 12, 0.05);
          transform: scale(1.01);
        }

        .badge {
          padding: 0.25rem 0.75rem;
          border-radius: 9999px;
          font-size: 0.75rem;
          font-weight: 600;
        }

        .badge-active {
          background: #dcfce7;
          color: #16a34a;
        }

        .badge-inactive {
          background: #fee2e2;
          color: #dc2626;
        }

        .scrollbar-custom::-webkit-scrollbar {
          width: 8px;
        }

        .scrollbar-custom::-webkit-scrollbar-track {
          background: #f1f1f1;
          border-radius: 10px;
        }

        .scrollbar-custom::-webkit-scrollbar-thumb {
          background: #ea580c;
          border-radius: 10px;
        }

        .scrollbar-custom::-webkit-scrollbar-thumb:hover {
          background: #c2410c;
        }

        @media (max-width: 768px) {
          .admin-header {
            flex-direction: column;
            align-items: stretch;
          }
          
          .user-info {
            justify-content: center;
          }
        }
      `}</style>

      <div className='admin-container'>
        <div className='max-w-7xl mx-auto'>
          
          {/* Header avec info utilisateur et boutons */}
          <div className='admin-header'>
            <div className='flex items-center gap-4 flex-wrap'>
              <div className='user-info'>
                <div className='user-avatar'>
                  {user?.name?.charAt(0) || 'A'}
                </div>
                <div>
                  <h3 className='font-bold text-lg text-gray-800'>{user?.name || 'Admin'}</h3>
                  <p className='text-sm text-gray-600'>{user?.email || 'admin@ridex.com'}</p>
                  <span className='inline-block mt-1 px-3 py-1 bg-purple-100 text-purple-700 text-xs font-semibold rounded-full'>
                    👑 {user?.role || 'Admin'}
                  </span>
                </div>
              </div>
            </div>

            <div className='flex items-center gap-3 flex-wrap'>
              {/* Bouton Home */}
              <Link to="/home" className='btn-home'>
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
                </svg>
                Home
              </Link>

              {/* Bouton Logout */}
              <button onClick={handleLogout} className='btn-logout'>
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
                </svg>
                Logout
              </button>
            </div>
          </div>

          {/* Title */}
          <div className='mb-6'>
            <h1 className='text-4xl font-bold text-gray-800 mb-2'>Admin Dashboard</h1>
            <p className='text-gray-600'>Manage your products and users efficiently</p>
          </div>

          {/* Main Card */}
          <div className='admin-card'>
            
            {/* Tabs */}
            <div className='flex border-b border-gray-200'>
              <button
                onClick={() => setActiveTab('products')}
                className={`tab-button flex items-center gap-2 ${activeTab === 'products' ? 'active' : 'text-gray-600'}`}
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
                </svg>
                Products ({products.length})
              </button>
              <button
                onClick={() => setActiveTab('users')}
                className={`tab-button flex items-center gap-2 ${activeTab === 'users' ? 'active' : 'text-gray-600'}`}
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
                </svg>
                Users ({users.length})
              </button>
            </div>

            {/* Content */}
            <div className='p-6'>
              
              {/* Products Tab */}
              {activeTab === 'products' && (
                <div>
                  <div className='flex justify-between items-center mb-6'>
                    <h2 className='text-2xl font-bold text-gray-800'>Products Management</h2>
                    <button
                      onClick={() => {
                        setShowAddProduct(true);
                        setEditingProduct(null);
                        resetProductForm();
                      }}
                      className='btn-primary flex items-center gap-2'
                    >
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                      </svg>
                      Add Product
                    </button>
                  </div>

                  <div className='overflow-x-auto'>
                    <table className='w-full'>
                      <thead className='bg-gray-50'>
                        <tr>
                          <th className='px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider'>Product</th>
                          <th className='px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider'>Category</th>
                          <th className='px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider'>Price</th>
                          <th className='px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider'>Stock</th>
                          <th className='px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider'>Actions</th>
                        </tr>
                      </thead>
                      <tbody className='divide-y divide-gray-200'>
                        {products.map((product) => (
                          <tr key={product.id} className='table-row'>
                            <td className='px-6 py-4'>
                              <div className='flex items-center gap-3'>
                                <img src={product.image} alt={product.name} className='w-12 h-12 rounded-lg object-cover' />
                                <div>
                                  <div className='font-semibold text-gray-800'>{product.name}</div>
                                  <div className='text-sm text-gray-500'>{product.description}</div>
                                </div>
                              </div>
                            </td>
                            <td className='px-6 py-4 text-gray-600'>{product.category}</td>
                            <td className='px-6 py-4 font-semibold text-orange-600'>${product.price.toFixed(2)}</td>
                            <td className='px-6 py-4'>
                              <span className={`badge ${product.stock > 20 ? 'badge-active' : product.stock > 0 ? 'bg-yellow-100 text-yellow-700' : 'badge-inactive'}`}>
                                {product.stock} units
                              </span>
                            </td>
                            <td className='px-6 py-4'>
                              <div className='flex gap-2'>
                                <button onClick={() => startEditProduct(product)} className='action-btn btn-edit'>
                                  Edit
                                </button>
                                <button onClick={() => handleDeleteProduct(product.id)} className='action-btn btn-delete'>
                                  Delete
                                </button>
                              </div>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}

              {/* Users Tab */}
              {activeTab === 'users' && (
                <div>
                  <div className='flex justify-between items-center mb-6'>
                    <h2 className='text-2xl font-bold text-gray-800'>Users Management</h2>
                    <button
                      onClick={() => {
                        setShowAddUser(true);
                        setEditingUser(null);
                        resetUserForm();
                      }}
                      className='btn-primary flex items-center gap-2'
                    >
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                      </svg>
                      Add User
                    </button>
                  </div>

                  <div className='overflow-x-auto'>
                    <table className='w-full'>
                      <thead className='bg-gray-50'>
                        <tr>
                          <th className='px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider'>User</th>
                          <th className='px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider'>Role</th>
                          <th className='px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider'>Join Date</th>
                          <th className='px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider'>Status</th>
                          <th className='px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider'>Actions</th>
                        </tr>
                      </thead>
                      <tbody className='divide-y divide-gray-200'>
                        {users.map((user) => (
                          <tr key={user.id} className='table-row'>
                            <td className='px-6 py-4'>
                              <div className='flex items-center gap-3'>
                                <div className='w-10 h-10 bg-gradient-to-br from-orange-500 to-pink-500 rounded-full flex items-center justify-center text-white font-bold'>
                                  {user.name.charAt(0)}
                                </div>
                                <div>
                                  <div className='font-semibold text-gray-800'>{user.name}</div>
                                  <div className='text-sm text-gray-500'>{user.email}</div>
                                </div>
                              </div>
                            </td>
                            <td className='px-6 py-4'>
                              <span className={`badge ${user.role === 'Admin' ? 'bg-purple-100 text-purple-700' : 'bg-blue-100 text-blue-700'}`}>
                                {user.role}
                              </span>
                            </td>
                            <td className='px-6 py-4 text-gray-600'>{user.joinDate}</td>
                            <td className='px-6 py-4'>
                              <span className={`badge ${user.status === 'active' ? 'badge-active' : 'badge-inactive'}`}>
                                {user.status}
                              </span>
                            </td>
                            <td className='px-6 py-4'>
                              <div className='flex gap-2'>
                                <button onClick={() => startEditUser(user)} className='action-btn btn-edit'>
                                  Edit
                                </button>
                                <button onClick={() => handleDeleteUser(user.id)} className='action-btn btn-delete'>
                                  Delete
                                </button>
                              </div>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Modals restent identiques... */}
        {showAddProduct && (
          <div className='modal-overlay' onClick={() => { setShowAddProduct(false); setEditingProduct(null); resetProductForm(); }}>
            <div className='modal-content scrollbar-custom' onClick={(e) => e.stopPropagation()}>
              <div className='p-6'>
                <h3 className='text-2xl font-bold text-gray-800 mb-6'>
                  {editingProduct ? 'Edit Product' : 'Add New Product'}
                </h3>
                
                <div className='space-y-4'>
                  <div>
                    <label className='block text-sm font-semibold text-gray-700 mb-2'>Product Name</label>
                    <input
                      type='text'
                      value={productForm.name}
                      onChange={(e) => setProductForm({ ...productForm, name: e.target.value })}
                      className='input-field'
                      placeholder='Enter product name'
                    />
                  </div>

                  <div className='grid grid-cols-2 gap-4'>
                    <div>
                      <label className='block text-sm font-semibold text-gray-700 mb-2'>Price ($)</label>
                      <input
                        type='number'
                        step='0.01'
                        value={productForm.price}
                        onChange={(e) => setProductForm({ ...productForm, price: parseFloat(e.target.value) })}
                        className='input-field'
                        placeholder='0.00'
                      />
                    </div>
                    <div>
                      <label className='block text-sm font-semibold text-gray-700 mb-2'>Stock</label>
                      <input
                        type='number'
                        value={productForm.stock}
                        onChange={(e) => setProductForm({ ...productForm, stock: parseInt(e.target.value) })}
                        className='input-field'
                        placeholder='0'
                      />
                    </div>
                  </div>

                  <div>
                    <label className='block text-sm font-semibold text-gray-700 mb-2'>Category</label>
                    <select
                      value={productForm.category}
                      onChange={(e) => setProductForm({ ...productForm, category: e.target.value })}
                      className='input-field'
                    >
                      <option value='Technology'>Technology</option>
                      <option value='Informatic'>Informatic</option>
                      <option value='Sports'>Sports</option>
                      <option value='Games'>Video Games</option>
                    </select>
                  </div>

                  <div>
                    <label className='block text-sm font-semibold text-gray-700 mb-2'>Image URL</label>
                    <input
                      type='text'
                      value={productForm.image}
                      onChange={(e) => setProductForm({ ...productForm, image: e.target.value })}
                      className='input-field'
                      placeholder='https://example.com/image.jpg'
                    />
                  </div>

                  <div>
                    <label className='block text-sm font-semibold text-gray-700 mb-2'>Description</label>
                    <textarea
                      value={productForm.description}
                      onChange={(e) => setProductForm({ ...productForm, description: e.target.value })}
                      className='input-field'
                      rows={3}
                      placeholder='Enter product description'
                    />
                  </div>
                </div>

                <div className='flex gap-3 mt-6'>
                  <button
                    onClick={editingProduct ? handleUpdateProduct : handleAddProduct}
                    className='btn-primary flex-1'
                  >
                    {editingProduct ? 'Update Product' : 'Add Product'}
                  </button>
                  <button
                    onClick={() => { setShowAddProduct(false); setEditingProduct(null); resetProductForm(); }}
                    className='btn-secondary'
                  >
                    Cancel
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}

        {showAddUser && (
          <div className='modal-overlay' onClick={() => { setShowAddUser(false); setEditingUser(null); resetUserForm(); }}>
            <div className='modal-content scrollbar-custom' onClick={(e) => e.stopPropagation()}>
              <div className='p-6'>
                <h3 className='text-2xl font-bold text-gray-800 mb-6'>
                  {editingUser ? 'Edit User' : 'Add New User'}
                </h3>
                
                <div className='space-y-4'>
                  <div>
                    <label className='block text-sm font-semibold text-gray-700 mb-2'>Full Name</label>
                    <input
                      type='text'
                      value={userForm.name}
                      onChange={(e) => setUserForm({ ...userForm, name: e.target.value })}
                      className='input-field'
                      placeholder='Enter full name'
                    />
                  </div>

                  <div>
                    <label className='block text-sm font-semibold text-gray-700 mb-2'>Email</label>
                    <input
                      type='email'
                      value={userForm.email}
                      onChange={(e) => setUserForm({ ...userForm, email: e.target.value })}
                      className='input-field'
                      placeholder='user@example.com'
                    />
                  </div>

                  <div className='grid grid-cols-2 gap-4'>
                    <div>
                      <label className='block text-sm font-semibold text-gray-700 mb-2'>Role</label>
                      <select
                        value={userForm.role}
                        onChange={(e) => setUserForm({ ...userForm, role: e.target.value })}
                        className='input-field'
                      >
                        <option value='User'>User</option>
                        <option value='Admin'>Admin</option>
                      </select>
                    </div>
                    <div>
                      <label className='block text-sm font-semibold text-gray-700 mb-2'>Status</label>
                      <select
                        value={userForm.status}
                        onChange={(e) => setUserForm({ ...userForm, status: e.target.value as 'active' | 'inactive' })}
                        className='input-field'
                      >
                        <option value='active'>Active</option>
                        <option value='inactive'>Inactive</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className='block text-sm font-semibold text-gray-700 mb-2'>Join Date</label>
                    <input
                      type='date'
                      value={userForm.joinDate}
                      onChange={(e) => setUserForm({ ...userForm, joinDate: e.target.value })}
                      className='input-field'
                    />
                  </div>
                </div>

                <div className='flex gap-3 mt-6'>
                  <button
                    onClick={editingUser ? handleUpdateUser : handleAddUser}
                    className='btn-primary flex-1'
                  >
                    {editingUser ? 'Update User' : 'Add User'}
                  </button>
                  <button
                    onClick={() => { setShowAddUser(false); setEditingUser(null); resetUserForm(); }}
                    className='btn-secondary'
                  >
                    Cancel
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

export default Admin;