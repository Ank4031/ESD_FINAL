package billHistory.com.example.billHistory.dto;

import java.util.List;

public record BillHistoryResponse(
        String rollNumber,
        String name,
        String domain,
        List<BillResponse> bills
) {
}
