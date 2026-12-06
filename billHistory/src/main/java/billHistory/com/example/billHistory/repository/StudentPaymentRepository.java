package billHistory.com.example.billHistory.repository;

import billHistory.com.example.billHistory.entity.StudentPayment;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface StudentPaymentRepository extends JpaRepository<StudentPayment, Long> {

    // Every instalment the student has paid, oldest first
    List<StudentPayment> findByStudentIdOrderByPaymentDateAsc(Long studentId);
}
