package com.bluepal.dto;

import lombok.AllArgsConstructor;
import lombok.Data;
import java.time.LocalDateTime;

@Data
@AllArgsConstructor
public class TicketResponse {
    private String id;
    private String eventId;
    private String eventName;
    private String userId;
    private LocalDateTime purchaseDate;
}
