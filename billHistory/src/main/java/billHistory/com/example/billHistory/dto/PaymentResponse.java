package billHistory.com.example.billHistory.dto;

import java.math.BigDecimal;
import java.time.LocalDate;

public record PaymentResponse(
        Long paymentId,
        BigDecimal amount,
        LocalDate paymentDate
) {
}
