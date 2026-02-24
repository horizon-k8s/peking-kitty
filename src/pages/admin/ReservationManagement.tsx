import { useState } from 'react'
import { useAdminStore } from '../../stores/adminStore'
import { useLanguageStore } from '../../stores/languageStore'
import { translations } from '../../i18n'
import { ReservationStatus } from '../../types'

export default function ReservationManagement() {
  const { language } = useLanguageStore()
  const { reservations, updateReservation } = useAdminStore()
  const t = translations[language].admin
  const [filter, setFilter] = useState<ReservationStatus | 'all'>('all')
  const [dateFilter, setDateFilter] = useState(new Date().toISOString().split('T')[0])

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'confirmed': return 'bg-blue-100 text-blue-800'
      case 'seated': return 'bg-yellow-100 text-yellow-800'
      case 'completed': return 'bg-green-100 text-green-800'
      case 'no-show': return 'bg-red-100 text-red-800'
      default: return 'bg-gray-100 text-gray-800'
    }
  }

  const handleStatusChange = (id: string, newStatus: ReservationStatus) => {
    updateReservation(id, { status: newStatus })
  }

  const filteredReservations = reservations
    .filter(r => dateFilter === '' || r.date === dateFilter)
    .filter(r => filter === 'all' || r.status === filter)

  const statusOptions: ReservationStatus[] = ['confirmed', 'seated', 'completed', 'no-show']

  return (
    <div>
      <h1 className="text-3xl font-bold text-charcoal mb-8">{t.reservations}</h1>

      <div className="mb-6 flex gap-4 flex-wrap items-center">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            {language === 'zh' ? '日期' : language === 'es' ? 'Fecha' : 'Date'}
          </label>
          <input
            type="date"
            value={dateFilter}
            onChange={e => setDateFilter(e.target.value)}
            className="px-4 py-2 border border-gray-300 rounded-lg"
          />
        </div>
        <div className="flex gap-2 flex-wrap">
          <button
            onClick={() => setFilter('all')}
            className={`px-4 py-2 rounded-lg transition ${filter === 'all' ? 'bg-chinese-red text-white' : 'bg-gray-200 text-charcoal hover:bg-gray-300'}`}
          >
            {t.all}
          </button>
          {statusOptions.map(status => (
            <button
              key={status}
              onClick={() => setFilter(status)}
              className={`px-4 py-2 rounded-lg transition ${filter === status ? 'bg-chinese-red text-white' : 'bg-gray-200 text-charcoal hover:bg-gray-300'}`}
            >
              {t[status as keyof typeof t]}
            </button>
          ))}
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-md overflow-hidden">
        <table className="w-full">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-6 py-3 text-left text-sm font-medium text-gray-500">ID</th>
              <th className="px-6 py-3 text-left text-sm font-medium text-gray-500">{language === 'zh' ? '姓名' : language === 'es' ? 'Nombre' : 'Name'}</th>
              <th className="px-6 py-3 text-left text-sm font-medium text-gray-500">{language === 'zh' ? '联系方式' : language === 'es' ? 'Contacto' : 'Contact'}</th>
              <th className="px-6 py-3 text-left text-sm font-medium text-gray-500">{language === 'zh' ? '日期/时间' : language === 'es' ? 'Fecha/Hora' : 'Date/Time'}</th>
              <th className="px-6 py-3 text-left text-sm font-medium text-gray-500">{language === 'zh' ? '人数' : language === 'es' ? 'Comensales' : 'Party Size'}</th>
              <th className="px-6 py-3 text-left text-sm font-medium text-gray-500">{language === 'zh' ? '特殊要求' : language === 'es' ? 'Peticiones' : 'Special Requests'}</th>
              <th className="px-6 py-3 text-left text-sm font-medium text-gray-500">{t.status}</th>
              <th className="px-6 py-3 text-left text-sm font-medium text-gray-500">{t.actions}</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200">
            {filteredReservations.length === 0 ? (
              <tr>
                <td colSpan={8} className="px-6 py-8 text-center text-gray-500">
                  {language === 'zh' ? '暂无预订' : language === 'es' ? 'Sin reservas' : 'No reservations'}
                </td>
              </tr>
            ) : (
              filteredReservations.map(res => (
                <tr key={res.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4 font-medium text-charcoal">{res.id}</td>
                  <td className="px-6 py-4 text-charcoal">{res.name}</td>
                  <td className="px-6 py-4">
                    <p className="text-charcoal">{res.phone}</p>
                    <p className="text-sm text-gray-500">{res.email}</p>
                  </td>
                  <td className="px-6 py-4">
                    <p className="text-charcoal">{res.date}</p>
                    <p className="text-sm text-gray-500">{res.time}</p>
                  </td>
                  <td className="px-6 py-4 text-charcoal">{res.partySize}</td>
                  <td className="px-6 py-4 text-gray-500 text-sm">
                    {res.specialRequests || '-'}
                  </td>
                  <td className="px-6 py-4">
                    <span className={`px-2 py-1 text-xs rounded ${getStatusColor(res.status)}`}>
                      {t[res.status as keyof typeof t]}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <select
                      value={res.status}
                      onChange={e => handleStatusChange(res.id, e.target.value as ReservationStatus)}
                      className="px-3 py-1 border border-gray-300 rounded-lg text-sm focus:ring-chinese-red focus:border-chinese-red"
                    >
                      {statusOptions.map(status => (
                        <option key={status} value={status}>{t[status as keyof typeof t]}</option>
                      ))}
                    </select>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  )
}
