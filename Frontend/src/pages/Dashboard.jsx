import { useState, useEffect, useContext } from 'react';
import { AuthContext } from '../context/AuthContext';
import api from '../lib/axios';
import toast from 'react-hot-toast';
import { Package, Plus, LogOut, Edit2, Trash2, X, Users, ShieldAlert } from 'lucide-react';

export default function Dashboard() {
  const { user, logout } = useContext(AuthContext);
  const [products, setProducts] = useState([]);
  const [usersList, setUsersList] = useState([]);
  const [activeTab, setActiveTab] = useState('inventory');
  const [name, setName] = useState('');
  const [company, setCompany] = useState('');
  const [category, setCategory] = useState('');
  const [description, setDescription] = useState('');
  const [editingId, setEditingId] = useState(null);
  const [isFormOpen, setIsFormOpen] = useState(false);

  const [adminName, setAdminName] = useState('');
  const [adminEmail, setAdminEmail] = useState('');
  const [adminPassword, setAdminPassword] = useState('');
  const [isAdminFormOpen, setIsAdminFormOpen] = useState(false);

  const fetchProducts = async () => {
    try {
      const res = await api.get('/user/products');
      setProducts(res.data);
    } catch (err) {
      toast.error('Failed to load products');
    }
  };

  const fetchUsers = async () => {
    try {
      const res = await api.get('/user/admin/users');
      setUsersList(res.data);
    } catch (err) {
      toast.error('Failed to load users');
    }
  };

  useEffect(() => {
    fetchProducts();
    if (user?.role === 'admin') {
      fetchUsers();
    }
  }, [user]);

  const handleProductSubmit = async (e) => {
    e.preventDefault();
    const payload = { name, company, category, description };
    const action = editingId 
      ? api.put(`/user/update/${editingId}`, payload)
      : api.post('/user/add', payload);

    toast.promise(action, {
      loading: editingId ? 'Updating...' : 'Adding...',
      success: () => {
        fetchProducts();
        closeForm();
        return editingId ? 'Product updated successfully' : 'Product added successfully';
      },
      error: 'Failed to save product'
    });
  };

  const handleProductDelete = async (id) => {
    if(!window.confirm('Delete this product?')) return;
    toast.promise(api.delete(`/user/delete/${id}`), {
      loading: 'Deleting...',
      success: () => {
        fetchProducts();
        return 'Product deleted';
      },
      error: 'Failed to delete product'
    });
  };

  const handleAddAdmin = async (e) => {
    e.preventDefault();
    toast.promise(api.post('/user/admin/register', { name: adminName, email: adminEmail, password: adminPassword }), {
      loading: 'Creating admin...',
      success: () => {
        fetchUsers();
        setIsAdminFormOpen(false);
        setAdminName(''); setAdminEmail(''); setAdminPassword('');
        return 'Admin created successfully';
      },
      error: (err) => err.response?.data?.error || 'Failed to create admin'
    });
  };

  const handleUserDelete = async (id) => {
    if(!window.confirm('Delete this user account permanently?')) return;
    toast.promise(api.delete(`/user/admin/remove/${id}`), {
      loading: 'Deleting...',
      success: () => {
        fetchUsers();
        return 'User deleted';
      },
      error: 'Failed to delete user'
    });
  };

  const openEdit = (p) => {
    setEditingId(p._id); setName(p.name); setCompany(p.company); setCategory(p.category); setDescription(p.description); setIsFormOpen(true);
  };
  const closeForm = () => {
    setEditingId(null); setName(''); setCompany(''); setCategory(''); setDescription(''); setIsFormOpen(false);
  };

  return (
    <div className="min-h-screen bg-slate-50">
      <nav className="bg-white border-b border-gray-200 sticky top-0 z-10">
        <div className="max-w-6xl mx-auto px-4 h-16 flex justify-between items-center">
          <div className="flex items-center gap-6 text-indigo-600">
            <div className="flex gap-2 items-center">
              <Package size={24} />
              <h1 className="text-xl font-bold text-gray-900 hidden sm:block">PrimeDashboard</h1>
            </div>
            
            {user?.role === 'admin' && (
              <div className="flex gap-1 ml-4 border-l border-gray-200 pl-4">
                <button onClick={() => setActiveTab('inventory')} className={`px-3 py-1.5 rounded-md text-sm font-medium transition-colors ${activeTab === 'inventory' ? 'bg-indigo-50 text-indigo-700' : 'text-gray-500 hover:text-gray-900 duration-200'}`}>Inventory</button>
                <button onClick={() => setActiveTab('admin')} className={`px-3 py-1.5 rounded-md text-sm font-medium transition-colors ${activeTab === 'admin' ? 'bg-indigo-50 text-indigo-700' : 'text-gray-500 hover:text-gray-900 duration-200 flex items-center gap-1'}`}><ShieldAlert size={14}/> Admin Panel</button>
              </div>
            )}
          </div>
          <div className="flex items-center gap-4">
            <span className="text-sm font-medium text-gray-600 hidden sm:block">
              {user?.email} {user?.role === 'admin' && <span className="ml-2 text-xs bg-indigo-100 text-indigo-700 px-2 py-0.5 rounded-full">ADMIN</span>}
            </span>
            <button 
              onClick={logout} 
              className="flex items-center gap-2 text-gray-500 hover:text-red-600 hover:bg-red-50 px-3 py-1.5 rounded-lg transition-colors text-sm font-medium"
            >
              <LogOut size={16} />
              Logout
            </button>
          </div>
        </div>
      </nav>

      <main className="max-w-6xl mx-auto p-4 sm:p-6 lg:p-8 mt-4">
        
        {activeTab === 'inventory' ? (
          <>
            <div className="flex justify-between items-end mb-6">
              <div>
                <h2 className="text-2xl font-bold text-gray-900 tracking-tight">Your Products</h2>
                <p className="text-gray-500 text-sm mt-1">Manage all your items ({products.length})</p>
              </div>
              {!isFormOpen && (
                <button 
                  onClick={() => setIsFormOpen(true)}
                  className="bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded-lg text-sm font-medium shadow-sm transition-colors flex items-center gap-2"
                >
                  <Plus size={18} /> Add Product
                </button>
              )}
            </div>

            {isFormOpen && (
              <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 mb-8 animate-in fade-in slide-in-from-top-4 duration-300">
                <div className="flex justify-between items-center mb-5">
                  <h2 className="text-lg font-bold text-gray-900">{editingId ? 'Edit Product' : 'Create New Product'}</h2>
                  <button onClick={closeForm} className="text-gray-400 hover:text-gray-600"><X size={20} /></button>
                </div>
                <form onSubmit={handleProductSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Name</label>
                    <input type="text" value={name} onChange={e => setName(e.target.value)} required className="w-full border border-gray-300 px-3 py-2 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:outline-none" />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Company</label>
                      <input type="text" value={company} onChange={e => setCompany(e.target.value)} className="w-full border border-gray-300 px-3 py-2 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:outline-none" />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Category</label>
                      <input type="text" value={category} onChange={e => setCategory(e.target.value)} className="w-full border border-gray-300 px-3 py-2 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:outline-none" />
                    </div>
                  </div>
                  <div className="md:col-span-2">
                    <label className="block text-sm font-medium text-gray-700 mb-1">Description</label>
                    <textarea rows="3" value={description} onChange={e => setDescription(e.target.value)} className="w-full border border-gray-300 px-3 py-2 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:outline-none resize-none"/>
                  </div>
                  <div className="md:col-span-2 flex justify-end gap-3 mt-2">
                    <button type="submit" className="bg-indigo-600 text-white px-5 py-2 rounded-lg hover:bg-indigo-700 shadow-sm font-medium text-sm transition-colors">
                      {editingId ? 'Save Changes' : 'Create Product'}
                    </button>
                  </div>
                </form>
              </div>
            )}

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {products.map(product => (
                <div key={product._id} className="bg-white p-5 rounded-xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow group flex flex-col h-full">
                  <div className="flex justify-between items-start mb-3">
                    <span className="text-[10px] font-bold tracking-wider bg-indigo-50 text-indigo-600 px-2.5 py-1 rounded-md uppercase">{product.category || 'Uncategorized'}</span>
                    <div className="flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                      <button onClick={() => openEdit(product)} className="text-gray-400 hover:text-indigo-600 p-1.5 rounded"><Edit2 size={14} /></button>
                      <button onClick={() => handleProductDelete(product._id)} className="text-gray-400 hover:text-red-600 p-1.5 rounded"><Trash2 size={14} /></button>
                    </div>
                  </div>
                  <h3 className="text-lg font-bold text-gray-900 leading-tight">{product.name}</h3>
                  <p className="text-xs font-medium text-gray-500 mb-3 mt-1">{product.company || 'Unknown Brand'}</p>
                  <p className="text-sm text-gray-600 flex-grow">{product.description}</p>
                </div>
              ))}
            </div>
          </>
        ) : (
          <>
            <div className="flex justify-between items-end mb-6">
              <div>
                <h2 className="text-2xl font-bold text-gray-900 tracking-tight">System Users</h2>
                <p className="text-gray-500 text-sm mt-1">Manage system accounts and internal permissions ({usersList.length})</p>
              </div>
              {!isAdminFormOpen && (
                <button 
                  onClick={() => setIsAdminFormOpen(true)}
                  className="bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded-lg text-sm font-medium shadow-sm transition-colors flex items-center gap-2"
                >
                  <Users size={18} /> Add New Admin
                </button>
              )}
            </div>

            {isAdminFormOpen && (
               <div className="bg-white p-6 rounded-xl shadow-sm border border-indigo-100 mb-8 max-w-xl animate-in fade-in">
                 <div className="flex justify-between items-center mb-5">
                   <h2 className="text-lg font-bold text-gray-900 flex gap-2 items-center"><ShieldAlert size={18} className="text-indigo-600"/> Create Admin Privileges</h2>
                   <button onClick={() => setIsAdminFormOpen(false)} className="text-gray-400 hover:text-gray-600"><X size={20} /></button>
                 </div>
                 <form onSubmit={handleAddAdmin} className="space-y-4">
                   <input type="text" value={adminName} onChange={e=>setAdminName(e.target.value)} required placeholder="Priya Patel" className="w-full border border-gray-300 px-3 py-2 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:outline-none" />
                   <input type="email" value={adminEmail} onChange={e=>setAdminEmail(e.target.value)} required placeholder="priya.admin@techcorp.in" className="w-full border border-gray-300 px-3 py-2 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:outline-none" />
                   <input type="password" value={adminPassword} onChange={e=>setAdminPassword(e.target.value)} required placeholder="Secure Password" className="w-full border border-gray-300 px-3 py-2 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:outline-none" />
                   <button type="submit" className="w-full bg-indigo-600 text-white px-5 py-2.5 rounded-lg hover:bg-indigo-700 shadow-sm font-medium text-sm transition-colors mt-2">
                      Grant Admin Access
                   </button>
                 </form>
               </div>
            )}

            <div className="bg-white shadow-sm rounded-xl overflow-hidden border border-gray-100">
              <table className="min-w-full divide-y divide-gray-200">
                <thead className="bg-gray-50">
                  <tr>
                    <th scope="col" className="px-6 py-3 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">Name</th>
                    <th scope="col" className="px-6 py-3 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">Contact</th>
                    <th scope="col" className="px-6 py-3 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">Role</th>
                    <th scope="col" className="px-6 py-3 text-right text-xs font-semibold text-gray-500 uppercase tracking-wider">Action</th>
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-gray-200">
                  {usersList.map((u) => (
                    <tr key={u._id} className="hover:bg-gray-50 transition-colors">
                      <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">{u.name}</td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{u.email}</td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${u.role === 'admin' ? 'bg-indigo-100 text-indigo-800' : 'bg-gray-100 text-gray-800'}`}>
                          {u.role}
                        </span>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                        <button onClick={() => handleUserDelete(u._id)} disabled={u._id === user.id} className="text-red-500 hover:text-red-700 disabled:opacity-30 disabled:cursor-not-allowed">Remove</button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </>
        )}

      </main>
    </div>
  );
}
