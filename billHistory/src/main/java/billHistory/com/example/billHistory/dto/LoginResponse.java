package billHistory.com.example.billHistory.dto;

import billHistory.com.example.billHistory.enums.Role;

public record LoginResponse(
        String token,
        String name,
        String email,
        Role role,
        String rollNumber   // null for admins
) {
}
