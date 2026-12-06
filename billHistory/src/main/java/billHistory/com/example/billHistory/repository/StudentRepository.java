package billHistory.com.example.billHistory.repository;

import billHistory.com.example.billHistory.entity.Student;
import org.springframework.data.jpa.repository.EntityGraph;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.Optional;

public interface StudentRepository extends JpaRepository<Student, Long> {

    @EntityGraph(attributePaths = "domain")
    Optional<Student> findByEmailIgnoreCase(String email);

    @EntityGraph(attributePaths = "domain")
    Optional<Student> findByRollNumberIgnoreCase(String rollNumber);
}
