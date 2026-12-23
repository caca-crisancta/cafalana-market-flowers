import { Employees } from './pages/management/Employees';
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { Toaster } from 'sonner';
import { StoreProvider } from './contexts/StoreContext';
import { BusinessProvider } from './contexts/BusinessContext';
import { AuthProvider } from './contexts/AuthContext';
import { CartProvider } from './contexts/CartContext';
import { StorefrontProvider } from './contexts/StorefrontContext';
import { ScrollToTop } from './components/ScrollToTop';
import { PublicLayout } from './components/public/PublicLayout';
import { DashboardLayout } from './components/dashboard/DashboardLayout';
import { RequireAuth } from './components/auth/RequireAuth';
import { Home } from './pages/Home';
import { Catalog } from './pages/Catalog';
import { ProductDetail } from './pages/ProductDetail';
import { Checkout } from './pages/Checkout';
import { NotFound } from './pages/NotFound';
import { AdminLogin } from './pages/admin/AdminLogin';
import { StaffLogin } from './pages/StaffLogin';
import { AdminDashboard } from './pages/admin/AdminDashboard';
import { OrdersList } from './pages/admin/OrdersList';
import { OrderDetail } from './pages/admin/OrderDetail';
import { ProductsPricing } from './pages/admin/ProductsPricing';
import { DeliveryPickup } from './pages/admin/DeliveryPickup';
import { OrderHistory } from './pages/admin/OrderHistory';
import { OperationalSettings } from './pages/admin/OperationalSettings';
import { AdminProfile } from './pages/admin/AdminProfile';
import { ManagementLogin } from './pages/management/ManagementLogin';
import { ManagementDashboard } from './pages/management/ManagementDashboard';
import { OwnerDashboard } from './pages/owner/OwnerDashboard';
import { Finance } from './pages/management/Finance';
import { Expenses } from './pages/management/Expenses';
import { Procurement } from './pages/management/Procurement';
import { Inventory } from './pages/management/Inventory';
import { ComingSoon } from './pages/management/ComingSoon';

export function App() {
  return (
    <StoreProvider>
      <BusinessProvider>
        <AuthProvider>
          <CartProvider>
            <StorefrontProvider>
              <BrowserRouter>
                <ScrollToTop />
                <Routes>
                  <Route element={<PublicLayout />}>
                    <Route path="/" element={<Home />} />
                    <Route path="/katalog" element={<Catalog />} />
                    <Route path="/produk/:id" element={<ProductDetail />} />
                    <Route path="/checkout" element={<Checkout />} />
                  </Route>

                  <Route path="/staff/login" element={<StaffLogin />} />
                  {/* Alias lama tetap diarahkan ke satu halaman login staf. */}
                  <Route path="/admin/login" element={<AdminLogin />} />
                  <Route path="/manajemen/login" element={<ManagementLogin />} />
                  <Route path="/manager/login" element={<Navigate to="/staff/login" replace />} />
                  <Route
                    path="/admin"
                    element={
                    <RequireAuth portal="admin">
                        <DashboardLayout area="admin" />
                      </RequireAuth>
                    }>
                    
                    <Route index element={<AdminDashboard />} />
                    <Route path="pesanan-masuk" element={<OrdersList mode="incoming" />} />
                    <Route path="pesanan" element={<OrdersList mode="all" />} />
                    <Route path="pesanan/:id" element={<OrderDetail />} />
                    <Route path="produk" element={<RequireAuth permission="products.manage"><ProductsPricing /></RequireAuth>} />
                    <Route path="pengiriman" element={<RequireAuth permission="fulfillment.manage"><DeliveryPickup /></RequireAuth>} />
                    <Route path="riwayat" element={<OrderHistory />} />
                    <Route path="pengaturan" element={<RequireAuth permission="ops.settings"><OperationalSettings /></RequireAuth>} />
                    <Route path="profil" element={<AdminProfile />} />
                  </Route>

                  <Route
  path="/manager"
  element={
    <RequireAuth portal="manager">
      <DashboardLayout area="manager" />
    </RequireAuth>
  }
>
                    
                    <Route index element={<ManagementDashboard />} />
                    <Route path="pesanan" element={<OrdersList mode="all" />} />
                    <Route path="pesanan/:id" element={<OrderDetail />} />
                    <Route path="keuangan" element={<RequireAuth permission="finance.view"><Finance /></RequireAuth>} />
                    <Route path="pengeluaran" element={<RequireAuth permission="expenses.manage"><Expenses /></RequireAuth>} />
                    <Route path="pengadaan" element={<RequireAuth permission="procurement.manage"><Procurement /></RequireAuth>} />
                    <Route path="persediaan" element={<RequireAuth permission="inventory.manage"><Inventory /></RequireAuth>} />
                    <Route
  path="karyawan"
  element={
    <RequireAuth permission="employees.manage">
      <Employees />
    </RequireAuth>
  }
/>  
                    <Route path="laporan-harian" element={<ComingSoon title="Laporan Harian" subtitle="Ringkasan aktivitas toko per hari." />} />
                    <Route path="laporan-bulanan" element={<ComingSoon title="Laporan Bulanan" subtitle="Analisis kinerja bulanan." />} />
                    <Route path="pemasok" element={<ComingSoon title="Data Pemasok" subtitle="Direktori pemasok dan riwayat pembelian." />} />
                    <Route path="pemasok/:id" element={<ComingSoon title="Detail Pemasok" subtitle="Informasi dan riwayat transaksi pemasok." />} />
                    <Route path="google-sheets" element={<ComingSoon title="Integrasi Google Sheets" subtitle="Status: Belum Terhubung." />} />
                    <Route path="pengguna" element={<RequireAuth permission="users.manage"><ComingSoon title="Pengguna & Akses" subtitle="Kelola peran dan akses pengguna." /></RequireAuth>} />
                    <Route path="audit" element={<RequireAuth permission="audit.view"><ComingSoon title="Log Aktivitas" subtitle="Riwayat perubahan data bisnis." /></RequireAuth>} />
                    <Route
  path="pengaturan"
  element={
    <RequireAuth permission="settings.business">
      <ComingSoon
        title="Pengaturan Bisnis"
        subtitle="Kategori, basis pendapatan, dan pengaturan lainnya."
      />
    </RequireAuth>
  }
/>
                  </Route>
<Route
  path="/owner"
  element={
    <RequireAuth portal="owner">
      <DashboardLayout area="owner" />
    </RequireAuth>
  }
>
  <Route index element={<OwnerDashboard />} />
  <Route
  path="audit"
  element={
    <RequireAuth permission="audit.view">
      <ComingSoon
        title="Log Aktivitas"
        subtitle="Riwayat aktivitas dan perubahan data bisnis Cafalana Florist."
      />
    </RequireAuth>
  }
/>

<Route
  path="pengaturan"
  element={
    <RequireAuth permission="settings.business">
      <ComingSoon
        title="Pengaturan Bisnis"
        subtitle="Pengaturan utama dan konfigurasi bisnis Cafalana Florist."
      />
    </RequireAuth>
  }
/>
</Route>
                  <Route path="*" element={<NotFound />} />
                </Routes>
              </BrowserRouter>
              <Toaster position="top-center" richColors closeButton />
            </StorefrontProvider>
          </CartProvider>
        </AuthProvider>
      </BusinessProvider>
    </StoreProvider>);

}