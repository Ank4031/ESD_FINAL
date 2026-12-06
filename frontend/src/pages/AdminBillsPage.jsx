import { useState } from 'react'
import { fetchStudentBills } from '../api/billApi.js'
import BillHistoryView from '../components/BillHistoryView.jsx'

const AdminBillsPage = () => {
  const [rollNumber, setRollNumber] = useState('')
  const [history, setHistory] = useState(null)
  const [error, setError] = useState('')
  const [isLoading, setIsLoading] = useState(false)

  const handleSearch = async (event) => {
    event.preventDefault()
    setHistory(null)
    if (!rollNumber.trim()) return setError('Please enter a roll number')

    setError('')
    setIsLoading(true)
    const { data, error: fetchError } = await fetchStudentBills(rollNumber.trim())
    setIsLoading(false)
    if (fetchError) setError(fetchError)
    else setHistory(data)
  }

  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-bold">Student Bill History</h1>

      <form onSubmit={handleSearch} className="flex gap-3">
        <input
          value={rollNumber}
          onChange={(event) => setRollNumber(event.target.value)}
          placeholder="Roll number, e.g. IMT2020001"
          className="flex-1 rounded border border-slate-300 px-3 py-2 text-sm"
        />
        <button disabled={isLoading} className="rounded bg-blue-600 px-4 py-2 text-sm text-white disabled:bg-slate-300">
          {isLoading ? 'Searching...' : 'Search'}
        </button>
      </form>

      {error && <p className="text-red-600">{error}</p>}
      {history && <BillHistoryView history={history} />}
    </div>
  )
}

export default AdminBillsPage
