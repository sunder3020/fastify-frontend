import { useState, useEffect } from 'react';
import { BrowserRouter, Routes, Route, Link, Navigate, useNavigate } from 'react-router-dom';
import Swal from 'sweetalert2';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000/api/users';

// --- REUSABLE SWEETALERT TOAST HELPER ---
const showToast = (icon, title) => {
  Swal.fire({
    toast: true,
    position: 'top-end',
    icon, // 'success' | 'error' | 'warning' | 'info'
    title,
    showConfirmButton: false,
    timer: 3000,
    timerProgressBar: true,
  });
};

// --- 1. NAVBAR COMPONENT ---
function Navbar({ currentUser, onLogout }) {
  return (
    <nav className="bg-white border-b border-slate-200 px-6 py-4 flex justify-between items-center shadow-sm">
      <Link to="/" className="text-xl font-bold text-indigo-600">
        FastifyAdmin
      </Link>

      <div className="flex items-center gap-4">
        {currentUser ? (
          <>
            <span className="text-sm text-slate-700">
              Hi, <strong>{currentUser.name}</strong>{' '}
              <span className="text-xs px-2 py-0.5 rounded-full bg-indigo-100 text-indigo-700 font-medium">
                {currentUser.role}
              </span>
            </span>
            <button
              onClick={onLogout}
              className="text-xs bg-red-500 hover:bg-red-600 text-white px-3 py-1.5 rounded-md font-medium transition cursor-pointer"
            >
              Logout
            </button>
          </>
        ) : (
          <>
            <Link to="/login" className="text-sm font-medium text-slate-600 hover:text-indigo-600">
              Sign In
            </Link>
            <Link
              to="/signup"
              className="text-sm font-medium bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded-lg transition"
            >
              Sign Up
            </Link>
          </>
        )}
      </div>
    </nav>
  );
}

