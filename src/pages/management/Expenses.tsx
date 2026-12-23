import { useState, useEffect, useCallback } from 'react';
import { toast } from 'sonner';

import { PageHeader } from '../../components/dashboard/PageHeader';
import { Panel } from '../../components/dashboard/Panel';
import { KpiCard } from '../../components/dashboard/KpiCard';
import { Button } from '../../components/ui/Button';
import { StatusBadge } from '../../components/ui/StatusBadge';

import { useAuth } from '../../contexts/AuthContext';
import { useBusiness } from '../../contexts/BusinessContext';

import { formatRupiah } from '../../utils/currency';
import { APPROVAL_META } from '../../utils/status';
import { inputClass } from '../../utils/styles';
import { downloadCsv } from '../../utils/csv';

const API_URL =
  import.meta.env.VITE_API_URL ||
  'http://localhost:3001';

type Approval =
  'menunggu' | 'disetujui' | 'ditolak';

interface Expense {
  id: string;
  date: string;
  category: string;
  description: string;
  supplier: string | null;
  amount: number;
  paymentMethod: string;
  approval: Approval;
  recordedBy: string;
  notes: string | null;
}

const today = () =>
  new Date(Date.now() + 7 * 60 * 60 * 1000)
    .toISOString()
    .slice(0, 10);

