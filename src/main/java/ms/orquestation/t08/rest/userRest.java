package ms.orquestation.t08.rest;

import java.time.LocalDateTime;
import java.time.format.DateTimeFormatter;
import java.util.Map;

import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import ms.orquestation.t08.model.user;
import ms.orquestation.t08.service.userService;
import reactor.core.publisher.Flux;
import reactor.core.publisher.Mono;

@RestController
@CrossOrigin(origins = "http://localhost:4200")
@RequestMapping("api/user")
public class userRest {

    private final userService UserService;

    public userRest(userService userService) {
        UserService = userService;
    }

    @GetMapping
    public Flux<user> findAll() {
        return UserService.findAll();
    }

    @GetMapping("/{id}")
    public Mono<user> findById(@PathVariable Integer id) {
        return UserService.findById(id);
    }

    @PostMapping
    public Mono<user> createUser(@RequestBody user user) {
        return UserService.createUser(user);
    }

    @PutMapping("/{id}")
    public Mono<user> update (@RequestBody user user, @PathVariable Integer id) {
        user.setId(id);
        return UserService.updateUser(user);
    }

    @GetMapping("/status")
    public Mono<Map<String, Object>> getStatus() {
        return Mono.just(Map.of(
                "status", "UP",
                "message", "Servicio Operacional", // Esto aparecerá en el cuadro azul
                "version", "v1.0.8-stable",        // Esto aparecerá en el cuadro gris (font-mono)
                "timestamp", LocalDateTime.now().toString()
        ));
    }

    @GetMapping("/health")
    public Mono<Map<String, Object>> getHealth() {
        return Mono.just(Map.of(
                "status", "UP",
                "timestamp", LocalDateTime.now().format(DateTimeFormatter.ofPattern("yyyy-MM-dd HH:mm:ss"))
        ));
    }

}
