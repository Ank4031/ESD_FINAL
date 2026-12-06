package billHistory.com.example.billHistory.dto;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.util.List;

public record BillResponse(
        Long billId,
        String description,
        BigDecimal amount,
        LocalDate dueDate,
        BigDecimal totalPaid,
        BigDecimal balance,
        boolean paid,
        List<PaymentResponse> payments
) {
}
