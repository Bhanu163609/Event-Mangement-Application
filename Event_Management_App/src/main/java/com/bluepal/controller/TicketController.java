package com.bluepal.controller;

import com.bluepal.model.Ticket;
import com.bluepal.service.TicketService;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/tickets")
public class TicketController {

    private final TicketService ticketService;

    public TicketController(TicketService ticketService) {
        this.ticketService = ticketService;
    }

    // USER: Purchase a ticket
    @PreAuthorize("hasAnyRole('USER', 'ADMIN')")
    @PostMapping("/purchase")
    public ResponseEntity<?> purchaseTicket(@RequestParam String eventId) {
        String userEmail = SecurityContextHolder.getContext().getAuthentication().getName();
        try {
            Ticket ticket = ticketService.purchaseTicketByEmail(userEmail, eventId);
            return ResponseEntity.ok(ticketService.enrichTicket(ticket));
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(e.getMessage());
        }
    }

    // USER: View only his tickets
    @PreAuthorize("hasRole('USER')")
    @GetMapping("/my-tickets")
    public ResponseEntity<List<Ticket>> getMyTickets() {
        String email = SecurityContextHolder.getContext().getAuthentication().getName();
        try {
            return ResponseEntity.ok(ticketService.getEnrichedTicketsByUserEmail(email));
        } catch (Exception e) {
            return ResponseEntity.status(404).body(null);
        }
    }

    // ADMIN: View all tickets for a specific event
    @PreAuthorize("hasRole('ADMIN')")
    @GetMapping("/event/{eventId}")
    public ResponseEntity<List<Ticket>> getEventTickets(@PathVariable String eventId) {
        return ResponseEntity.ok(ticketService.getEnrichedTicketsByEvent(eventId));
    }

    // ADMIN: View all tickets in the system
    @PreAuthorize("hasRole('ADMIN')")
    @GetMapping("/all")
    public ResponseEntity<List<Ticket>> getAllTickets() {
        return ResponseEntity.ok(ticketService.getAllEnrichedTickets());
    }
    
 // Cancel a ticket (USER: own ticket, ADMIN: any ticket)
    @PreAuthorize("hasAnyRole('USER', 'ADMIN')")
    @DeleteMapping("/{ticketId}")
    public ResponseEntity<?> cancelTicket(@PathVariable String ticketId) {
        String userEmail = SecurityContextHolder.getContext().getAuthentication().getName();
        try {
            ticketService.cancelTicket(ticketId, userEmail);
            return ResponseEntity.ok("Ticket cancelled successfully");
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(e.getMessage());
        }
    }

}
