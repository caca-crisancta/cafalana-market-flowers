/// <reference types="vite/client" />

import React, { useEffect, useMemo, useState } from 'react';

import {
  WalletIcon,
  ShoppingBagIcon,
  Flower2Icon,
  TrendingUpIcon,
  RefreshCwIcon,
  CalendarDaysIcon,
  DatabaseIcon,
  ReceiptIcon
} from 'lucide-react';

import {
  ResponsiveContainer,
  LineChart,
  Line,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend
} from 'recharts';

import { useAuth } from '../../contexts/AuthContext';

const API_URL =
  import.meta.env.VITE_API_URL || 'http://localhost:3001';

const COLORS = [
  '#76558F',
  '#C8B6E2',
  '#E7A3BD',
  '#A8B8A0',
  '#B795C8',
  '#F4C6D7',
  '#8E7B91'
];

interface Sale {
  orderId: string;
  productId: string;
  date: string;
  product: string;
  category: string;
  qty: number;
  subtotal: number;
  paymentMethod: string;
}

interface Report {
  ok: boolean;
  updatedAt: string;
  ignoredRows: number;
  data: Sale[];
}

const rupiah = (value: number) =>
  new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    maximumFractionDigits: 0
  }).format(value);

const today = () => {
  const parts = new Intl.DateTimeFormat('en-CA', {
    timeZone: 'Asia/Jakarta',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit'
  }).formatToParts(new Date());

  const get = (type: string) =>
    parts.find(p => p.type === type)?.value;

  return `${get('year')}-${get('month')}-${get('day')}`;
};

function ChartCard({
  title,
  subtitle,
  children
}: {
  title: string;
  subtitle?: string;
  children: React.ReactNode;
}) {
  return (
    <div className="min-w-0 rounded-[24px] border border-white bg-white p-6 shadow-[0_8px_25px_rgba(118,85,143,0.08)]">

      <h3 className="font-serif text-2xl font-semibold text-plum">
        {title}
      </h3>

      {subtitle && (
        <p className="mt-1 text-sm text-muted">
          {subtitle}
        </p>
      )}

      <div className="mt-6">
        {children}
      </div>

    </div>
  );
}

function EmptyChart({ text }: { text: string }) {
  return (
    <div className="flex h-[260px] flex-col items-center justify-center rounded-2xl bg-mist/50 px-5 text-center">

      <DatabaseIcon className="mb-3 h-9 w-9 text-lavender" />

      <p className="text-sm text-muted">
        {text}
      </p>

    </div>
  );
}

