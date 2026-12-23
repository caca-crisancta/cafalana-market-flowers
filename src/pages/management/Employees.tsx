/// <reference types="vite/client" />
import { useEffect, useState } from 'react';
import type { FormEvent } from 'react';
import {
  CalendarDaysIcon,
  ChevronLeftIcon,
  ChevronRightIcon,
  PlusIcon,
  RefreshCwIcon,
  DownloadIcon,
  SearchIcon
} from 'lucide-react';

import { PageHeader } from '../../components/dashboard/PageHeader';
import { Panel } from '../../components/dashboard/Panel';
import {
  DataTable,
  type Column
} from '../../components/dashboard/DataTable';
import { Button } from '../../components/ui/Button';
import { useAuth } from '../../contexts/AuthContext';
import { inputClass } from '../../utils/styles';

type Tab = 'data' | 'jadwal' | 'absensi' | 'rekap';

type Shift =
  | 'pagi'
  | 'middle'
  | 'malam'
  | 'khusus'
  | 'libur';

type Attendance =
  | 'hadir'
  | 'izin'
  | 'sakit'
  | 'tidak_hadir';

type Status =
  | 'Hadir tepat waktu'
  | 'Hadir (tanpa jadwal)'
  | 'Terlambat'
  | 'Izin'
  | 'Sakit'
  | 'Tidak hadir'
  | 'Libur'
  | 'Belum absen'
  | 'Belum waktunya'
  | 'Belum dijadwalkan';

type Row = {
  id_karyawan: number;
  nama_karyawan: string;
  jabatan: string;
  status_aktif: 'aktif' | 'nonaktif' | null;
  shift: Shift | null;
  jadwal_masuk: string | null;
  jadwal_pulang: string | null;
  absen_masuk: string | null;
  absen_pulang: string | null;
  status_kehadiran: Attendance | null;
  keterangan: string | null;
  sumber_absensi: string | null;
  dicatat_oleh: string | null;
  tanggal?: string;
};

type Editor = {
  kind: 'data' | 'jadwal' | 'absensi';
  id: number | null;
  nama: string;
  jabatan: string;
  aktif: 'aktif' | 'nonaktif';
  tanggal: string;
  shift: Shift;
  masuk: string;
  pulang: string;
  status: Attendance;
  catatan: string;
};

const API =
  (
    import.meta.env.VITE_API_URL ||
    'http://localhost:3001'
  ).replace(/\/$/, '') + '/api/karyawan';

const tabs: { id: Tab; label: string }[] = [
  { id: 'data', label: 'Data Karyawan' },
  { id: 'jadwal', label: 'Jadwal Shift' },
  { id: 'absensi', label: 'Absensi Harian' },
  { id: 'rekap', label: 'Rekap Absensi' }
];

const shiftLabels: Record<Shift, string> = {
  pagi: 'Pagi',
  middle: 'Middle',
  malam: 'Malam',
  khusus: 'Khusus',
  libur: 'Libur'
};

const positions = [
  'Manager',
  'Admin Online',
  'Kasir',
  'Florist',
  'Operasional',
  'Kurir'
];

// Tanggal otomatis mengikuti WIB
const dateFormat = new Intl.DateTimeFormat('en-CA', {
  timeZone: 'Asia/Jakarta',
  year: 'numeric',
  month: '2-digit',
  day: '2-digit'
});

function today() {
  const parts = dateFormat.formatToParts(new Date());

  const get = (type: string) =>
    parts.find((p) => p.type === type)?.value || '';

  return (
    get('year') +
    '-' +
    get('month') +
    '-' +
    get('day')
  );
}

function nowTime() {
  return new Intl.DateTimeFormat('en-GB', {
    timeZone: 'Asia/Jakarta',
    hour: '2-digit',
    minute: '2-digit',
    hourCycle: 'h23'
  }).format(new Date());
}

function dayPlus(value: string, n: number) {
  const d = new Date(value + 'T00:00:00Z');

  d.setUTCDate(d.getUTCDate() + n);

  return d.toISOString().slice(0, 10);
}

function longDate(value: string) {
  return new Intl.DateTimeFormat('id-ID', {
    dateStyle: 'full',
    timeZone: 'Asia/Jakarta'
  }).format(new Date(value + 'T05:00:00Z'));
}