// --- 2. LOGIN PAGE (/login) ---
function LoginPage({ onLoginSuccess }) {
  const [formData, setFormData] = useState({ email: '', password: '' });
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await fetch(`${API_URL}/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });
      const result = await res.json();

      if (result.success) {
        onLoginSuccess(result.token, result.user);
        showToast('success', `Welcome back, ${result.user.name}!`);
        navigate('/');
      } else {
        showToast('error', result.message || 'Galat Email ya Password');
      }
    } catch {
      showToast('error', 'Server se connect nahi ho pa raha');
    }
  };

  return (
    <div className="max-w-md mx-auto mt-16 bg-white p-8 rounded-xl shadow-sm border border-slate-200">
      <h2 className="text-2xl font-bold text-slate-800 mb-6">Sign In</h2>
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-xs font-semibold text-slate-600 mb-1">Email</label>
          <input
            type="email"
            required
            value={formData.email}
            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
            className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
          />
        </div>
        <div>
          <label className="block text-xs font-semibold text-slate-600 mb-1">Password</label>
          <input
            type="password"
            required
            value={formData.password}
            onChange={(e) => setFormData({ ...formData, password: e.target.value })}
            className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
          />
        </div>
        <button
          type="submit"
          className="w-full py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white font-medium text-sm rounded-lg cursor-pointer transition"
        >
          Sign In
        </button>
      </form>
      <p className="text-xs text-slate-500 mt-4 text-center">
        Account nahi hai?{' '}
        <Link to="/signup" className="text-indigo-600 font-semibold">
          Sign Up karein
        </Link>
      </p>
    </div>
  );
}

// --- 3. SIGNUP PAGE (/signup) ---
function SignupPage() {
  const [formData, setFormData] = useState({ name: '', email: '', password: '', role: 'User' });
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await fetch(`${API_URL}/signup`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });
      const result = await res.json();

      if (result.success) {
        Swal.fire({
          icon: 'success',
          title: 'Account Created!',
          text: 'Registration successful. Ab aap Sign In kar sakte hain.',
          confirmButtonColor: '#4f46e5',
        });
        navigate('/login');
      } else {
        showToast('error', result.message || 'Registration fail ho gayi');
      }
    } catch {
      showToast('error', 'Server se connect nahi ho pa raha');
    }
  };

  return (
    <div className="max-w-md mx-auto mt-16 bg-white p-8 rounded-xl shadow-sm border border-slate-200">
      <h2 className="text-2xl font-bold text-slate-800 mb-6">Create Account</h2>
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-xs font-semibold text-slate-600 mb-1">Full Name</label>
          <input
            type="text"
            required
            value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
          />
        </div>
        <div>
          <label className="block text-xs font-semibold text-slate-600 mb-1">Email</label>
          <input
            type="email"
            required
            value={formData.email}
            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
            className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
          />
        </div>
        <div>
          <label className="block text-xs font-semibold text-slate-600 mb-1">Password</label>
          <input
            type="password"
            required
            value={formData.password}
            onChange={(e) => setFormData({ ...formData, password: e.target.value })}
            className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
          />
        </div>
        <div>
          <label className="block text-xs font-semibold text-slate-600 mb-1">Role</label>
          <select
            value={formData.role}
            onChange={(e) => setFormData({ ...formData, role: e.target.value })}
            className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
          >
            <option value="User">User</option>
            <option value="Developer">Developer</option>
            <option value="Admin">Admin</option>
          </select>
        </div>
        <button
          type="submit"
          className="w-full py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white font-medium text-sm rounded-lg cursor-pointer transition"
        >
          Sign Up
        </button>
      </form>
      <p className="text-xs text-slate-500 mt-4 text-center">
        Pehle se account hai?{' '}
        <Link to="/login" className="text-indigo-600 font-semibold">
          Sign In karein
        </Link>
      </p>
    </div>
  );
}

// --- 4. DASHBOARD PAGE (/) ---
function DashboardPage({ token, currentUser }) {
  const [users, setUsers] = useState([]);
  const [search, setSearch] = useState('');
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [editUser, setEditUser] = useState(null);

  const fetchUsers = async () => {
    try {
      const res = await fetch(`${API_URL}?search=${encodeURIComponent(search)}&page=${page}&limit=5`);
      const result = await res.json();
      if (result.success) {
        setUsers(result.data);
        setTotalPages(result.pagination.totalPages);
      }
    } catch {
      showToast('error', 'Data load nahi ho paaya');
    }
  };

  useEffect(() => {
    fetchUsers();
  }, [search, page]);

  const handleUpdate = async (e) => {
    e.preventDefault();
    try {
      const res = await fetch(`${API_URL}/${editUser.id}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(editUser),
      });
      const result = await res.json();

      if (result.success) {
        showToast('success', 'User update ho gaya!');
        setEditUser(null);
        fetchUsers();
      } else {
        showToast('error', result.message || 'Update fail ho gaya');
      }
    } catch {
      showToast('error', 'Server error aaya hai');
    }
  };

  const handleDelete = async (id) => {
    const confirmResult = await Swal.fire({
      title: 'Kya aap sure hain?',
      text: 'Yeh user permanent delete ho jayega!',
      icon: 'warning',
      showCancelButton: true,
      confirmButtonColor: '#ef4444',
      cancelButtonColor: '#64748b',
      confirmButtonText: 'Haan, delete karein!',
      cancelButtonText: 'Cancel',
    });

    if (!confirmResult.isConfirmed) return;

    try {
      const res = await fetch(`${API_URL}/${id}`, {
        method: 'DELETE',
        headers: { Authorization: `Bearer ${token}` },
      });
      const result = await res.json();

      if (result.success) {
        showToast('success', 'User delete ho gaya!');
        fetchUsers();
      } else {
        showToast('error', result.message || 'Delete fail ho gaya');
      }
    } catch {
      showToast('error', 'Server error aaya hai');
    }
  };

  return (
    <div className="max-w-4xl mx-auto py-8 px-4 space-y-6">
      {/* Inline Edit Form */}
      {editUser && (
        <form
          onSubmit={handleUpdate}
          className="bg-white p-5 rounded-xl border border-amber-300 shadow-sm flex flex-wrap gap-3 items-end"
        >
          <div>
            <label className="block text-xs font-semibold text-slate-600 mb-1">Name</label>
            <input
              type="text"
              value={editUser.name}
              onChange={(e) => setEditUser({ ...editUser, name: e.target.value })}
              className="px-3 py-1.5 border border-slate-300 rounded-lg text-sm"
              required
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-600 mb-1">Email</label>
            <input
              type="email"
              value={editUser.email}
              onChange={(e) => setEditUser({ ...editUser, email: e.target.value })}
              className="px-3 py-1.5 border border-slate-300 rounded-lg text-sm"
              required
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-600 mb-1">Role</label>
            <select
              value={editUser.role}
              onChange={(e) => setEditUser({ ...editUser, role: e.target.value })}
              className="px-3 py-1.5 border border-slate-300 rounded-lg text-sm bg-white"
            >
              <option value="User">User</option>
              <option value="Developer">Developer</option>
              <option value="Admin">Admin</option>
            </select>
          </div>
          <button
            type="submit"
            className="px-4 py-1.5 bg-emerald-600 hover:bg-emerald-700 text-white rounded-lg text-sm font-medium cursor-pointer transition"
          >
            Save
          </button>
          <button
            type="button"
            onClick={() => setEditUser(null)}
            className="px-4 py-1.5 bg-slate-200 hover:bg-slate-300 text-slate-700 rounded-lg text-sm font-medium cursor-pointer transition"
          >
            Cancel
          </button>
        </form>
      )}

      {/* Search & Table Card */}
      <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
        <div className="p-5 border-b border-slate-200 flex flex-col sm:flex-row justify-between items-center gap-4">
          <h2 className="font-bold text-slate-800 text-lg">Users Directory</h2>
          <input
            type="text"
            placeholder="Search by name or email..."
            value={search}
            onChange={(e) => {
              setSearch(e.target.value);
              setPage(1);
            }}
            className="w-full sm:w-64 px-3 py-2 border border-slate-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
          />
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50 text-slate-600 text-xs uppercase border-b border-slate-200">
                <th className="py-3 px-6">ID</th>
                <th className="py-3 px-6">Name</th>
                <th className="py-3 px-6">Email</th>
                <th className="py-3 px-6">Role</th>
                <th className="py-3 px-6 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-sm">
              {users.length === 0 ? (
                <tr>
                  <td colSpan="5" className="py-8 text-center text-slate-400">
                    Koi user nahi mila
                  </td>
                </tr>
              ) : (
                users.map((user) => (
                  <tr key={user.id} className="hover:bg-slate-50 transition">
                    <td className="py-3 px-6 font-medium text-slate-700">#{user.id}</td>
                    <td className="py-3 px-6 text-slate-800 font-medium">{user.name}</td>
                    <td className="py-3 px-6 text-slate-600">{user.email}</td>
                    <td className="py-3 px-6">
                      <span
                        className={`px-2.5 py-1 rounded-full text-xs font-medium ${
                          user.role === 'Admin'
                            ? 'bg-purple-100 text-purple-700'
                            : user.role === 'Developer'
                            ? 'bg-blue-100 text-blue-700'
                            : 'bg-slate-100 text-slate-700'
                        }`}
                      >
                        {user.role}
                      </span>
                    </td>
                    <td className="py-3 px-6 text-right space-x-2">
                      <button
                        onClick={() => setEditUser(user)}
                        className="px-3 py-1 bg-amber-50 text-amber-700 hover:bg-amber-100 rounded-md text-xs font-medium cursor-pointer transition"
                      >
                        Edit
                      </button>
                      {currentUser?.role === 'Admin' && (
                        <button
                          onClick={() => handleDelete(user.id)}
                          className="px-3 py-1 bg-red-50 text-red-600 hover:bg-red-100 rounded-md text-xs font-medium cursor-pointer transition"
                        >
                          Delete
                        </button>
                      )}
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        {/* Pagination Controls */}
        <div className="px-6 py-4 bg-slate-50 border-t border-slate-200 flex justify-between items-center text-sm">
          <span className="text-slate-600">
            Page <strong>{page}</strong> of <strong>{totalPages}</strong>
          </span>
          <div className="space-x-2">
            <button
              disabled={page <= 1}
              onClick={() => setPage((p) => p - 1)}
              className="px-3 py-1.5 bg-white border border-slate-300 rounded-md disabled:opacity-50 cursor-pointer"
            >
              Previous
            </button>
            <button
              disabled={page >= totalPages}
              onClick={() => setPage((p) => p + 1)}
              className="px-3 py-1.5 bg-white border border-slate-300 rounded-md disabled:opacity-50 cursor-pointer"
            >
              Next
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

// --- 5. MAIN APP WITH ROUTER ---
export default function App() {
  const [token, setToken] = useState(localStorage.getItem('token') || '');
  const [currentUser, setCurrentUser] = useState(
    JSON.parse(localStorage.getItem('user') || 'null')
  );

  const handleLoginSuccess = (newToken, userData) => {
    localStorage.setItem('token', newToken);
    localStorage.setItem('user', JSON.stringify(userData));
    setToken(newToken);
    setCurrentUser(userData);
  };

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    setToken('');
    setCurrentUser(null);
    showToast('info', 'Logged out successfully');
  };

  return (
    <BrowserRouter>
      <div className="min-h-screen bg-slate-100">
        <Navbar currentUser={currentUser} onLogout={handleLogout} />
        <Routes>
          <Route
            path="/"
            element={
              token ? (
                <DashboardPage token={token} currentUser={currentUser} />
              ) : (
                <Navigate to="/login" replace />
              )
            }
          />
          <Route
            path="/login"
            element={!token ? <LoginPage onLoginSuccess={handleLoginSuccess} /> : <Navigate to="/" replace />}
          />
          <Route
            path="/signup"
            element={!token ? <SignupPage /> : <Navigate to="/" replace />}
          />
        </Routes>
      </div>
    </BrowserRouter>
  );
}
