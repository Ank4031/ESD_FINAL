package billHistory.com.example.billHistory.repository;

import billHistory.com.example.billHistory.entity.StudentBill;
import org.springframework.data.jpa.repository.EntityGraph;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface StudentBillRepository extends JpaRepository<StudentBill, Long> {

    // Bills assigned to the student, latest deadline first, with the bill loaded in the same query
    @EntityGraph(attributePaths = "bill")
    List<StudentBill> findByStudentIdOrderByBillDeadlineDesc(Long studentId);
}