// Menghitung status kehadiran secara otomatis
function statusOf(
  row: Row,
  date: string,
  current: string,
  clock: string
): Status {

  if (row.status_kehadiran === 'hadir') {
    if (!row.jadwal_masuk || !row.absen_masuk) {
      return 'Hadir (tanpa jadwal)';
    }

    return row.absen_masuk > row.jadwal_masuk
      ? 'Terlambat'
      : 'Hadir tepat waktu';
  }

  if (row.status_kehadiran === 'izin') {
    return 'Izin';
  }

  if (row.status_kehadiran === 'sakit') {
    return 'Sakit';
  }

  if (row.status_kehadiran === 'tidak_hadir') {
    return 'Tidak hadir';
  }

  if (row.shift === 'libur') {
    return 'Libur';
  }

  if (!row.shift) {
    return 'Belum dijadwalkan';
  }

  if (
    date > current ||
    (
      date === current &&
      row.jadwal_masuk &&
      clock < row.jadwal_masuk
    )
  ) {
    return 'Belum waktunya';
  }

  return 'Belum absen';
}

const tone: Record<Status, string> = {
  'Hadir tepat waktu':
    'bg-emerald-50 text-emerald-800',

  'Hadir (tanpa jadwal)':
    'bg-emerald-50 text-emerald-800',

  Terlambat:
    'bg-orange-50 text-orange-800',

  Izin:
    'bg-blue-50 text-blue-800',

  Sakit:
    'bg-amber-50 text-amber-800',

  'Tidak hadir':
    'bg-red-50 text-red-800',

  Libur:
    'bg-mist text-plum',

  'Belum absen':
    'bg-gray-100 text-gray-600',

  'Belum waktunya':
    'bg-gray-100 text-gray-600',

  'Belum dijadwalkan':
    'bg-gray-100 text-gray-600'
};

function Badge({ status }: { status: Status }) {
  return (
    <span
      className={`inline-flex whitespace-nowrap rounded-full px-3 py-1 text-xs font-medium ${tone[status]}`}
    >
      {status}
    </span>
  );
}

// Menghitung durasi kerja
function duration(row: Row) {
  if (!row.absen_masuk || !row.absen_pulang) {
    return '—';
  }

  const mins = (v: string) =>
    Number(v.slice(0, 2)) * 60 +
    Number(v.slice(3, 5));

  const d =
    mins(row.absen_pulang) -
    mins(row.absen_masuk);

  return d >= 0
    ? `${Math.floor(d / 60)}j ${d % 60}m`
    : '—';
}

// Pembagian jam shift
function shiftHours(
  shift: Shift,
  position: string
) {
  if (
    shift === 'libur' ||
    shift === 'khusus'
  ) {
    return ['', ''];
  }

  if (position === 'Operasional') {
    if (shift === 'pagi') {
      return ['08:00', '17:00'];
    }

    if (shift === 'malam') {
      return ['13:00', '22:00'];
    }

    return ['10:00', '19:00'];
  }

  if (shift === 'pagi') {
    return ['08:00', '15:00'];
  }

  if (shift === 'middle') {
    return ['11:00', '18:00'];
  }

  return ['15:00', '22:00'];
}

