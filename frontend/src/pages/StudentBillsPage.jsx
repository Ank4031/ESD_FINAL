import { useEffect, useState } from 'react'
import { fetchMyBills } from '../api/billApi.js'
import BillHistoryView from '../components/BillHistoryView.jsx'

const StudentBillsPage = () => {
  const [history, setHistory] = useState(null)
  const [error, setError] = useState('')

  useEffect(() => {
    fetchMyBills().then(({ data, error: fetchError }) => {
      if (fetchError) setError(fetchError)
      else setHistory(data)
    })
  }, [])

  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-bold">My Bill History</h1>
      {error && <p className="text-red-600">{error}</p>}
      {!error && !history && <p className="text-slate-500">Loading...</p>}
      {history && <BillHistoryView history={history} />}
    </div>
  )
}

export default StudentBillsPage
