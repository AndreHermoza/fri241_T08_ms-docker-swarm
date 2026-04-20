package ms.orquestation.t08.service;

import lombok.extern.slf4j.Slf4j;
import ms.orquestation.t08.model.user;
import ms.orquestation.t08.repository.userRepository;
import org.springframework.stereotype.Service;
import reactor.core.publisher.Flux;
import reactor.core.publisher.Mono;

@Slf4j
@Service
public class userService {

    private final userRepository userRepo;

    public userService(userRepository userRepo) {
        this.userRepo = userRepo;
    }

    public Flux<user> findAll() {
        log.info("listando usuarios");
        return userRepo.findAll();
    }

    public Mono<user> findById(Integer id) {
        return userRepo.findById(id);
    }

    public Mono<user> createUser(user user) {
        return userRepo.save(user);
    }

    public Mono<user> updateUser(user user) {
        return userRepo.save(user);

    }

}
