import { useState } from 'react'
import { useAdminStore } from '../../stores/adminStore'
import { useLanguageStore } from '../../stores/languageStore'
import { translations } from '../../i18n'
import { Staff, StaffRole } from '../../types'

const emptyStaff: Partial<Staff> = {
  name: '',
  role: 'server',
  phone: '',
  email: '',
}

export default function StaffManagement() {
  const { language } = useLanguageStore()
  const { staff, addStaff, updateStaff, deleteStaff } = useAdminStore()
  const t = translations[language].admin
  const [showModal, setShowModal] = useState(false)
  const [editingStaff, setEditingStaff] = useState<Partial<Staff> | null>(null)
  const [filter, setFilter] = useState<StaffRole | 'all'>('all')

  const getRoleLabel = (role: StaffRole) => {
    const roleLabels: Record<StaffRole, string> = {
      manager: t.manager,
      chef: t.chef,
      server: t.server,
      cashier: t.cashier,
    }
    return roleLabels[role]
  }

  const getRoleColor = (role: StaffRole) => {
    switch (role) {
      case 'manager': return 'bg-purple-100 text-purple-800'
      case 'chef': return 'bg-orange-100 text-orange-800'
      case 'server': return 'bg-blue-100 text-blue-800'
      case 'cashier': return 'bg-green-100 text-green-800'
      default: return 'bg-gray-100 text-gray-800'
    }
  }

  const handleSave = () => {
    if (!editingStaff) return
    
    if (editingStaff.id) {
      updateStaff(editingStaff.id, editingStaff)
    } else {
      const newStaff: Staff = {
        ...editingStaff as Staff,
        id: Date.now().toString(),
      }
      addStaff(newStaff)
    }
    setShowModal(false)
    setEditingStaff(null)
  }

  const handleEdit = (s: Staff) => {
    setEditingStaff(s)
    setShowModal(true)
  }

  const handleDelete = (id: string) => {
    if (confirm(language === 'zh' ? '确定删除？' : language === 'es' ? '¿Eliminar?' : 'Delete this staff member?')) {
      deleteStaff(id)
    }
  }

  const roles: StaffRole[] = ['manager', 'chef', 'server', 'cashier']
  const filteredStaff = filter === 'all' ? staff : staff.filter(s => s.role === filter)

  return (
    <div>
      <div className="flex items-center justify-between mb-8">
        <h1 className="text-3xl font-bold text-charcoal">{t.staff}</h1>
        <button
          onClick={() => { setEditingStaff(emptyStaff); setShowModal(true) }}
          className="px-4 py-2 bg-chinese-red text-white rounded-lg hover:bg-red-700 transition"
        >
          + {t.addStaff}
        </button>
      </div>

      <div className="mb-6 flex gap-2 flex-wrap">
        <button
          onClick={() => setFilter('all')}
          className={`px-4 py-2 rounded-lg transition ${filter === 'all' ? 'bg-chinese-red text-white' : 'bg-gray-200 text-charcoal hover:bg-gray-300'}`}
        >
          {t.all}
        </button>
        {roles.map(role => (
          <button
            key={role}
            onClick={() => setFilter(role)}
            className={`px-4 py-2 rounded-lg transition ${filter === role ? 'bg-chinese-red text-white' : 'bg-gray-200 text-charcoal hover:bg-gray-300'}`}
          >
            {getRoleLabel(role)}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredStaff.map(s => (
          <div key={s.id} className="bg-white rounded-xl shadow-md p-6">
            <div className="flex items-center gap-4 mb-4">
              <div className="w-16 h-16 bg-chinese-red/10 rounded-full flex items-center justify-center text-3xl">🐱</div>
              <div>
                <h3 className="text-xl font-bold text-charcoal">{s.name}</h3>
                <span className={`px-2 py-1 text-xs rounded ${getRoleColor(s.role)}`}>
                  {getRoleLabel(s.role)}
                </span>
              </div>
            </div>
            <div className="space-y-2 text-sm text-gray-600">
              <p>📞 {s.phone}</p>
              <p>✉️ {s.email}</p>
            </div>
            <div className="flex gap-2 mt-4">
              <button
                onClick={() => handleEdit(s)}
                className="flex-1 px-3 py-2 bg-blue-500 text-white rounded hover:bg-blue-600 transition text-sm"
              >
                {t.edit}
              </button>
              <button
                onClick={() => handleDelete(s.id)}
                className="flex-1 px-3 py-2 bg-red-500 text-white rounded hover:bg-red-600 transition text-sm"
              >
                {t.delete}
              </button>
            </div>
          </div>
        ))}
      </div>

      {showModal && editingStaff && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-xl shadow-xl max-w-md w-full">
            <div className="p-6">
              <h2 className="text-2xl font-bold text-charcoal mb-6">
                {editingStaff.id ? t.editStaff : t.addStaff}
              </h2>
              
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">{t.staffName}</label>
                  <input
                    type="text"
                    value={editingStaff.name || ''}
                    onChange={e => setEditingStaff({ ...editingStaff, name: e.target.value })}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">{t.role}</label>
                  <select
                    value={editingStaff.role || 'server'}
                    onChange={e => setEditingStaff({ ...editingStaff, role: e.target.value as StaffRole })}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg"
                  >
                    {roles.map(role => (
                      <option key={role} value={role}>{getRoleLabel(role)}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">{t.phone || 'Phone'}</label>
                  <input
                    type="tel"
                    value={editingStaff.phone || ''}
                    onChange={e => setEditingStaff({ ...editingStaff, phone: e.target.value })}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">{t.email || 'Email'}</label>
                  <input
                    type="email"
                    value={editingStaff.email || ''}
                    onChange={e => setEditingStaff({ ...editingStaff, email: e.target.value })}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg"
                  />
                </div>
              </div>

              <div className="flex gap-4 mt-6">
                <button
                  onClick={handleSave}
                  className="flex-1 py-3 bg-chinese-red text-white font-bold rounded-lg hover:bg-red-700 transition"
                >
                  {t.save}
                </button>
                <button
                  onClick={() => { setShowModal(false); setEditingStaff(null) }}
                  className="flex-1 py-3 bg-gray-300 text-charcoal font-bold rounded-lg hover:bg-gray-400 transition"
                >
                  {t.cancel}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
