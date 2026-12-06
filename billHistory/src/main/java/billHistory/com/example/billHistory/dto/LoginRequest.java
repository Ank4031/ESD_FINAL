package billHistory.com.example.billHistory.dto;

import jakarta.validation.constraints.NotBlank;

public record LoginRequest(
        @NotBlank(message = "Google ID token is required")
        String idToken
) {
}
