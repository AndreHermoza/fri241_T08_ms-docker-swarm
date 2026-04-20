package ms.orquestation.t08.repository;

import ms.orquestation.t08.model.user;
import org.springframework.data.repository.reactive.ReactiveCrudRepository;

public interface userRepository extends ReactiveCrudRepository<user, Integer> {
}
