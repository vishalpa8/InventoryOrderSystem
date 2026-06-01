import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import { LayoutDashboard, Package, Users, ShoppingCart, Plus } from 'lucide-react';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:8000';

const api = axios.create({
  baseURL: API_URL,
});

const Dashboard = () => {
  const [stats, setStats] = useState({ products: 0, customers: 0, orders: 0 });

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const [p, c, o] = await Promise.all([
          api.get('/products/'),
          api.get('/customers/'),
          api.get('/orders/'),
        ]);
        setStats({
          products: p.data.length,
          customers: c.data.length,
          orders: o.data.length,
        });
      } catch (err) {
        console.error(err);
      }
    };
    fetchStats();
  }, []);

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-6">Dashboard</h1>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white p-6 rounded-lg shadow-md border-l-4 border-blue-500">
          <div className="flex items-center">
            <Package className="text-blue-500 mr-4" size={32} />
            <div>
              <p className="text-gray-500 text-sm uppercase font-semibold">Total Products</p>
              <p className="text-2xl font-bold">{stats.products}</p>
            </div>
          </div>
        </div>
        <div className="bg-white p-6 rounded-lg shadow-md border-l-4 border-green-500">
          <div className="flex items-center">
            <Users className="text-green-500 mr-4" size={32} />
            <div>
              <p className="text-gray-500 text-sm uppercase font-semibold">Total Customers</p>
              <p className="text-2xl font-bold">{stats.customers}</p>
            </div>
          </div>
        </div>
        <div className="bg-white p-6 rounded-lg shadow-md border-l-4 border-purple-500">
          <div className="flex items-center">
            <ShoppingCart className="text-purple-500 mr-4" size={32} />
            <div>
              <p className="text-gray-500 text-sm uppercase font-semibold">Total Orders</p>
              <p className="text-2xl font-bold">{stats.orders}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

