package ms.orquestation.t08.model;

import lombok.Data;
import org.springframework.data.annotation.Id;
import org.springframework.data.relational.core.mapping.Table;

@Data
@Table(name = "users")
public class user {
    @Id
    private int id;

    private String name;
    private String last_names;
    private String email;
    private String password;
}
