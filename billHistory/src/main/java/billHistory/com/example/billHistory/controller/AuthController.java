package billHistory.com.example.billHistory.controller;

import billHistory.com.example.billHistory.dto.LoginRequest;
import billHistory.com.example.billHistory.dto.LoginResponse;
import billHistory.com.example.billHistory.service.AuthService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequiredArgsConstructor
public class AuthController {

    private final AuthService authService;

    @PostMapping("/api/auth/google")
    public LoginResponse login(@Valid @RequestBody LoginRequest request) {
        return authService.login(request.idToken());
    }
}
