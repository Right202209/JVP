package com.example.demo.service;

import com.example.demo.entity.User;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;
import java.util.concurrent.ConcurrentHashMap;
import java.util.concurrent.atomic.AtomicLong;

@Service
public class UserService {
    private final ConcurrentHashMap<Long, User> store = new ConcurrentHashMap<>();
    private final AtomicLong idGen = new AtomicLong(0);

    public UserService() {
        create(new User(null, "Alice", "alice@example.com"));
        create(new User(null, "Bob", "bob@example.com"));
    }

    public List<User> list() {
        return store.values().stream().toList();
    }

    public Optional<User> get(Long id) {
        return Optional.ofNullable(store.get(id));
    }

    public User create(User user) {
        long id = idGen.incrementAndGet();
        user.setId(id);
        store.put(id, user);
        return user;
    }

    public Optional<User> update(Long id, User user) {
        return get(id).map(existing -> {
            user.setId(id);
            store.put(id, user);
            return user;
        });
    }

    public boolean delete(Long id) {
        return store.remove(id) != null;
    }
}
