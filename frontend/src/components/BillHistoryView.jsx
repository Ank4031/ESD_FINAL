import { useState } from 'react'
import BillCard from './BillCard.jsx'

// Student details + "Due" / "Paid" tabs. Used by both the student and the admin page.
const BillHistoryView = ({ history }) => {
  const [showPaid, setShowPaid] = useState(false)

  const dueBills = history.bills.filter((bill) => !bill.paid)
  const paidBills = history.bills.filter((bill) => bill.paid)
  const visibleBills = showPaid ? paidBills : dueBills

  const tabClass = (active) =>
    `px-4 py-2 text-sm border-b-2 ${active ? 'border-blue-600 text-blue-700 font-medium' : 'border-transparent text-slate-500'}`

  return (
    <div className="space-y-4">
      <p className="text-sm text-slate-600">
        <b>{history.name}</b> · {history.rollNumber} · {history.domain}
      </p>

      <div className="flex border-b border-slate-200">
        <button className={tabClass(!showPaid)} onClick={() => setShowPaid(false)}>
          Due Bills ({dueBills.length})
        </button>
        <button className={tabClass(showPaid)} onClick={() => setShowPaid(true)}>
          Paid Bills ({paidBills.length})
        </button>
      </div>

      {visibleBills.length === 0 ? (
        <p className="py-8 text-center text-slate-500">{showPaid ? 'No paid bills yet.' : 'No dues pending.'}</p>
      ) : (
        visibleBills.map((bill) => <BillCard key={bill.billId} bill={bill} student={history} />)
      )}
    </div>
  )
}

export default BillHistoryView
