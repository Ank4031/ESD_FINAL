package billHistory.com.example.billHistory.exception;

import lombok.Getter;
import org.springframework.http.HttpStatus;

// One exception for all expected errors, e.g. new ApiException(HttpStatus.NOT_FOUND, "Student not found")
@Getter
public class ApiException extends RuntimeException {

    private final HttpStatus status;

    public ApiException(HttpStatus status, String message) {
        super(message);
        this.status = status;
    }
}
