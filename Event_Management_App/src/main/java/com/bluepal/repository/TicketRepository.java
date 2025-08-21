package com.bluepal.repository;

import org.springframework.data.mongodb.repository.MongoRepository;
import com.bluepal.model.Ticket;
import java.util.List;

public interface TicketRepository extends MongoRepository<Ticket, String> {
    // Find all tickets booked by a user
    List<Ticket> findByUserId(String userId);

    // Find all tickets for a specific event (attendees)
    List<Ticket> findByEventId(String eventId);
}
