import axiosInstance from './axiosInstance.js'
import { asyncHandler } from '../utils/asyncHandler.js'

// Both return { rollNumber, name, domain, bills: [{ billId, description, amount, dueDate, totalPaid, balance, paid, payments }] }
export const fetchMyBills = asyncHandler(() => axiosInstance.get('/student/bills'))

export const fetchStudentBills = asyncHandler((rollNumber) =>
  axiosInstance.get(`/admin/students/${encodeURIComponent(rollNumber)}/bills`),
)
