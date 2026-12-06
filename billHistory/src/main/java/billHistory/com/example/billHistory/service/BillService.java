package billHistory.com.example.billHistory.service;

import billHistory.com.example.billHistory.dto.BillHistoryResponse;
import billHistory.com.example.billHistory.dto.BillResponse;
import billHistory.com.example.billHistory.dto.PaymentResponse;
import billHistory.com.example.billHistory.entity.Bill;
import billHistory.com.example.billHistory.entity.Student;
import billHistory.com.example.billHistory.entity.StudentPayment;
import billHistory.com.example.billHistory.exception.ApiException;
import billHistory.com.example.billHistory.repository.StudentBillRepository;
import billHistory.com.example.billHistory.repository.StudentPaymentRepository;
import billHistory.com.example.billHistory.repository.StudentRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;
import java.util.List;
import java.util.Map;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class BillService {

    private final StudentRepository studentRepository;
    private final StudentBillRepository studentBillRepository;
    private final StudentPaymentRepository studentPaymentRepository;

    @Transactional(readOnly = true)
    public BillHistoryResponse getByEmail(String email) {
        Student student = studentRepository.findByEmailIgnoreCase(email)
                .orElseThrow(() -> new ApiException(HttpStatus.NOT_FOUND,
                        "No student record is linked to " + email + ". Please contact the accounts department."));
        return buildHistory(student);
    }

    @Transactional(readOnly = true)
    public BillHistoryResponse getByRollNumber(String rollNumber) {
        Student student = studentRepository.findByRollNumberIgnoreCase(rollNumber)
                .orElseThrow(() -> new ApiException(HttpStatus.NOT_FOUND, "No student found with roll number " + rollNumber));
        return buildHistory(student);
    }

    private BillHistoryResponse buildHistory(Student student) {
        // This student's payments, grouped by the bill they were paid towards
        Map<Long, List<StudentPayment>> paymentsByBill = studentPaymentRepository
                .findByStudentIdOrderByPaymentDateAsc(student.getId())
                .stream()
                .collect(Collectors.groupingBy(payment -> payment.getBill().getId()));

        List<BillResponse> bills = studentBillRepository.findByStudentIdOrderByBillDeadlineDesc(student.getId())
                .stream()
                .map(studentBill -> toBillResponse(studentBill.getBill(),
                        paymentsByBill.getOrDefault(studentBill.getBill().getId(), List.of())))
                .toList();

        return new BillHistoryResponse(student.getRollNumber(), student.getFullName(),
                student.getDomain().getProgram(), bills);
    }

    // Total paid = sum of this student's instalments for the bill; balance = bill amount - total paid
    private BillResponse toBillResponse(Bill bill, List<StudentPayment> studentPayments) {
        List<PaymentResponse> payments = studentPayments.stream()
                .map(payment -> new PaymentResponse(payment.getId(), payment.getAmount(), payment.getPaymentDate()))
                .toList();
        BigDecimal totalPaid = payments.stream().map(PaymentResponse::amount).reduce(BigDecimal.ZERO, BigDecimal::add);
        BigDecimal balance = bill.getAmount().subtract(totalPaid).max(BigDecimal.ZERO);

        return new BillResponse(bill.getId(), bill.getDescription(), bill.getAmount(), bill.getDeadline(),
                totalPaid, balance, balance.signum() == 0, payments);
    }
}