export function OwnerDashboard() {

  const { token } = useAuth();

  const [report, setReport] = useState<Report | null>(null);
  const [error, setError] = useState('');
  const [refresh, setRefresh] = useState(0);
  const [loading, setLoading] = useState(true);

  const [period, setPeriod] = useState('bulan');

  const [date, setDate] = useState(today());
  const [month, setMonth] = useState(today().slice(0, 7));
  const [year, setYear] = useState(today().slice(0, 4));

  const [start, setStart] = useState(today());
  const [end, setEnd] = useState(today());

  // MEMBACA DATA GOOGLE SHEETS

  useEffect(() => {

    if (!token) return;

    let active = true;

    const loadData = async () => {
      try {

        const response = await fetch(
          `${API_URL}/api/google-sheets/penjualan`,
          {
            headers: {
              Authorization: `Bearer ${token}`
            }
          }
        );

        const result = await response.json();

        if (!response.ok || !result.ok) {
          throw new Error(
            result.message || 'Gagal membaca Google Sheets.'
          );
        }

        if (active) {
          setReport(result);
          setError('');
        }

      } catch (err) {

        if (active) {
          setReport(null);
          setError(
            err instanceof Error
              ? err.message
              : 'Koneksi gagal.'
          );
        }

      } finally {

        if (active) setLoading(false);

      }
    };

    setLoading(true);

    loadData();

    const timer = window.setInterval(loadData, 60000);

    return () => {
      active = false;
      window.clearInterval(timer);
    };

  }, [token, refresh]);

  // FILTER PERIODE

  const sales = useMemo(() => {

    return (report?.data || []).filter(item => {

      if (period === 'hari') {
        return item.date === date;
      }

      if (period === 'bulan') {
        return item.date.startsWith(month);
      }

      if (period === 'tahun') {
        return item.date.startsWith(year);
      }

      return item.date >= start && item.date <= end;

    });

  }, [report, period, date, month, year, start, end]);

  // RINGKASAN PENJUALAN

  const revenue = sales.reduce(
    (sum, item) => sum + item.subtotal,
    0
  );

  const totalOrders = new Set(
    sales.map(item => item.orderId)
  ).size;

  const totalProducts = sales.reduce(
    (sum, item) => sum + item.qty,
    0
  );

  const averageOrder =
    totalOrders > 0
      ? revenue / totalOrders
      : 0;

  // DATA LINE CHART

  const trendData = useMemo(() => {

    const grouped: Record<string, number> = {};

    const useMonths =
      period === 'tahun' ||
      (
        period === 'custom' &&
        (
          new Date(end).getTime() -
          new Date(start).getTime()
        ) > 90 * 86400000
      );

    sales.forEach(item => {

      const key = useMonths
        ? item.date.slice(0, 7)
        : item.date;

      grouped[key] =
        (grouped[key] || 0) + item.subtotal;

    });

    return Object.entries(grouped)
      .sort(([a], [b]) => a.localeCompare(b))
      .map(([tanggal, penjualan]) => ({
        tanggal,
        penjualan
      }));

  }, [sales, period, start, end]);

  // DATA DONUT CHART

  const categoryData = useMemo(() => {

    const grouped: Record<string, number> = {};

    sales.forEach(item => {
      grouped[item.category] =
        (grouped[item.category] || 0) + item.subtotal;
    });

    return Object.entries(grouped)
      .filter(([, value]) => value > 0)
      .map(([name, value]) => ({
        name,
        value
      }));

  }, [sales]);

  // DATA PRODUK TERLARIS

  const bestProducts = useMemo(() => {

    const grouped: Record<string, number> = {};

    sales.forEach(item => {
      grouped[item.product] =
        (grouped[item.product] || 0) + item.qty;
    });

    return Object.entries(grouped)
      .map(([name, jumlah]) => ({
        name,
        jumlah
      }))
      .sort((a, b) => b.jumlah - a.jumlah)
      .slice(0, 8);

  }, [sales]);

  const cards = [
    {
      label: 'Total Penjualan',
      value: report ? rupiah(revenue) : '—',
      icon: WalletIcon
    },
    {
      label: 'Total Pengeluaran',
      value: 'Belum terhubung',
      icon: ReceiptIcon
    },
    {
      label: 'Transaksi Final',
      value: report ? totalOrders.toString() : '—',
      icon: ShoppingBagIcon
    },
    {
      label: 'Produk Terjual',
      value: report ? totalProducts.toString() : '—',
      icon: Flower2Icon
    },
    {
      label: 'Rata-rata Transaksi',
      value: report ? rupiah(averageOrder) : '—',
      icon: TrendingUpIcon
    }
  ];

  return (

    <div className="space-y-6">

      {/* HEADER DASHBOARD */}

      <div className="rounded-[30px] bg-gradient-to-br from-plum-dark via-plum to-[#a68aba] p-7 text-white shadow-lg sm:p-9">

        <div className="flex flex-wrap items-start justify-between gap-5">

          <div>

            <h1 className="font-serif text-4xl font-semibold sm:text-5xl">
              Cafalana Business Overview
            </h1>

            <p className="mt-2 text-sm text-white/80">
              Pantau perkembangan bisnis Cafalana Market Flowers.
            </p>

          </div>

          <button
            type="button"
            onClick={() => setRefresh(value => value + 1)}
            disabled={loading}
            className="inline-flex items-center gap-2 rounded-full bg-white/15 px-5 py-3 text-sm hover:bg-white/25 disabled:opacity-50"
          >
            <RefreshCwIcon className="h-4 w-4" />
            {loading ? 'Memuat...' : 'Perbarui Data'}
          </button>

        </div>

        <div className="mt-7 flex flex-wrap items-center gap-3">

          <CalendarDaysIcon className="h-5 w-5" />

          {[
            ['hari', 'Harian'],
            ['bulan', 'Bulanan'],
            ['tahun', 'Tahunan'],
            ['custom', 'Kustom']
          ].map(([value, label]) => (

            <button
              key={value}
              type="button"
              onClick={() => setPeriod(value)}
              className={`rounded-full px-5 py-2 text-sm transition ${
                period === value
                  ? 'bg-white font-semibold text-plum'
                  : 'bg-white/10 hover:bg-white/20'
              }`}
            >
              {label}
            </button>

          ))}

          <div className="flex flex-wrap gap-2 text-charcoal">

            {period === 'hari' && (
              <input
                aria-label="Pilih tanggal"
                type="date"
                value={date}
                onChange={e => setDate(e.target.value)}
                className="rounded-xl bg-white px-3 py-2 text-sm"
              />
            )}

            {period === 'bulan' && (
              <input
                aria-label="Pilih bulan"
                type="month"
                value={month}
                onChange={e => setMonth(e.target.value)}
                className="rounded-xl bg-white px-3 py-2 text-sm"
              />
            )}

            {period === 'tahun' && (
              <input
                aria-label="Pilih tahun"
                type="number"
                min="2000"
                max="2100"
                value={year}
                onChange={e => setYear(e.target.value)}
                className="w-28 rounded-xl bg-white px-3 py-2 text-sm"
              />
            )}

            {period === 'custom' && (
              <>
                <input
                  aria-label="Tanggal mulai"
                  type="date"
                  value={start}
                  onChange={e => setStart(e.target.value)}
                  className="rounded-xl px-3 py-2 text-sm"
                />

                <input
                  aria-label="Tanggal akhir"
                  type="date"
                  value={end}
                  min={start}
                  onChange={e => setEnd(e.target.value)}
                  className="rounded-xl px-3 py-2 text-sm"
                />
              </>
            )}

          </div>

        </div>

      </div>

      {/* STATUS GOOGLE SHEETS */}

      {error ? (

        <div className="rounded-2xl border border-red-200 bg-red-50 p-4 text-sm text-red-700">
          {error}
        </div>

      ) : report ? (

        <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-green-100 bg-green-50 px-5 py-4">

          <div className="flex items-center gap-2 text-sm font-medium text-green-700">
            <span className="h-2.5 w-2.5 rounded-full bg-green-500" />
            Google Sheets Terhubung
          </div>

          <span className="text-xs text-green-700">
            Pembaruan terakhir: {
              new Date(report.updatedAt).toLocaleString(
                'id-ID',
                { timeZone: 'Asia/Jakarta' }
              )
            } WIB
          </span>

          {report.ignoredRows > 0 && (
            <p className="w-full text-xs text-amber-800">
              {report.ignoredRows} baris belum memenuhi
              persyaratan transaksi final atau memiliki data ganda.
            </p>
          )}

        </div>

      ) : (

        <div className="rounded-2xl bg-white p-4 text-sm text-muted">
          Menghubungkan Google Sheets...
        </div>

      )}

      {/* KARTU RINGKASAN */}

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-5">

        {cards.map((card, index) => {

          const Icon = card.icon;

          return (

            <div
              key={card.label}
              className={`rounded-[24px] p-5 shadow-sm ${
                index === 0
                  ? 'bg-plum text-white'
                  : 'border border-white bg-white text-charcoal'
              }`}
            >

              <Icon className={`mb-4 h-6 w-6 ${
                index === 0
                  ? 'text-blush'
                  : 'text-plum'
              }`} />

              <p className="text-sm opacity-80">
                {card.label}
              </p>

              <p className="mt-2 break-words text-xl font-semibold">
                {card.value}
              </p>

            </div>

          );

        })}

      </div>

      <div className="grid gap-5 xl:grid-cols-3">

        {/* LINE CHART */}

        <div className="min-w-0 xl:col-span-2">

          <ChartCard
            title="Tren Penjualan"
            subtitle="Perkembangan transaksi final berdasarkan tanggal finalisasi."
          >

            {trendData.length > 0 ? (

              <ResponsiveContainer width="100%" height={300}>

                <LineChart data={trendData}>

                  <CartesianGrid
                    strokeDasharray="3 3"
                    stroke="#eee8f1"
                    vertical={false}
                  />

                  <XAxis dataKey="tanggal" fontSize={11} />

                  <YAxis
                    width={82}
                    fontSize={11}
                    tickFormatter={value =>
                      Intl.NumberFormat('id-ID', {
                        notation: 'compact'
                      }).format(value)
                    }
                  />

                  <Tooltip formatter={value => rupiah(Number(value))} />

                  <Line
                    type="monotone"
                    dataKey="penjualan"
                    name="Penjualan Final"
                    stroke="#76558F"
                    strokeWidth={3}
                    dot={{ r: 4 }}
                    activeDot={{ r: 7 }}
                  />

                </LineChart>

              </ResponsiveContainer>

            ) : (

              <EmptyChart text="Belum ada data penjualan final pada periode ini." />

            )}

          </ChartCard>

        </div>

        {/* DONUT CHART */}

        <ChartCard
          title="Kategori Penjualan"
          subtitle="Distribusi nilai penjualan bunga."
        >

          {categoryData.length > 0 ? (

            <ResponsiveContainer width="100%" height={300}>

              <PieChart>

                <Pie
                  data={categoryData}
                  dataKey="value"
                  nameKey="name"
                  innerRadius={60}
                  outerRadius={100}
                  paddingAngle={3}
                >

                  {categoryData.map((item, index) => (
                    <Cell
                      key={item.name}
                      fill={COLORS[index % COLORS.length]}
                    />
                  ))}

                </Pie>

                <Tooltip formatter={value => rupiah(Number(value))} />

                <Legend />

              </PieChart>

            </ResponsiveContainer>

          ) : (

            <EmptyChart text="Belum ada penjualan berdasarkan kategori." />

          )}

        </ChartCard>

      </div>

      <div className="grid gap-5 xl:grid-cols-2">

        {/* BAR CHART */}

        <ChartCard
          title="Pemasukan & Pengeluaran"
          subtitle="Pemasukan dari Google Sheets. Sumber pengeluaran belum terhubung."
        >

          {trendData.length > 0 ? (

            <ResponsiveContainer width="100%" height={300}>

              <BarChart data={trendData}>

                <CartesianGrid
                  strokeDasharray="3 3"
                  vertical={false}
                  stroke="#eee8f1"
                />

                <XAxis dataKey="tanggal" fontSize={11} />

                <YAxis fontSize={11} />

                <Tooltip formatter={value => rupiah(Number(value))} />

                <Legend />

                <Bar
                  dataKey="penjualan"
                  name="Penjualan Final"
                  fill="#76558F"
                  radius={[6, 6, 0, 0]}
                />

              </BarChart>

            </ResponsiveContainer>

          ) : (

            <EmptyChart text="Belum ada pemasukan final pada periode ini." />

          )}

        </ChartCard>

        {/* HORIZONTAL BAR CHART */}

        <ChartCard
          title="Produk Terlaris"
          subtitle="Delapan produk berdasarkan jumlah unit terjual."
        >

          {bestProducts.length > 0 ? (

            <ResponsiveContainer width="100%" height={300}>

              <BarChart
                data={bestProducts}
                layout="vertical"
              >

                <CartesianGrid
                  strokeDasharray="3 3"
                  horizontal={false}
                />

                <XAxis
                  type="number"
                  allowDecimals={false}
                  fontSize={11}
                />

                <YAxis
                  type="category"
                  dataKey="name"
                  width={125}
                  fontSize={11}
                />

                <Tooltip />

                <Bar
                  dataKey="jumlah"
                  name="Produk Terjual"
                  fill="#C8B6E2"
                  radius={[0, 8, 8, 0]}
                />

              </BarChart>

            </ResponsiveContainer>

          ) : (

            <EmptyChart text="Belum ada produk terjual pada periode ini." />

          )}

        </ChartCard>

      </div>

      {/* BAR CHART PENGELUARAN */}

      <ChartCard
        title="Rincian Pengeluaran"
        subtitle="Pengeluaran berdasarkan kategori operasional."
      >

        <EmptyChart text="Grafik pengeluaran akan tersedia setelah sumber data pengeluaran aktual terhubung." />

      </ChartCard>

    </div>

  );

}