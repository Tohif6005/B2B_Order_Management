package B2B.Order.Management.config;

import B2B.Order.Management.entity.User;
import B2B.Order.Management.repository.UserRepository;

import org.springframework.boot.CommandLineRunner;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;

@Component
public class EmployeeUserInitializer implements CommandLineRunner {

    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;

    public EmployeeUserInitializer(
            UserRepository userRepository,
            PasswordEncoder passwordEncoder) {
        this.userRepository = userRepository;
        this.passwordEncoder = passwordEncoder;
    }

    @Override
    public void run(String... args) {

        String username = "Employee";
        String password = System.getenv("EMPLOYEE_PASSWORD");

        if (password == null || password.isBlank()) {
            System.out.println("Employee setup skipped: password missing.");
            return;
        }

        if (userRepository.findByUsername(username).isPresent()) {
            System.out.println("Employee account already exists.");
            return;
        }

        User employee = new User();
        employee.setUsername(username);
        employee.setPassword(passwordEncoder.encode(password));
        employee.setRole("EMPLOYEE");

        userRepository.save(employee);

        System.out.println("Employee account created successfully.");
    }
}