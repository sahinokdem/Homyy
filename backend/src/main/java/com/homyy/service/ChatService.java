package com.homyy.service;

import com.homyy.dto.ChatDtos.*;
import com.homyy.exception.ForbiddenException;
import com.homyy.exception.NotFoundException;
import com.homyy.model.ChatMessage;
import com.homyy.model.ChatRoom;
import com.homyy.model.User;
import com.homyy.repository.ChatMessageRepository;
import com.homyy.repository.ChatRoomRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
public class ChatService {

    private final ChatRoomRepository chatRoomRepository;
    private final ChatMessageRepository chatMessageRepository;

    public ChatService(ChatRoomRepository chatRoomRepository,
                       ChatMessageRepository chatMessageRepository) {
        this.chatRoomRepository = chatRoomRepository;
        this.chatMessageRepository = chatMessageRepository;
    }

    @Transactional(readOnly = true)
    public List<ChatRoomDto> myRooms(Long userId) {
        return chatRoomRepository.findAllForUser(userId)
                .stream().map(r -> ChatRoomDto.from(r, userId)).toList();
    }

    @Transactional(readOnly = true)
    public List<MessageDto> messages(Long roomId, Long userId) {
        requireMembership(roomId, userId);
        return chatMessageRepository.findByRoomIdOrderBySentAtAsc(roomId)
                .stream().map(MessageDto::from).toList();
    }

    @Transactional
    public MessageDto send(Long roomId, SendMessageRequest request, User sender) {
        ChatRoom room = requireMembership(roomId, sender.getId());
        ChatMessage message = ChatMessage.builder()
                .room(room)
                .sender(sender)
                .content(request.content().trim())
                .build();
        return MessageDto.from(chatMessageRepository.save(message));
    }

    private ChatRoom requireMembership(Long roomId, Long userId) {
        ChatRoom room = chatRoomRepository.findById(roomId)
                .orElseThrow(() -> new NotFoundException("Sohbet bulunamadı."));
        Long ownerId = room.getApplication().getListing().getOwner().getId();
        Long applicantId = room.getApplication().getApplicant().getId();
        if (!ownerId.equals(userId) && !applicantId.equals(userId)) {
            throw new ForbiddenException("Bu sohbete erişim yetkiniz yok.");
        }
        return room;
    }
}
