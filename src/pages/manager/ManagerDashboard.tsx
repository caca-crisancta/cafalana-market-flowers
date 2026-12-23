export function ManagerDashboard() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold text-charcoal">
          Dashboard Manager
        </h1>

        <p className="mt-2 text-sm text-charcoal/70">
          Selamat datang di Dashboard Manager Cafalana Florist.
        </p>
      </div>

      <div className="rounded-xl border border-softgray bg-white p-6">
        <h2 className="text-lg font-semibold text-charcoal">
          Manajemen Operasional
        </h2>

        <p className="mt-2 text-sm text-charcoal/70">
          Pantau pengadaan barang, persediaan, karyawan,
          pemasok, dan laporan operasional toko.
        </p>
      </div>
    </div>
  );
}