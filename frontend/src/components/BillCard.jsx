import { formatCurrency, formatDate } from '../utils/formatters.js'
import { downloadFeeReceipt } from '../utils/receiptGenerator.js'

// One bill: amounts, every instalment with the total, and the receipt download
const BillCard = ({ bill, student }) => (
  <div className="rounded-lg border border-slate-200 bg-white p-5 space-y-4">
    <div className="flex flex-wrap items-start justify-between gap-4">
      <div>
        <h3 className="font-semibold">{bill.description}</h3>
        <p className="text-xs text-slate-500">Due {formatDate(bill.dueDate)}</p>
      </div>
      <div className="flex gap-6 text-sm">
        <p>Amount: <b>{formatCurrency(bill.amount)}</b></p>
        <p>Paid: <b className="text-green-700">{formatCurrency(bill.totalPaid)}</b></p>
        <p>Balance: <b className="text-red-600">{formatCurrency(bill.balance)}</b></p>
      </div>
    </div>

    {bill.payments.length === 0 ? (
      <p className="text-sm text-slate-500">No payments made yet.</p>
    ) : (
      <table className="w-full text-sm">
        <thead>
          <tr className="text-left text-slate-500 border-b">
            <th className="py-1">Instalment</th>
            <th className="py-1">Date</th>
            <th className="py-1 text-right">Amount</th>
          </tr>
        </thead>
        <tbody>
          {bill.payments.map((payment, index) => (
            <tr key={payment.paymentId} className="border-b border-slate-100">
              <td className="py-1">#{index + 1}</td>
              <td className="py-1">{formatDate(payment.paymentDate)}</td>
              <td className="py-1 text-right">{formatCurrency(payment.amount)}</td>
            </tr>
          ))}
          <tr className="font-semibold">
            <td className="pt-1" colSpan={2}>Total Paid</td>
            <td className="pt-1 text-right">{formatCurrency(bill.totalPaid)}</td>
          </tr>
        </tbody>
      </table>
    )}

    <button
      onClick={() => downloadFeeReceipt(student, bill)}
      disabled={bill.payments.length === 0}
      className="rounded bg-blue-600 px-3 py-1.5 text-sm text-white hover:bg-blue-700 disabled:bg-slate-300"
    >
      Download Receipt
    </button>
  </div>
)

export default BillCard