// Ekspor rekap ke CSV
function downloadCSV(
  rows: Row[],
  month: string,
  current: string,
  clock: string
) {
  const esc = (value: unknown) => {
    let s = String(value ?? '');

    if (/^[\s]*[=+@-]/.test(s)) {
      s = "'" + s;
    }

    return '"' + s.replace(/"/g, '""') + '"';
  };

  const data = [
    [
      'Tanggal',
      'Nama',
      'Jabatan',
      'Shift',
      'Jadwal Masuk',
      'Jadwal Pulang',
      'Jam Masuk',
      'Jam Pulang',
      'Durasi',
      'Status'
    ],
    ...rows.map((r) => [
      r.tanggal,
      r.nama_karyawan,
      r.jabatan,
      r.shift || '',
      r.jadwal_masuk,
      r.jadwal_pulang,
      r.absen_masuk,
      r.absen_pulang,
      duration(r),
      statusOf(
        r,
        r.tanggal || current,
        current,
        clock
      )
    ])
  ];

  const url = URL.createObjectURL(
    new Blob(
      [
        '\ufeff' +
        data
          .map((r) => r.map(esc).join(';'))
          .join('\r\n')
      ],
      {
        type: 'text/csv;charset=utf-8;'
      }
    )
  );

  const a = document.createElement('a');

  a.href = url;
  a.download = `absensi-cafalana-${month}.csv`;
  a.click();

  window.setTimeout(
    () => URL.revokeObjectURL(url),
    1000
  );
}

export function Employees() {
  const { token } = useAuth();

  const [tab, setTab] = useState<Tab>('data');

  const [current, setCurrent] =
    useState(today);

  const [clock, setClock] =
    useState(nowTime);

  const [date, setDate] =
    useState(today);

  const [followToday, setFollowToday] =
    useState(true);

  const [month, setMonth] =
    useState(() => today().slice(0, 7));

  const [rows, setRows] =
    useState<Row[]>([]);

  const [recap, setRecap] =
    useState<Row[]>([]);

  const [revision, setRevision] =
    useState(0);

  const [loading, setLoading] =
    useState(true);

  const [recapLoading, setRecapLoading] =
    useState(false);

  const [error, setError] =
    useState('');

  const [recapError, setRecapError] =
    useState('');

  const [notice, setNotice] =
    useState('');

  const [search, setSearch] =
    useState('');

  const [role, setRole] =
    useState('');

  const [editor, setEditor] =
    useState<Editor | null>(null);

  const [formError, setFormError] =
    useState('');

  const [saving, setSaving] =
    useState(false);

  // Memperbarui waktu secara otomatis
  useEffect(() => {
    const tick = () => {
      setCurrent(today());
      setClock(nowTime());
    };

    tick();

    const id = window.setInterval(
      tick,
      15000
    );

    return () => window.clearInterval(id);
  }, []);

  useEffect(() => {
    if (followToday) {
      setDate(current);
    }
  }, [current, followToday]);

  // Mengambil data langsung dari backend
  useEffect(() => {
    if (!token) return;

    const controller =
      new AbortController();

    setLoading(true);
    setError('');
    setRows([]);

    fetch(
      API + '?tanggal=' + encodeURIComponent(date),
      {
        headers: {
          Authorization: 'Bearer ' + token
        },
        signal: controller.signal
      }
    )
      .then(async (r) => {
        const body = await r.json();

        if (!r.ok || !Array.isArray(body)) {
          throw new Error(
            body.message ||
            body.error ||
            'Data tidak dapat dibaca.'
          );
        }

        if (!controller.signal.aborted) {
          setRows(body);
        }
      })
      .catch((e: unknown) => {
        if (!controller.signal.aborted) {
          setError(
            e instanceof Error
              ? e.message
              : 'Koneksi backend gagal.'
          );
        }
      })
      .finally(() => {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      });

    return () => controller.abort();

  }, [token, date, revision]);

  // Mengambil rekap absensi bulanan
  useEffect(() => {
    if (!token || tab !== 'rekap') return;

    const controller =
      new AbortController();

    setRecapLoading(true);
    setRecapError('');
    setRecap([]);

    fetch(
      API +
      '/rekap?bulan=' +
      encodeURIComponent(month),
      {
        headers: {
          Authorization: 'Bearer ' + token
        },
        signal: controller.signal
      }
    )
      .then(async (r) => {
        const body = await r.json();

        if (!r.ok || !Array.isArray(body)) {
          throw new Error(
            body.message ||
            body.error ||
            'Rekap tidak dapat dibaca.'
          );
        }

        if (!controller.signal.aborted) {
          setRecap(body);
        }
      })
      .catch((e: unknown) => {
        if (!controller.signal.aborted) {
          setRecapError(
            e instanceof Error
              ? e.message
              : 'Koneksi backend gagal.'
          );
        }
      })
      .finally(() => {
        if (!controller.signal.aborted) {
          setRecapLoading(false);
        }
      });

    return () => controller.abort();

  }, [token, tab, month, revision]);

  const matches = (r: Row) =>
    (!role || r.jabatan === role) &&
    (
      r.nama_karyawan +
      ' ' +
      r.jabatan +
      ' ' +
      r.id_karyawan
    )
      .toLowerCase()
      .includes(search.trim().toLowerCase());

  const active = rows.filter(
    (r) => r.status_aktif === 'aktif'
  );

  const daily = rows.filter(
    (r) =>
      r.status_aktif === 'aktif' ||
      r.shift ||
      r.status_kehadiran
  );

  const shown = (
    tab === 'data' ? rows : daily
  ).filter(matches);

  const recapShown =
    recap.filter(matches);

  const roles = Array.from(
    new Set([
      ...positions,
      ...rows.map((r) => r.jabatan),
      ...recap.map((r) => r.jabatan)
    ])
  );

  const count = (value: Status) =>
    daily.filter(
      (r) =>
        statusOf(
          r,
          date,
          current,
          clock
        ) === value
    ).length;

  const shiftCount = daily.filter(
    (r) => r.shift && r.shift !== 'libur'
  ).length;

  const totalHadir = daily.filter(
    (r) => r.status_kehadiran === 'hadir'
  ).length;

  function chooseDate(value: string) {
    if (!value) return;

    setFollowToday(value === current);
    setDate(value);
    setEditor(null);
    setNotice('');
  }

  function open(
    kind: Editor['kind'],
    row?: Row
  ) {
    const defaultShift =
      row?.shift ||
      (
        row &&
        ['Manager', 'Kurir'].includes(row.jabatan)
          ? 'khusus'
          : 'pagi'
      );

    const hrs = shiftHours(
      defaultShift,
      row?.jabatan || ''
    );

    setNotice('');
    setFormError('');

    setEditor({
      kind,
      id: row?.id_karyawan ?? null,
      nama: row?.nama_karyawan || '',
      jabatan: row?.jabatan || 'Admin Online',

      aktif:
        row?.status_aktif === 'nonaktif'
          ? 'nonaktif'
          : 'aktif',

      tanggal: date,
      shift: defaultShift,

      masuk:
        kind === 'absensi'
          ? row?.absen_masuk || ''
          : row?.jadwal_masuk || hrs[0],

      pulang:
        kind === 'absensi'
          ? row?.absen_pulang || ''
          : row?.jadwal_pulang || hrs[1],

      status:
        row?.status_kehadiran || 'hadir',

      catatan:
        row?.keterangan || ''
    });
  }

  function change(
    patch: Partial<Editor>
  ) {
    setEditor(
      (old) => old
        ? { ...old, ...patch }
        : old
    );
  }

  // Menyimpan perubahan ke MySQL
  async function save(e: FormEvent) {
    e.preventDefault();

    if (!editor || !token || saving) {
      return;
    }

    setFormError('');
    setSaving(true);

    try {
      let path = '';
      let method = 'POST';
      let payload: object;

      if (editor.kind === 'data') {
        if (editor.id) {
          path = '/' + editor.id;
          method = 'PUT';
        }

        payload = {
          nama_karyawan: editor.nama,
          jabatan: editor.jabatan,
          status_aktif: editor.aktif
        };

      } else if (editor.kind === 'jadwal') {
        path = '/jadwal';

        payload = {
          id_karyawan: editor.id,
          tanggal: editor.tanggal,
          shift: editor.shift,
          jam_masuk: editor.masuk,
          jam_pulang: editor.pulang
        };

      } else {
        path = '/absensi';

        payload = {
          id_karyawan: editor.id,
          tanggal: editor.tanggal,
          status_kehadiran: editor.status,
          jam_masuk: editor.masuk,
          jam_pulang: editor.pulang,
          keterangan: editor.catatan
        };
      }

      const r = await fetch(API + path, {
        method,
        headers: {
          Authorization: 'Bearer ' + token,
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(payload)
      });

      const body = await r.json();

      if (!r.ok) {
        throw new Error(
          body.message ||
          body.error ||
          'Penyimpanan gagal.'
        );
      }

      setEditor(null);

      setNotice(
        body.message ||
        'Data berhasil disimpan.'
      );

      setRevision((v) => v + 1);

    } catch (err) {
      setFormError(
        err instanceof Error
          ? err.message
          : 'Koneksi backend gagal.'
      );

    } finally {
      setSaving(false);
    }
  }

  // Kolom nama karyawan
  const nameColumn: Column<Row> = {
    key: 'nama',
    header: 'Nama karyawan',

    render: (r) => (
      <div className="flex items-center gap-3">

        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-mist text-xs font-semibold text-plum">
          {r.nama_karyawan
            .split(/\s+/)
            .slice(0, 2)
            .map((s) => s[0])
            .join('')
            .toUpperCase()}
        </span>

        <div>
          <p className="font-medium">
            {r.nama_karyawan}
          </p>

          <p className="text-xs text-muted">
            EMP-{String(r.id_karyawan).padStart(3, '0')}
          </p>
        </div>

      </div>
    )
  };

  const jobColumn: Column<Row> = {
    key: 'jabatan',
    header: 'Jabatan',
    render: (r) => r.jabatan
  };

  const shiftColumn: Column<Row> = {
    key: 'shift',
    header: 'Shift',

    render: (r) =>
      r.shift
        ? shiftLabels[r.shift]
        : 'Belum diatur'
  };

  const plannedColumn: Column<Row> = {
    key: 'jadwal',
    header: 'Jadwal (WIB)',

    render: (r) =>
      r.jadwal_masuk && r.jadwal_pulang
        ? r.jadwal_masuk + '–' + r.jadwal_pulang
        : '—'
  };

  const action = (
    kind: Editor['kind']
  ): Column<Row> => ({
    key: 'aksi',
    header: 'Aksi',

    render: (r) => (
      <Button
        size="sm"
        variant="outline"
        disabled={
          saving ||
          (
            kind !== 'data' &&
            r.status_aktif !== 'aktif'
          ) ||
          (
            kind === 'absensi' &&
            (
              date > current ||
              !r.shift ||
              r.shift === 'libur'
            )
          )
        }
        onClick={() => open(kind, r)}
      >
        {kind === 'data'
          ? 'Edit'
          : kind === 'jadwal'
          ? 'Atur jadwal'
          : 'Catat absensi'}
      </Button>
    )
  });

  const attendanceColumns: Column<Row>[] = [
    shiftColumn,
    plannedColumn,

    {
      key: 'masuk',
      header: 'Jam masuk',
      render: (r) => r.absen_masuk || '—'
    },

    {
      key: 'pulang',
      header: 'Jam pulang',
      render: (r) => r.absen_pulang || '—'
    },

    {
      key: 'durasi',
      header: 'Durasi',
      render: duration
    },

    {
      key: 'status',
      header: 'Status kehadiran',

      render: (r) => (
        <Badge
          status={statusOf(
            r,
            r.tanggal || date,
            current,
            clock
          )}
        />
      )
    }
  ];

  const columns: Column<Row>[] =
    tab === 'data'
      ? [
          nameColumn,
          jobColumn,

          {
            key: 'aktif',
            header: 'Status karyawan',

            render: (r) => (
              <span
                className={`rounded-full px-3 py-1 text-xs ${
                  r.status_aktif === 'aktif'
                    ? 'bg-emerald-50 text-emerald-800'
                    : 'bg-gray-100 text-gray-600'
                }`}
              >
                {r.status_aktif === 'aktif'
                  ? 'Aktif'
                  : 'Nonaktif'}
              </span>
            )
          },

          action('data')
        ]

      : tab === 'jadwal'
      ? [
          nameColumn,
          jobColumn,
          shiftColumn,
          plannedColumn,
          action('jadwal')
        ]

      : [
          nameColumn,
          jobColumn,
          ...attendanceColumns,
          action('absensi')
        ];

  const recapColumns: Column<Row>[] = [
    {
      key: 'tanggal',
      header: 'Tanggal',
      render: (r) => r.tanggal || '—'
    },

    nameColumn,
    jobColumn,
    ...attendanceColumns
  ];

  // Ringkasan statistik
  const stats =
    tab === 'data'
      ? [
          ['Total karyawan', rows.length],
          ['Karyawan aktif', active.length],

          [
            'Operasional',
            active.filter(
              (r) => r.jabatan === 'Operasional'
            ).length
          ],

          [
            'Kurir',
            active.filter(
              (r) => r.jabatan === 'Kurir'
            ).length
          ]
        ]

      : tab === 'rekap'
      ? [
          [
            'Tercatat hadir',
            recapShown.filter(
              (r) => r.status_kehadiran === 'hadir'
            ).length
          ],

          [
            'Terlambat',
            recapShown.filter(
              (r) =>
                statusOf(
                  r,
                  r.tanggal || current,
                  current,
                  clock
                ) === 'Terlambat'
            ).length
          ],

          [
            'Izin / sakit',
            recapShown.filter(
              (r) =>
                r.status_kehadiran === 'izin' ||
                r.status_kehadiran === 'sakit'
            ).length
          ],

          [
            'Tidak hadir',
            recapShown.filter(
              (r) =>
                r.status_kehadiran === 'tidak_hadir'
            ).length
          ]
        ]

      : [
          ['Dijadwalkan', shiftCount],
          ['Hadir', totalHadir],
          ['Terlambat', count('Terlambat')],
          ['Izin / sakit', count('Izin') + count('Sakit')],
          ['Tidak hadir', count('Tidak hadir')],
          ['Libur', count('Libur')],
          ['Belum absen', count('Belum absen')]
        ];

  const busy =
    tab === 'rekap'
      ? recapLoading
      : loading;

  const failure =
    tab === 'rekap'
      ? recapError
      : error;

  return (
    <div>

      {/* HEADER */}
      <PageHeader
        title="Pengelolaan Karyawan"
        subtitle="Kelola tim Cafalana, jadwal kerja dan kehadiran."
        demo={false}
        actions={
          <Button
            variant="outline"
            icon={
              <RefreshCwIcon className="h-4 w-4" />
            }
            onClick={() =>
              setRevision((v) => v + 1)
            }
          >
            Segarkan
          </Button>
        }
      />

      {/* NAVIGASI TAB */}
      <div className="mb-5 flex flex-wrap gap-2 rounded-xl border border-softgray bg-white p-2">

        {tabs.map((item) => (

          <button
            key={item.id}
            type="button"
            aria-pressed={tab === item.id}
            disabled={saving}

            onClick={() => {
              setTab(item.id);
              setEditor(null);
              setNotice('');
            }}

            className={`rounded-lg px-4 py-2.5 text-sm font-medium transition-colors ${
              tab === item.id
                ? 'bg-plum text-white'
                : 'text-muted hover:bg-mist hover:text-plum'
            }`}
          >
            {item.label}
          </button>

        ))}

      </div>

      {/* TANGGAL DAN TOMBOL AKSI */}
      <div className="mb-5 flex flex-wrap items-center justify-between gap-4 rounded-xl border border-softgray bg-white p-4">

        {tab === 'data' ? (

          <div className="flex items-center gap-2 text-sm text-muted">

            <CalendarDaysIcon className="h-4 w-4 text-plum" />

            {longDate(current)} · {clock} WIB

          </div>

        ) : tab === 'rekap' ? (

          <label className="flex items-center gap-3 text-sm text-muted">

            Periode

            <input
              type="month"
              className={inputClass}
              value={month}
              disabled={saving}

              onChange={(e) => {
                if (e.target.value) {
                  setMonth(e.target.value);
                }
              }}
            />

          </label>

        ) : (

          <div className="flex flex-wrap items-center gap-2">

            <Button
              variant="outline"
              size="sm"
              aria-label="Hari sebelumnya"
              disabled={saving}

              onClick={() =>
                chooseDate(dayPlus(date, -1))
              }
            >
              <ChevronLeftIcon className="h-4 w-4" />
            </Button>

            <input
              type="date"
              aria-label="Tanggal"
              className="rounded-lg border border-softgray bg-white px-3 py-2 text-sm text-charcoal"
              value={date}
              disabled={saving}

              onChange={(e) =>
                chooseDate(e.target.value)
              }
            />

            <Button
              variant="outline"
              size="sm"
              aria-label="Hari berikutnya"
              disabled={saving}

              onClick={() =>
                chooseDate(dayPlus(date, 1))
              }
            >
              <ChevronRightIcon className="h-4 w-4" />
            </Button>

            <Button
              variant="secondary"
              size="sm"
              disabled={saving}

              onClick={() =>
                chooseDate(current)
              }
            >
              Hari ini
            </Button>

            <span className="text-xs text-muted">
              {longDate(date)} · WIB
            </span>

          </div>

        )}

        {tab === 'data' && (

          <Button
            icon={
              <PlusIcon className="h-4 w-4" />
            }
            disabled={saving}
            onClick={() => open('data')}
          >
            Tambah karyawan
          </Button>

        )}

        {tab === 'rekap' && (

          <Button
            variant="outline"
            icon={
              <DownloadIcon className="h-4 w-4" />
            }

            disabled={
              busy ||
              !!failure ||
              !recapShown.length
            }

            onClick={() =>
              downloadCSV(
                recapShown,
                month,
                current,
                clock
              )
            }
          >
            Ekspor CSV
          </Button>

        )}

      </div>

      {/* KARTU STATISTIK */}
      {!busy && !failure && (

        <div className="mb-5 grid grid-cols-2 gap-3 sm:grid-cols-4 xl:grid-cols-7">

          {stats.map(([label, value], i) => (

            <div
              key={label}

              className={`rounded-xl border p-4 ${
                i === 0
                  ? 'border-plum bg-plum text-white'
                  : 'border-softgray bg-white text-charcoal'
              }`}
            >

              <p
                className={`text-xs ${
                  i === 0
                    ? 'text-white/85'
                    : 'text-muted'
                }`}
              >
                {label}
              </p>

              <p className="mt-2 text-2xl font-semibold tabular-nums">
                {value}
              </p>

            </div>

          ))}

        </div>

      )}

      {/* NOTIFIKASI */}
      {notice && (

        <p
          role="status"
          className="mb-4 rounded-lg border border-emerald-200 bg-emerald-50 p-3 text-sm text-emerald-800"
        >
          {notice}
        </p>

      )}

      {/* FORMULIR TAMBAH DAN EDIT */}
      {editor && (

        <Panel
          className="mb-5"

          title={
            editor.kind === 'data'
              ? editor.id
                ? 'Edit karyawan'
                : 'Tambah karyawan'

              : editor.kind === 'jadwal'
              ? 'Atur jadwal'
              : 'Catat absensi manual'
          }

          description={
            editor.kind === 'data'
              ? undefined
              : editor.nama +
                ' · ' +
                longDate(editor.tanggal)
          }
        >

          <form
            onSubmit={save}
            className="grid gap-4 p-5 sm:grid-cols-2"
          >

            {editor.kind === 'data' ? (

              <>

                <label className="space-y-1 text-sm">

                  Nama karyawan

                  <input
                    className={inputClass}
                    required
                    maxLength={100}
                    value={editor.nama}

                    onChange={(e) =>
                      change({
                        nama: e.target.value
                      })
                    }
                  />

                </label>

                <label className="space-y-1 text-sm">

                  Jabatan

                  <input
                    className={inputClass}
                    required
                    maxLength={50}
                    list="cafalana-jabatan"
                    value={editor.jabatan}

                    onChange={(e) =>
                      change({
                        jabatan: e.target.value
                      })
                    }
                  />

                  <datalist id="cafalana-jabatan">

                    {roles.map((r) => (
                      <option key={r} value={r} />
                    ))}

                  </datalist>

                </label>

                <label className="space-y-1 text-sm">

                  Status

                  <select
                    className={inputClass}
                    value={editor.aktif}

                    onChange={(e) =>
                      change({
                        aktif: e.target.value as Editor['aktif']
                      })
                    }
                  >
                    <option value="aktif">
                      Aktif
                    </option>

                    <option value="nonaktif">
                      Nonaktif
                    </option>

                  </select>

                </label>

              </>

            ) : (

              <>

                {editor.kind === 'jadwal' ? (

                  <label className="space-y-1 text-sm">

                    Shift

                    <select
                      className={inputClass}
                      value={editor.shift}

                      onChange={(e) => {
                        const shift =
                          e.target.value as Shift;

                        const [masuk, pulang] =
                          shiftHours(
                            shift,
                            editor.jabatan
                          );

                        change({
                          shift,
                          masuk,
                          pulang
                        });
                      }}
                    >

                      {Object.entries(shiftLabels).map(
                        ([key, label]) => (

                          <option
                            key={key}
                            value={key}
                          >
                            {label}
                          </option>

                        )
                      )}

                    </select>

                  </label>

                ) : (

                  <label className="space-y-1 text-sm">

                    Status kehadiran

                    <select
                      className={inputClass}
                      value={editor.status}

                      onChange={(e) =>
                        change({
                          status:
                            e.target.value as Attendance
                        })
                      }
                    >
                      <option value="hadir">
                        Hadir
                      </option>

                      <option value="izin">
                        Izin
                      </option>

                      <option value="sakit">
                        Sakit
                      </option>

                      <option value="tidak_hadir">
                        Tidak hadir
                      </option>

                    </select>

                  </label>

                )}

                {(
                  (
                    editor.kind === 'jadwal' &&
                    editor.shift !== 'libur'
                  ) ||
                  (
                    editor.kind === 'absensi' &&
                    editor.status === 'hadir'
                  )
                ) && (

                  <>

                    <label className="space-y-1 text-sm">

                      Jam masuk (WIB)

                      <input
                        type="time"
                        className={inputClass}
                        value={editor.masuk}
                        required

                        onChange={(e) =>
                          change({
                            masuk: e.target.value
                          })
                        }
                      />

                    </label>

                    <label className="space-y-1 text-sm">

                      Jam pulang (WIB)

                      <input
                        type="time"
                        className={inputClass}
                        value={editor.pulang}
                        required={
                          editor.kind === 'jadwal'
                        }

                        onChange={(e) =>
                          change({
                            pulang: e.target.value
                          })
                        }
                      />

                    </label>

                  </>

                )}

                {editor.kind === 'absensi' && (

                  <label className="space-y-1 text-sm sm:col-span-2">

                    Keterangan

                    <textarea
                      rows={2}
                      maxLength={1000}
                      className={inputClass}
                      value={editor.catatan}

                      onChange={(e) =>
                        change({
                          catatan: e.target.value
                        })
                      }
                    />

                  </label>

                )}

              </>

            )}

            {formError && (

              <p
                role="alert"
                className="text-sm text-red-700 sm:col-span-2"
              >
                {formError}
              </p>

            )}

            <div className="flex gap-2 sm:col-span-2">

              <Button
                type="submit"
                loading={saving}
              >
                Simpan
              </Button>

              <Button
                variant="outline"
                disabled={saving}
                onClick={() => setEditor(null)}
              >
                Batal
              </Button>

            </div>

          </form>

        </Panel>

      )}

      {/* TABEL KARYAWAN */}
      <Panel

        title={
          tabs.find((t) => t.id === tab)?.label
        }

        description={
          tab === 'absensi'
            ? 'Atur jadwal terlebih dahulu. Status keterlambatan dihitung otomatis.'

            : tab === 'rekap'
            ? 'Riwayat jadwal dan absensi berdasarkan periode. Belum absen tidak dihitung sebagai tidak hadir.'

            : undefined
        }

        actions={

          <div className="flex flex-wrap gap-2">

            <label className="flex items-center gap-2 rounded-lg border border-softgray bg-white px-3">

              <SearchIcon className="h-4 w-4 text-muted" />

              <input
                aria-label="Cari karyawan"
                placeholder="Cari karyawan..."
                className="w-36 bg-transparent py-2 text-sm outline-none"
                value={search}

                onChange={(e) =>
                  setSearch(e.target.value)
                }
              />

            </label>

            <select
              aria-label="Filter jabatan"
              className="rounded-lg border border-softgray bg-white px-3 py-2 text-sm"
              value={role}

              onChange={(e) =>
                setRole(e.target.value)
              }
            >

              <option value="">
                Semua jabatan
              </option>

              {roles.map((r) => (

                <option key={r} value={r}>
                  {r}
                </option>

              ))}

            </select>

          </div>

        }
      >

        {busy ? (

          <p
            role="status"
            className="p-8 text-center text-sm text-muted"
          >
            Memuat data dari database…
          </p>

        ) : failure ? (

          <div
            role="alert"
            className="p-6 text-sm text-red-700"
          >

            {failure}

            <div className="mt-3">

              <Button
                variant="outline"

                onClick={() =>
                  setRevision((v) => v + 1)
                }
              >
                Coba lagi
              </Button>

            </div>

          </div>

        ) : tab === 'rekap' ? (

          <DataTable
            columns={recapColumns}
            rows={recapShown}

            rowKey={(r) =>
              r.id_karyawan + '-' + r.tanggal
            }

            caption="Rekap absensi karyawan"
            emptyTitle="Belum ada riwayat pada periode ini"
            minWidth={1120}
          />

        ) : (

          <DataTable
            columns={columns}
            rows={shown}

            rowKey={(r) =>
              String(r.id_karyawan)
            }

            caption="Data karyawan Cafalana"
            emptyTitle="Belum ada karyawan yang sesuai"

            minWidth={
              tab === 'absensi'
                ? 1100
                : 680
            }
          />

        )}

      </Panel>

      {(tab === 'absensi' || tab === 'rekap') && (

        <p className="mt-3 text-xs text-muted">

          Durasi adalah selisih jam masuk dan pulang,
          belum dikurangi waktu istirahat.
          Pencatatan saat ini manual,
          belum terhubung ke mesin fingerprint.

        </p>

      )}

    </div>
  );
}