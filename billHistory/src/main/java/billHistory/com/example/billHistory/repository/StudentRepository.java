package billHistory.com.example.billHistory.repository;

import billHistory.com.example.billHistory.entity.Student;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.Optional;

public interface StudentRepository extends JpaRepository<Student, Long> {

    Optional<Student> findByEmailIgnoreCase(String email);

    Optional<Student> findByRollNumberIgnoreCase(String rollNumber);
}
