package com.homyy.dto;

import com.homyy.model.ChatMessage;
import com.homyy.model.ChatRoom;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;

import java.time.Instant;

public class ChatDtos {

    public record SendMessageRequest(
            @NotBlank(message = "Mesaj boş olamaz.")
            @Size(max = 2000, message = "Mesaj en fazla 2000 karakter olabilir.")
            String content
    ) {}

    public record MessageDto(Long id, Long senderId, String senderName,
                             String content, Instant sentAt) {
        public static MessageDto from(ChatMessage m) {
            return new MessageDto(m.getId(), m.getSender().getId(),
                    m.getSender().getFullName(), m.getContent(), m.getSentAt());
        }
    }

    public record ChatRoomDto(Long id, Long listingId, String listingTitle,
                              Long otherUserId, String otherUserName, Instant createdAt) {
        public static ChatRoomDto from(ChatRoom room, Long currentUserId) {
            var app = room.getApplication();
            var owner = app.getListing().getOwner();
            var applicant = app.getApplicant();
            var other = owner.getId().equals(currentUserId) ? applicant : owner;
            return new ChatRoomDto(room.getId(),
                    app.getListing().getId(), app.getListing().getTitle(),
                    other.getId(), other.getFullName(), room.getCreatedAt());
        }
    }
}
