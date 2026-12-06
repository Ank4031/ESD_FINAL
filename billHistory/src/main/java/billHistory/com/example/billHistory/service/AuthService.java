package billHistory.com.example.billHistory.service;

import billHistory.com.example.billHistory.dto.LoginResponse;
import billHistory.com.example.billHistory.entity.Student;
import billHistory.com.example.billHistory.enums.Role;
import billHistory.com.example.billHistory.exception.ApiException;
import billHistory.com.example.billHistory.repository.StudentRepository;
import com.google.api.client.googleapis.auth.oauth2.GoogleIdToken;
import com.google.api.client.googleapis.auth.oauth2.GoogleIdTokenVerifier;
import com.google.api.client.http.javanet.NetHttpTransport;
import com.google.api.client.json.gson.GsonFactory;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class AuthService {

    private final GoogleIdTokenVerifier googleVerifier;
    private final List<String> adminEmails;
    private final StudentRepository studentRepository;
    private final JwtService jwtService;

    public AuthService(@Value("${app.google.client-id}") String googleClientId,
                       @Value("${app.admin-emails}") List<String> adminEmails,
                       StudentRepository studentRepository,
                       JwtService jwtService) {
        this.googleVerifier = new GoogleIdTokenVerifier.Builder(new NetHttpTransport(), GsonFactory.getDefaultInstance())
                .setAudience(List.of(googleClientId))
                .build();
        this.adminEmails = adminEmails;
        this.studentRepository = studentRepository;
        this.jwtService = jwtService;
    }

    /**
     * 1. Verify the Google ID token.
     * 2. Email in app.admin-emails -> ADMIN, any other Google account -> STUDENT (normal user).
     * 3. Return our own JWT.
     */
    public LoginResponse login(String idToken) {
        GoogleIdToken.Payload payload = verifyGoogleToken(idToken);
        String email = payload.getEmail();
        String googleName = (String) payload.get("name");

        if (adminEmails.stream().anyMatch(email::equalsIgnoreCase)) {
            return new LoginResponse(jwtService.generateToken(email, Role.ADMIN), googleName, email, Role.ADMIN, null);
        }

        // Roll number is shown only if this email is linked to a student record
        Student student = studentRepository.findByEmailIgnoreCase(email).orElse(null);
        String name = student != null ? student.getFullName() : googleName;
        String rollNumber = student != null ? student.getRollNumber() : null;
        return new LoginResponse(jwtService.generateToken(email, Role.STUDENT), name, email, Role.STUDENT, rollNumber);
    }

    private GoogleIdToken.Payload verifyGoogleToken(String idToken) {
        GoogleIdToken googleIdToken;
        try {
            googleIdToken = googleVerifier.verify(idToken);
        } catch (Exception exception) {
            googleIdToken = null;
        }
        if (googleIdToken == null) {
            throw new ApiException(HttpStatus.UNAUTHORIZED, "Invalid or expired Google token");
        }
        return googleIdToken.getPayload();
    }
}
