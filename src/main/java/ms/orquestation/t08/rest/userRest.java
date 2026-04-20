package ms.orquestation.t08.rest;

import ms.orquestation.t08.model.user;
import ms.orquestation.t08.service.userService;
import org.springframework.web.bind.annotation.*;
import reactor.core.publisher.Flux;
import reactor.core.publisher.Mono;

@RestController
@CrossOrigin(origins = "*")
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
}
