package com.bluepal.repository;

import org.springframework.data.mongodb.repository.MongoRepository;
import com.bluepal.model.Event;

public interface EventRepository extends MongoRepository<Event, String> {
    // Optional: find event by name
    Event findByName(String name);
}