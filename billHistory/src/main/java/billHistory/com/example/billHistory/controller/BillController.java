package billHistory.com.example.billHistory.controller;

import billHistory.com.example.billHistory.dto.BillHistoryResponse;
import billHistory.com.example.billHistory.service.BillService;
import lombok.RequiredArgsConstructor;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequiredArgsConstructor
public class BillController {

    private final BillService billService;

    // STUDENT: own bills; the student is taken from the JWT, never from the request
    @GetMapping("/api/student/bills")
    public BillHistoryResponse getMyBills(Authentication authentication) {
        return billService.getByEmail(authentication.getName());
    }

    // ADMIN: any student's bills by roll number
    @GetMapping("/api/admin/students/{rollNumber}/bills")
    public BillHistoryResponse getStudentBills(@PathVariable String rollNumber) {
        return billService.getByRollNumber(rollNumber.trim());
    }
}
