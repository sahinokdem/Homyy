package com.homyy.controller;

import com.homyy.dto.ChatDtos.*;
import com.homyy.security.UserPrincipal;
import com.homyy.service.ChatService;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/chats")
public class ChatController {

    private final ChatService chatService;

    public ChatController(ChatService chatService) {
        this.chatService = chatService;
    }

    @GetMapping
    public ResponseEntity<List<ChatRoomDto>> myRooms(
            @AuthenticationPrincipal UserPrincipal principal) {
        return ResponseEntity.ok(chatService.myRooms(principal.getId()));
    }

    @GetMapping("/{roomId}/messages")
    public ResponseEntity<List<MessageDto>> messages(
            @PathVariable Long roomId,
            @AuthenticationPrincipal UserPrincipal principal) {
        return ResponseEntity.ok(chatService.messages(roomId, principal.getId()));
    }

    @PostMapping("/{roomId}/messages")
    public ResponseEntity<MessageDto> send(
            @PathVariable Long roomId,
            @Valid @RequestBody SendMessageRequest request,
            @AuthenticationPrincipal UserPrincipal principal) {
        MessageDto message = chatService.send(roomId, request, principal.getUser());
        return ResponseEntity.status(HttpStatus.CREATED).body(message);
    }
}
