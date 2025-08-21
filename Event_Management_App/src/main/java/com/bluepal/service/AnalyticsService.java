package com.bluepal.service;

import com.bluepal.model.Event;
import com.bluepal.model.Ticket;
import com.bluepal.repository.EventRepository;
import com.bluepal.repository.TicketRepository;
import org.springframework.stereotype.Service;

import java.util.HashMap;
import java.util.List;
import java.util.Map;

@Service
public class AnalyticsService {

    private final EventRepository eventRepository;
    private final TicketRepository ticketRepository;

    public AnalyticsService(EventRepository eventRepository, TicketRepository ticketRepository) {
        this.eventRepository = eventRepository;
        this.ticketRepository = ticketRepository;
    }

    public Map<String, Object> getAnalytics() {
        Map<String, Object> analytics = new HashMap<>();

        // Total events
        long totalEvents = eventRepository.count();

        // Total tickets sold
        long totalTickets = ticketRepository.count();

        // Total revenue
        List<Ticket> tickets = ticketRepository.findAll();
        double totalRevenue = tickets.stream()
                .mapToDouble(t -> {
                    Event e = eventRepository.findById(t.getEventId()).orElse(null);
                    return e != null ? e.getTicketPrice() : 0;
                })
                .sum();

        analytics.put("totalEvents", totalEvents);
        analytics.put("totalTicketsSold", totalTickets);
        analytics.put("totalRevenue", totalRevenue);

        return analytics;
    }
}
