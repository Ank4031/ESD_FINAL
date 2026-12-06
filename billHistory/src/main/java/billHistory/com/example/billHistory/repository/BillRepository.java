package billHistory.com.example.billHistory.repository;

import billHistory.com.example.billHistory.entity.Bill;
import org.springframework.data.jpa.repository.EntityGraph;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface BillRepository extends JpaRepository<Bill, Long> {

    // Loads the student's bills together with their instalments
    @EntityGraph(attributePaths = "payments")
    List<Bill> findByStudentIdOrderByDueDateDesc(Long studentId);
}
