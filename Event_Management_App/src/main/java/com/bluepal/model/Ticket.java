package com.bluepal.model;

import java.time.LocalDateTime;
import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.mapping.Document;
import lombok.*;
import com.fasterxml.jackson.annotation.JsonFormat;

@Document(collection = "tickets")
@Data
@NoArgsConstructor
@AllArgsConstructor
public class Ticket {
    @Id
    private String id;
    private String eventId;
    private String userId;

    @JsonFormat(pattern = "yyyy-MM-dd'T'HH:mm:ss")
    private LocalDateTime purchaseDate;

    // 🔹 Extra fields for frontend (not stored in Mongo)
    private transient String eventName;
    private transient Double eventPrice;
    private transient LocalDateTime eventDate;
}