const Products = () => {
  const [products, setProducts] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [formData, setFormData] = useState({ name: '', sku: '', price: 0, stock_quantity: 0 });

  const fetchProducts = async () => {
    const res = await api.get('/products/');
    setProducts(res.data);
  };

  useEffect(() => { fetchProducts(); }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await api.post('/products/', formData);
      setShowModal(false);
      fetchProducts();
    } catch (err) {
      alert(err.response?.data?.detail || "Error creating product");
    }
  };

  return (
    <div className="p-6">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold">Products</h1>
        <button onClick={() => setShowModal(true)} className="bg-blue-600 text-white px-4 py-2 rounded-md flex items-center">
          <Plus size={20} className="mr-2" /> Add Product
        </button>
      </div>

      <div className="bg-white shadow-md rounded-lg overflow-hidden">
        <table className="min-w-full divide-y divide-gray-200">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Name</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">SKU</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Price</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Stock</th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {products.map((p) => (
              <tr key={p.id}>
                <td className="px-6 py-4 whitespace-nowrap">{p.name}</td>
                <td className="px-6 py-4 whitespace-nowrap">{p.sku}</td>
                <td className="px-6 py-4 whitespace-nowrap">${p.price}</td>
                <td className="px-6 py-4 whitespace-nowrap">{p.stock_quantity}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {showModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4">
          <div className="bg-white p-6 rounded-lg w-full max-w-md">
            <h2 className="text-xl font-bold mb-4">New Product</h2>
            <form onSubmit={handleSubmit}>
              <div className="mb-4">
                <label className="block text-sm font-medium mb-1">Name</label>
                <input required type="text" className="w-full border rounded-md p-2" value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} />
              </div>
              <div className="mb-4">
                <label className="block text-sm font-medium mb-1">SKU</label>
                <input required type="text" className="w-full border rounded-md p-2" value={formData.sku} onChange={e => setFormData({...formData, sku: e.target.value})} />
              </div>
              <div className="grid grid-cols-2 gap-4 mb-4">
                <div>
                  <label className="block text-sm font-medium mb-1">Price</label>
                  <input required type="number" step="0.01" className="w-full border rounded-md p-2" value={formData.price} onChange={e => setFormData({...formData, price: parseFloat(e.target.value)})} />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1">Stock</label>
                  <input required type="number" className="w-full border rounded-md p-2" value={formData.stock_quantity} onChange={e => setFormData({...formData, stock_quantity: parseInt(e.target.value)})} />
                </div>
              </div>
              <div className="flex justify-end gap-2">
                <button type="button" onClick={() => setShowModal(false)} className="px-4 py-2 border rounded-md">Cancel</button>
                <button type="submit" className="px-4 py-2 bg-blue-600 text-white rounded-md">Create</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

const Customers = () => {
    const [customers, setCustomers] = useState([]);
    const [showModal, setShowModal] = useState(false);
    const [formData, setFormData] = useState({ name: '', email: '', phone: '' });
  
    const fetchCustomers = async () => {
      const res = await api.get('/customers/');
      setCustomers(res.data);
    };
  
    useEffect(() => { fetchCustomers(); }, []);
  
    const handleSubmit = async (e) => {
      e.preventDefault();
      try {
        await api.post('/customers/', formData);
        setShowModal(false);
        fetchCustomers();
      } catch (err) {
        alert(err.response?.data?.detail || "Error creating customer");
      }
    };
  
    return (
      <div className="p-6">
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-2xl font-bold">Customers</h1>
          <button onClick={() => setShowModal(true)} className="bg-green-600 text-white px-4 py-2 rounded-md flex items-center">
            <Plus size={20} className="mr-2" /> Add Customer
          </button>
        </div>
  
        <div className="bg-white shadow-md rounded-lg overflow-hidden">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Name</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Email</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Phone</th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {customers.map((c) => (
                <tr key={c.id}>
                  <td className="px-6 py-4 whitespace-nowrap">{c.name}</td>
                  <td className="px-6 py-4 whitespace-nowrap">{c.email}</td>
                  <td className="px-6 py-4 whitespace-nowrap">{c.phone}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
  
        {showModal && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4">
            <div className="bg-white p-6 rounded-lg w-full max-w-md">
              <h2 className="text-xl font-bold mb-4">New Customer</h2>
              <form onSubmit={handleSubmit}>
                <div className="mb-4">
                  <label className="block text-sm font-medium mb-1">Name</label>
                  <input required type="text" className="w-full border rounded-md p-2" value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} />
                </div>
                <div className="mb-4">
                  <label className="block text-sm font-medium mb-1">Email</label>
                  <input required type="email" className="w-full border rounded-md p-2" value={formData.email} onChange={e => setFormData({...formData, email: e.target.value})} />
                </div>
                <div className="mb-4">
                  <label className="block text-sm font-medium mb-1">Phone</label>
                  <input required type="text" className="w-full border rounded-md p-2" value={formData.phone} onChange={e => setFormData({...formData, phone: e.target.value})} />
                </div>
                <div className="flex justify-end gap-2">
                  <button type="button" onClick={() => setShowModal(false)} className="px-4 py-2 border rounded-md">Cancel</button>
                  <button type="submit" className="px-4 py-2 bg-green-600 text-white rounded-md">Create</button>
                </div>
              </form>
            </div>
          </div>
        )}
      </div>
    );
  };

const Orders = () => {
    const [orders, setOrders] = useState([]);
    const [customers, setCustomers] = useState([]);
    const [products, setProducts] = useState([]);
    const [showModal, setShowModal] = useState(false);
    const [formData, setFormData] = useState({ customer_id: '', items: [{ product_id: '', quantity: 1 }] });
  
    const fetchData = async () => {
      const [o, c, p] = await Promise.all([
        api.get('/orders/'),
        api.get('/customers/'),
        api.get('/products/'),
      ]);
      setOrders(o.data);
      setCustomers(c.data);
      setProducts(p.data);
    };
  
    useEffect(() => { fetchData(); }, []);
  
    const handleSubmit = async (e) => {
      e.preventDefault();
      try {
        await api.post('/orders/', formData);
        setShowModal(false);
        fetchData();
      } catch (err) {
        alert(err.response?.data?.detail || "Error creating order");
      }
    };
  
    return (
      <div className="p-6">
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-2xl font-bold">Orders</h1>
          <button onClick={() => setShowModal(true)} className="bg-purple-600 text-white px-4 py-2 rounded-md flex items-center">
            <Plus size={20} className="mr-2" /> New Order
          </button>
        </div>
  
        <div className="bg-white shadow-md rounded-lg overflow-hidden">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Date</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Customer</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Total</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {orders.map((o) => (
                <tr key={o.id}>
                  <td className="px-6 py-4 whitespace-nowrap">{new Date(o.created_at).toLocaleDateString()}</td>
                  <td className="px-6 py-4 whitespace-nowrap">{customers.find(c => c.id === o.customer_id)?.name || o.customer_id}</td>
                  <td className="px-6 py-4 whitespace-nowrap">${o.total_price}</td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className="px-2 py-1 text-xs font-semibold rounded-full bg-green-100 text-green-800">{o.status}</span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
  
        {showModal && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4">
            <div className="bg-white p-6 rounded-lg w-full max-w-md">
              <h2 className="text-xl font-bold mb-4">Place Order</h2>
              <form onSubmit={handleSubmit}>
                <div className="mb-4">
                  <label className="block text-sm font-medium mb-1">Customer</label>
                  <select required className="w-full border rounded-md p-2" value={formData.customer_id} onChange={e => setFormData({...formData, customer_id: e.target.value})}>
                    <option value="">Select Customer</option>
                    {customers.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
                  </select>
                </div>
                <div className="mb-4">
                  <label className="block text-sm font-medium mb-1">Items</label>
                  {formData.items.map((item, idx) => (
                    <div key={idx} className="flex gap-2 mb-2">
                      <select required className="flex-1 border rounded-md p-2" value={item.product_id} onChange={e => {
                        const newItems = [...formData.items];
                        newItems[idx].product_id = e.target.value;
                        setFormData({...formData, items: newItems});
                      }}>
                        <option value="">Product</option>
                        {products.map(p => <option key={p.id} value={p.id}>{p.name} (Stock: {p.stock_quantity})</option>)}
                      </select>
                      <input required type="number" min="1" className="w-20 border rounded-md p-2" value={item.quantity} onChange={e => {
                        const newItems = [...formData.items];
                        newItems[idx].quantity = parseInt(e.target.value);
                        setFormData({...formData, items: newItems});
                      }} />
                    </div>
                  ))}
                </div>
                <div className="flex justify-end gap-2">
                  <button type="button" onClick={() => setShowModal(false)} className="px-4 py-2 border rounded-md">Cancel</button>
                  <button type="submit" className="px-4 py-2 bg-purple-600 text-white rounded-md">Place Order</button>
                </div>
              </form>
            </div>
          </div>
        )}
      </div>
    );
  };

const App = () => {
  return (
    <Router>
      <div className="flex min-h-screen bg-gray-100">
        <div className="w-64 bg-gray-900 text-white">
          <div className="p-6 text-xl font-bold border-b border-gray-800">IMS System</div>
          <nav className="mt-6">
            <Link to="/" className="flex items-center px-6 py-3 hover:bg-gray-800">
              <LayoutDashboard className="mr-3" size={20} /> Dashboard
            </Link>
            <Link to="/products" className="flex items-center px-6 py-3 hover:bg-gray-800">
              <Package className="mr-3" size={20} /> Products
            </Link>
            <Link to="/customers" className="flex items-center px-6 py-3 hover:bg-gray-800">
              <Users className="mr-3" size={20} /> Customers
            </Link>
            <Link to="/orders" className="flex items-center px-6 py-3 hover:bg-gray-800">
              <ShoppingCart className="mr-3" size={20} /> Orders
            </Link>
          </nav>
        </div>
        <div className="flex-1">
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/products" element={<Products />} />
            <Route path="/customers" element={<Customers />} />
            <Route path="/orders" element={<Orders />} />
          </Routes>
        </div>
      </div>
    </Router>
  );
};

export default App;
