package com.bluepal.service;

import org.springframework.stereotype.Service;
import com.bluepal.repository.EventRepository;
import com.bluepal.model.Event;

import java.util.List;
import java.util.Optional;

@Service
public class EventService {

    private final EventRepository eventRepository;

    public EventService(EventRepository eventRepository) {
        this.eventRepository = eventRepository;
    }

    // Create new event
    public Event createEvent(Event event) {
        event.setTicketsSold(0); // Initialize tickets sold
        return eventRepository.save(event);
    }

    // Update event (check existence first)
    public Event updateEvent(Event event) {
        Optional<Event> existingEvent = eventRepository.findById(event.getId());
        if (existingEvent.isEmpty()) {
            throw new RuntimeException("Event not found"); // or return null
        }
        return eventRepository.save(event);
    }

    // Get all events
    public List<Event> getAllEvents() {
        return eventRepository.findAll();
    }

    // Get event by ID
    public Optional<Event> getEventById(String id) {
        return eventRepository.findById(id);
    }

    // Delete event
    public void deleteEvent(String id) {
        eventRepository.deleteById(id);
    }
}
