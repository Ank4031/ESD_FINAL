import { formatCurrency, formatDate } from './formatters.js'

// Builds a PDF fee receipt for one bill: every instalment plus the total paid.
// jsPDF is loaded only when a receipt is downloaded.
export const downloadFeeReceipt = async (student, bill) => {
  const { jsPDF } = await import('jspdf')
  const pdf = new jsPDF()
  let y = 20
  const line = (text, x = 20) => {
    pdf.text(text, x, y)
    y += 8
  }

  pdf.setFontSize(16)
  line('Academic ERP - Fee Receipt')
  pdf.setFontSize(11)
  y += 4
  line(`Student: ${student.name} (${student.rollNumber})`)
  line(`Domain: ${student.domain}`)
  line(`Bill: ${bill.description}`)
  line(`Bill Amount: ${formatCurrency(bill.amount)}    Due Date: ${formatDate(bill.dueDate)}`)
  y += 4
  line('Instalments:')
  bill.payments.forEach((payment, index) =>
    line(`${index + 1}.  ${formatDate(payment.paymentDate)}    ${formatCurrency(payment.amount)}`, 26),
  )
  y += 4
  line(`Total Paid: ${formatCurrency(bill.totalPaid)}`)
  line(`Balance: ${formatCurrency(bill.balance)}`)

  pdf.save(`Receipt_${student.rollNumber}_${bill.billId}.pdf`)
}
