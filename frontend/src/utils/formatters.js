export const formatCurrency = (amount) =>
  `Rs. ${(Number(amount) || 0).toLocaleString('en-IN', { minimumFractionDigits: 2 })}`

export const formatDate = (value) =>
  value ? new Date(value).toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' }) : '-'
