package com.bluepal.service;

import org.springframework.stereotype.Service;
import com.bluepal.repository.TicketRepository;
import com.bluepal.repository.EventRepository;
import com.bluepal.repository.UserRepository;
import com.bluepal.model.Ticket;
import com.bluepal.model.Event;
import com.bluepal.model.User;

import java.time.LocalDateTime;
import java.util.List;
import java.util.Optional;
import java.util.stream.Collectors;

@Service
public class TicketService {

    private final TicketRepository ticketRepository;
    private final EventRepository eventRepository;
    private final UserRepository userRepository;

    public TicketService(TicketRepository ticketRepository, EventRepository eventRepository, UserRepository userRepository) {
        this.ticketRepository = ticketRepository;
        this.eventRepository = eventRepository;
        this.userRepository = userRepository;
    }

    // Purchase a ticket using user email
    public Ticket purchaseTicketByEmail(String email, String eventId) throws Exception {
        User user = userRepository.findByEmail(email);
        if (user == null) throw new Exception("User not found");

        Optional<Event> eventOpt = eventRepository.findById(eventId);
        if (eventOpt.isEmpty()) throw new Exception("Event not found");

        Event event = eventOpt.get();
        if (event.getTicketsSold() >= event.getCapacity()) throw new Exception("Tickets are sold out");

        // Increment tickets sold
        event.setTicketsSold(event.getTicketsSold() + 1);
        eventRepository.save(event);

        // Create and save ticket
        Ticket ticket = new Ticket();
        ticket.setUserId(user.getId());
        ticket.setEventId(eventId);
        ticket.setPurchaseDate(LocalDateTime.now());

        return ticketRepository.save(ticket);
    }

    // 🔹 Enrich single ticket with event details
    public Ticket enrichTicket(Ticket ticket) {
        if (ticket == null) return null;

        eventRepository.findById(ticket.getEventId()).ifPresent(event -> {
            ticket.setEventName(event.getName());
            ticket.setEventPrice(event.getTicketPrice());
            ticket.setEventDate(event.getDate().atStartOfDay());  // LocalDate → LocalDateTime ✅
        });

        return ticket;
    }

    // 🔹 Enrich list of tickets
    private List<Ticket> enrichTickets(List<Ticket> tickets) {
        return tickets.stream().map(this::enrichTicket).collect(Collectors.toList());
    }

    // Get enriched tickets booked by a user
    public List<Ticket> getEnrichedTicketsByUserEmail(String email) throws Exception {
        User user = userRepository.findByEmail(email);
        if (user == null) throw new Exception("User not found with email: " + email);
        return enrichTickets(ticketRepository.findByUserId(user.getId()));
    }

    // Get enriched tickets for an event
    public List<Ticket> getEnrichedTicketsByEvent(String eventId) {
        return enrichTickets(ticketRepository.findByEventId(eventId));
    }

    // Get all enriched tickets
    public List<Ticket> getAllEnrichedTickets() {
        return enrichTickets(ticketRepository.findAll());
    }
    
 // Cancel a ticket
    public void cancelTicket(String ticketId, String userEmail) throws Exception {
        Optional<Ticket> ticketOpt = ticketRepository.findById(ticketId);
        if (ticketOpt.isEmpty()) throw new Exception("Ticket not found");

        Ticket ticket = ticketOpt.get();
        User user = userRepository.findByEmail(userEmail);
        if (user == null) throw new Exception("User not found");

        // Only allow cancellation if user owns the ticket or is ADMIN
        if (!ticket.getUserId().equals(user.getId()) && !user.getRole().equals("ADMIN")) {
            throw new Exception("Not authorized to cancel this ticket");
        }

        // Decrement event's ticketsSold
        Optional<Event> eventOpt = eventRepository.findById(ticket.getEventId());
        eventOpt.ifPresent(event -> {
            event.setTicketsSold(Math.max(event.getTicketsSold() - 1, 0));
            eventRepository.save(event);
        });

        // Delete ticket
        ticketRepository.deleteById(ticketId);
    }

}
