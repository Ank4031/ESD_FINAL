package billHistory.com.example.billHistory.dto;

public record ErrorResponse(
        int status,
        String message
) {
}