export function Expenses() {

  const { user, token } = useAuth();
  const { settings } = useBusiness();

  const isOwner = user?.role === 'owner';

  const categories = settings.expenseCategories;

  const emptyForm = () => ({
    date: today(),
    category: categories[0] || 'Lainnya',
    description: '',
    supplier: '',
    amount: '',
    paymentMethod: 'Transfer Bank',
    notes: ''
  });

  const [expenses, setExpenses] =
    useState<Expense[]>([]);

  const [loading, setLoading] = useState(true);

  const [saving, setSaving] = useState(false);

  const [error, setError] = useState('');

  const [showForm, setShowForm] = useState(false);

  const [form, setForm] = useState(emptyForm);

  const [filterStatus, setFilterStatus] =
    useState('semua');

  const [filterCategory, setFilterCategory] =
    useState('semua');

  const [from, setFrom] = useState(
    `${today().slice(0, 7)}-01`
  );

  const [to, setTo] = useState(today());


  // ======================================
  // KONEKSI API
  // ======================================

  const api = useCallback(
    async (path = '', options: RequestInit = {}) => {

      if (!token) {
        throw new Error('Silakan login kembali.');
      }

      const response = await fetch(
        `${API_URL}/api/pengeluaran${path}`,
        {
          ...options,
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${token}`
          }
        }
      );

      const result = await response.json();

      if (!response.ok || !result.ok) {
        throw new Error(
          result.error || 'Terjadi kesalahan koneksi.'
        );
      }

      return result;

    },
    [token]
  );


  // ======================================
  // AMBIL DATA MYSQL
  // ======================================

  const loadExpenses = useCallback(async () => {

    setLoading(true);
    setError('');

    try {

      const result = await api();

      setExpenses(result.data);

    } catch (err) {

      setExpenses([]);

      setError(
        err instanceof Error
          ? err.message
          : 'Gagal mengambil data.'
      );

    } finally {

      setLoading(false);

    }

  }, [api]);


  useEffect(() => {

    if (token) {
      void loadExpenses();
    }

  }, [token, loadExpenses]);


  // ======================================
  // SIMPAN PENGELUARAN
  // ======================================

  const handleSave = async (
    event: React.FormEvent
  ) => {

    event.preventDefault();

    if (saving) return;

    setSaving(true);

    try {

      const nominal = Number(form.amount);

      if (
        !form.description.trim() ||
        !Number.isSafeInteger(nominal) ||
        nominal <= 0
      ) {
        throw new Error(
          'Deskripsi dan nominal pengeluaran wajib diisi.'
        );
      }

      await api('', {
        method: 'POST',
        body: JSON.stringify({
          ...form,
          amount: nominal
        })
      });

      toast.success(
        isOwner
          ? 'Pengeluaran berhasil dicatat dan disetujui.'
          : 'Pengeluaran menunggu persetujuan Owner.'
      );

      setShowForm(false);
      setForm(emptyForm());

      await loadExpenses();

    } catch (err) {

      toast.error(
        err instanceof Error
          ? err.message
          : 'Gagal menyimpan pengeluaran.'
      );

    } finally {

      setSaving(false);

    }

  };


  // ======================================
  // PERSETUJUAN OWNER
  // ======================================

  const decide = async (
    id: string,
    decision: 'disetujui' | 'ditolak'
  ) => {

    if (!isOwner || saving) return;

    const confirmation = window.confirm(
      decision === 'disetujui'
        ? 'Setujui pengeluaran ini?'
        : 'Tolak pengeluaran ini?'
    );

    if (!confirmation) return;

    setSaving(true);

    try {

      await api(`/${id}/approval`, {
        method: 'PATCH',
        body: JSON.stringify({ decision })
      });

      toast.success(
        `Pengeluaran berhasil ${decision}.`
      );

      await loadExpenses();

    } catch (err) {

      toast.error(
        err instanceof Error
          ? err.message
          : 'Gagal memperbarui status.'
      );

    } finally {

      setSaving(false);

    }

  };


  // ======================================
  // FILTER DAN PERHITUNGAN
  // ======================================

  const periodExpenses = expenses.filter(
    item => item.date >= from && item.date <= to
  );

  const filteredExpenses = periodExpenses.filter(
    item =>
      (
        filterStatus === 'semua' ||
        item.approval === filterStatus
      ) &&
      (
        filterCategory === 'semua' ||
        item.category === filterCategory
      )
  );

  const total = (status: Approval) =>
    periodExpenses
      .filter(item => item.approval === status)
      .reduce((sum, item) => sum + item.amount, 0);

  const displayTotal = (status: Approval) =>
    loading || error
      ? '—'
      : formatRupiah(total(status));

  const setField = (
    key: keyof typeof form,
    value: string
  ) => {
    setForm(previous => ({
      ...previous,
      [key]: value
    }));
  };


  // ======================================
  // TAMPILAN
  // ======================================

  return (

    <div className="space-y-6">

      <PageHeader
        title="Pengeluaran"
        subtitle="Kelola pengeluaran bisnis Cafalana Market Flowers."
        demo={false}
        actions={
          <>
            <Button
              variant="outline"
              onClick={loadExpenses}
              disabled={loading || saving}
            >
              Perbarui Data
            </Button>

            <Button
              disabled={saving}
              onClick={() => {
                setForm(emptyForm());
                setShowForm(true);
              }}
            >
              + Catat Pengeluaran
            </Button>
          </>
        }
      />


{error && (
  <div className="rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700">
    {error}
  </div>
)}
      {/* FILTER TANGGAL */}

      <div className="flex flex-wrap items-end gap-3">

        <label className="text-sm">
          Dari tanggal

          <input
            type="date"
            className={inputClass}
            value={from}
            max={to}
            onChange={e => setFrom(e.target.value)}
          />
        </label>

        <label className="text-sm">
          Sampai tanggal

          <input
            type="date"
            className={inputClass}
            value={to}
            min={from}
            onChange={e => setTo(e.target.value)}
          />
        </label>

        <Button
          variant="outline"
          onClick={() => {
            setFrom(`${today().slice(0, 7)}-01`);
            setTo(today());
          }}
        >
          Bulan Ini
        </Button>

      </div>


      {/* RINGKASAN PENGELUARAN */}

      <div className="grid gap-4 md:grid-cols-3">

        <KpiCard
          label="Total Disetujui"
          value={displayTotal('disetujui')}
          hint="Masuk dalam laporan keuangan"
          emphasis
        />

        <KpiCard
          label="Menunggu Persetujuan"
          value={displayTotal('menunggu')}
          hint="Menunggu keputusan Owner"
        />

        <KpiCard
          label="Total Ditolak"
          value={displayTotal('ditolak')}
          hint="Tidak dihitung dalam laporan"
        />

      </div>


      {/* FORM PENGELUARAN */}

      {showForm && (

        <Panel
          title="Catat Pengeluaran"
          bodyClassName="p-5"
        >

          <form
            onSubmit={handleSave}
            className="grid gap-4 md:grid-cols-2"
          >

            <label className="text-sm">
              Tanggal Pengeluaran

              <input
                type="date"
                required
                className={inputClass}
                value={form.date}
                onChange={e =>
                  setField('date', e.target.value)
                }
              />

            </label>


            <label className="text-sm">
              Kategori Pengeluaran

              <select
                className={inputClass}
                value={form.category}
                onChange={e =>
                  setField('category', e.target.value)
                }
              >

                {categories.map(category => (
                  <option
                    key={category}
                    value={category}
                  >
                    {category}
                  </option>
                ))}

              </select>

            </label>


            <label className="text-sm">
              Deskripsi Pengeluaran

              <input
                required
                maxLength={255}
                className={inputClass}
                placeholder="Contoh: Pembelian bunga mawar"
                value={form.description}
                onChange={e =>
                  setField('description', e.target.value)
                }
              />

            </label>


            <label className="text-sm">
              Nama Pemasok

              <input
                className={inputClass}
                maxLength={150}
                placeholder="Opsional"
                value={form.supplier}
                onChange={e =>
                  setField('supplier', e.target.value)
                }
              />

            </label>


            <label className="text-sm">
              Nominal Pengeluaran (Rp)

              <input
                type="number"
                required
                min="1"
                step="1"
                className={inputClass}
                placeholder="Contoh: 250000"
                value={form.amount}
                onChange={e =>
                  setField('amount', e.target.value)
                }
              />

            </label>


            <label className="text-sm">
              Metode Pembayaran

              <select
                className={inputClass}
                value={form.paymentMethod}
                onChange={e =>
                  setField('paymentMethod', e.target.value)
                }
              >

                <option>Transfer Bank</option>
                <option>QRIS</option>
                <option>Tunai</option>
                <option>Lainnya</option>

              </select>

            </label>


            <label className="text-sm md:col-span-2">
              Catatan Tambahan

              <textarea
                rows={3}
                className={inputClass}
                value={form.notes}
                onChange={e =>
                  setField('notes', e.target.value)
                }
              />

            </label>


            <div className="flex justify-end gap-2 md:col-span-2">

              <Button
                variant="outline"
                disabled={saving}
                onClick={() => setShowForm(false)}
              >
                Batal
              </Button>

              <Button
                type="submit"
                disabled={saving}
              >
                {saving ? 'Menyimpan...' : 'Simpan Pengeluaran'}
              </Button>

            </div>

          </form>

        </Panel>

      )}


      {/* TABEL PENGELUARAN */}

      <Panel
        title="Riwayat Pengeluaran"
        description={`${filteredExpenses.length} catatan dalam periode terpilih`}
        actions={
          <>

            <select
              className={inputClass}
              value={filterCategory}
              onChange={e =>
                setFilterCategory(e.target.value)
              }
            >

              <option value="semua">
                Semua Kategori
              </option>

              {categories.map(category => (
                <option key={category}>
                  {category}
                </option>
              ))}

            </select>

            <select
              className={inputClass}
              value={filterStatus}
              onChange={e =>
                setFilterStatus(e.target.value)
              }
            >

              <option value="semua">
                Semua Status
              </option>

              <option value="menunggu">
                Menunggu Persetujuan
              </option>

              <option value="disetujui">
                Disetujui
              </option>

              <option value="ditolak">
                Ditolak
              </option>

            </select>

            <Button
              variant="outline"
              disabled={
                loading ||
                !!error ||
                !filteredExpenses.length
              }
              onClick={() =>
                downloadCsv(
                  `pengeluaran_${from}_${to}`,
                  [
                    'ID',
                    'Tanggal',
                    'Kategori',
                    'Deskripsi',
                    'Pemasok',
                    'Nominal',
                    'Metode Pembayaran',
                    'Status',
                    'Dicatat Oleh',
                    'Catatan'
                  ],
                  filteredExpenses.map(item =>
                    [
                      item.id,
                      item.date,
                      item.category,
                      item.description,
                      item.supplier,
                      item.amount,
                      item.paymentMethod,
                      item.approval,
                      item.recordedBy,
                      item.notes
                    ].map(value =>
                      typeof value === 'string' &&
                      /^[=+\-@\t\r\n]/.test(value)
                        ? `'${value}`
                        : value
                    )
                  )
                )
              }
            >
              Ekspor CSV
            </Button>

          </>
        }
      >

        <div className="overflow-x-auto">

          <table className="w-full min-w-[1100px] text-sm">

            <thead className="bg-mist text-left text-muted">

              <tr>

                <th className="p-4">Tanggal</th>
                <th className="p-4">Kategori</th>
                <th className="p-4">Deskripsi</th>
                <th className="p-4">Pemasok</th>
                <th className="p-4">Nominal</th>
                <th className="p-4">Metode</th>
                <th className="p-4">Status</th>
                <th className="p-4">Dicatat Oleh</th>

                {isOwner && (
                  <th className="p-4">Aksi</th>
                )}

              </tr>

            </thead>

            <tbody>

              {filteredExpenses.map(item => (

                <tr
                  key={item.id}
                  className="border-t border-softgray hover:bg-mist/30"
                >

                  <td className="p-4">{item.date}</td>
                  <td className="p-4">{item.category}</td>
                  <td className="p-4">{item.description}</td>
                  <td className="p-4">{item.supplier || '—'}</td>

                  <td className="p-4 font-semibold">
                    {formatRupiah(item.amount)}
                  </td>

                  <td className="p-4">
                    {item.paymentMethod}
                  </td>

                  <td className="p-4">

                    <StatusBadge
                      meta={APPROVAL_META[item.approval]}
                    />

                  </td>

                  <td className="p-4">
                    {item.recordedBy}
                  </td>

                  {isOwner && (

                    <td className="p-4">

                      {item.approval === 'menunggu' && (

                        <div className="flex gap-2">

                          <Button
                            size="sm"
                            variant="success"
                            disabled={saving}
                            onClick={() =>
                              decide(item.id, 'disetujui')
                            }
                          >
                            Setujui
                          </Button>

                          <Button
                            size="sm"
                            variant="danger"
                            disabled={saving}
                            onClick={() =>
                              decide(item.id, 'ditolak')
                            }
                          >
                            Tolak
                          </Button>

                        </div>

                      )}

                    </td>

                  )}

                </tr>

              ))}

              {filteredExpenses.length === 0 && (

                <tr>

                  <td
                    colSpan={isOwner ? 9 : 8}
                    className="p-10 text-center text-muted"
                  >

                    {loading
                      ? 'Memuat pengeluaran...'
                      : error
                        ? 'Data pengeluaran tidak dapat dimuat.'
                        : 'Belum ada data pengeluaran pada periode ini.'}

                  </td>

                </tr>

              )}

            </tbody>

          </table>

        </div>

      </Panel>

    </div>

  );

}