
import {
  createBrowserRouter,
  RouterProvider,
  Navigate
} from "react-router-dom";
import { RootLayout } from './layouts/RootLayout'
import { AuthLayout } from './layouts/AuthLayout'
import Home from './pages/Home'
import Products from './pages/Products'
import ProductDetail from './pages/ProductDetail'
import Login from './pages/Login'
import Signup from './pages/Signup'
import Cart from './pages/Cart'
import AddProduct from './pages/AddProduct'
import Profile from './pages/Profile'
import EditProduct from './pages/EditProduct'
import AdminDashboard from './pages/AdminDashboard'
import SuperAdminDashboard from './pages/SuperAdminDashboard'
import Checkout from './pages/Checkout'
import MyOrders from './pages/MyOrders'
import About from './pages/About'
import NotFound from './pages/NotFound'
import { useSelector } from 'react-redux';

const ProtectedRoute = ({ children, allowedRoles }) => {
  const { user } = useSelector((state) => state.user);
  if (!user) return <Navigate to="/login" replace />;
  if (!allowedRoles.includes(user.role)) return <Navigate to="/" replace />;
  return children;
};

const router = createBrowserRouter([
  {
    path: "/",
    element: <RootLayout />,
    children: [
      { index: true, element: <Home /> },
      { path: "products", element: <Products /> },
      { path: "products/:id", element: <ProductDetail /> },
      { path: "cart", element: <Cart /> },
      { path: "about", element: <About /> },
      { path: "add-product", element: <AddProduct /> },
      { path: "edit-product/:id", element: <EditProduct /> },
      { path: "account", element: <Profile /> },
      { path: "orders", element: <ProtectedRoute allowedRoles={['user', 'admin', 'superadmin']}><MyOrders /></ProtectedRoute> },
      {
        path: "admin/dashboard",
        element: <ProtectedRoute allowedRoles={['admin', 'superadmin']}><AdminDashboard /></ProtectedRoute>
      },
      {
        path: "superadmin/dashboard",
        element: <ProtectedRoute allowedRoles={['superadmin']}><SuperAdminDashboard /></ProtectedRoute>
      },
      {
        path: "checkout",
        element: <ProtectedRoute allowedRoles={['user', 'admin', 'superadmin']}><Checkout /></ProtectedRoute>
      },
      { path: "*", element: <NotFound /> }
    ]
  },
  {
    element: <AuthLayout />,
    children: [
      { path: '/login', element: <Login /> },
      { path: '/signup', element: <Signup /> }
    ]
  }
])


function App() {
  return (
    <RouterProvider router={router} />
  )
}

export default App
