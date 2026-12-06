package billHistory.com.example.billHistory.service;

import billHistory.com.example.billHistory.dto.BillHistoryResponse;
import billHistory.com.example.billHistory.dto.BillResponse;
import billHistory.com.example.billHistory.dto.PaymentResponse;
import billHistory.com.example.billHistory.entity.Bill;
import billHistory.com.example.billHistory.entity.Student;
import billHistory.com.example.billHistory.exception.ApiException;
import billHistory.com.example.billHistory.repository.BillRepository;
import billHistory.com.example.billHistory.repository.StudentRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;
import java.util.List;

@Service
@RequiredArgsConstructor
public class BillService {

    private final StudentRepository studentRepository;
    private final BillRepository billRepository;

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
        List<BillResponse> bills = billRepository.findByStudentIdOrderByDueDateDesc(student.getId())
                .stream()
                .map(this::toBillResponse)
                .toList();
        return new BillHistoryResponse(student.getRollNumber(), student.getName(), student.getDomain(), bills);
    }

    // Adds up all instalments to get the total paid and the remaining balance
    private BillResponse toBillResponse(Bill bill) {
        List<PaymentResponse> payments = bill.getPayments().stream()
                .map(payment -> new PaymentResponse(payment.getId(), payment.getAmount(), payment.getPaymentDate()))
                .toList();
        BigDecimal totalPaid = payments.stream().map(PaymentResponse::amount).reduce(BigDecimal.ZERO, BigDecimal::add);
        BigDecimal balance = bill.getAmount().subtract(totalPaid).max(BigDecimal.ZERO);

        return new BillResponse(bill.getId(), bill.getDescription(), bill.getAmount(), bill.getDueDate(),
                totalPaid, balance, balance.signum() == 0, payments);
    }
}
