import React, { useState, useRef } from 'react';
import {
  StyleSheet, View, Text, FlatList, TextInput, Pressable, Platform, KeyboardAvoidingView,
} from 'react-native';
import { Image } from 'expo-image';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useLocalSearchParams, router } from 'expo-router';
import * as Haptics from 'expo-haptics';
import Colors from '@/constants/colors';
import { PROFESSIONALS, CHAT_MESSAGES, ChatMessage } from '@/lib/data';

function MessageBubble({ message }: { message: ChatMessage }) {
  const isUser = message.sender === 'user';

  return (
    <View style={[styles.bubbleRow, isUser && styles.bubbleRowUser]}>
      <View style={[styles.bubble, isUser ? styles.bubbleUser : styles.bubblePro]}>
        <Text style={[styles.bubbleText, isUser && styles.bubbleTextUser]}>{message.text}</Text>
        <Text style={[styles.bubbleTime, isUser && styles.bubbleTimeUser]}>{message.time}</Text>
      </View>
    </View>
  );
}

export default function ChatScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const insets = useSafeAreaInsets();
  const [messages, setMessages] = useState<ChatMessage[]>(CHAT_MESSAGES);
  const [inputText, setInputText] = useState('');
  const flatListRef = useRef<FlatList>(null);

  const professional = PROFESSIONALS.find((p) => p.id === id);

  const handleSend = () => {
    if (!inputText.trim()) return;
    if (Platform.OS !== 'web') Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);

    const newMsg: ChatMessage = {
      id: Date.now().toString() + Math.random().toString(36).substr(2, 9),
      text: inputText.trim(),
      sender: 'user',
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };
    setMessages((prev) => [...prev, newMsg]);
    setInputText('');

    setTimeout(() => {
      const reply: ChatMessage = {
        id: Date.now().toString() + Math.random().toString(36).substr(2, 9),
        text: 'Thank you for your message! I will get back to you shortly.',
        sender: 'professional',
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      };
      setMessages((prev) => [...prev, reply]);
    }, 1500);
  };

  const webTopInset = Platform.OS === 'web' ? 67 : 0;
  const hasMessages = messages.length > 0;

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      keyboardVerticalOffset={0}
    >
      <View style={[styles.topHeader, { paddingTop: (Platform.OS === 'web' ? webTopInset : insets.top) + 4 }]}>
        <View style={styles.logoRow}>
          <View style={styles.logoContainer}>
            <Ionicons name="home" size={16} color={Colors.primary} />
          </View>
          <Text style={styles.logoText}>APNAGHAR</Text>
        </View>
        <Text style={styles.headerTitle}>Messages</Text>
      </View>

      {professional && (
        <View style={styles.chatHeader}>
          <Image source={{ uri: professional.avatar }} style={styles.chatAvatar} contentFit="cover" transition={200} />
          <View style={styles.chatHeaderInfo}>
            <Text style={styles.chatName}>{professional.name}</Text>
            <Text style={styles.chatProfession}>{professional.profession}</Text>
          </View>
          <View style={styles.chatHeaderActions}>
            <Pressable style={styles.chatHeaderBtn} hitSlop={8}>
              <Ionicons name="call" size={20} color={Colors.charcoal} />
            </Pressable>
            <Pressable style={styles.chatHeaderBtn} hitSlop={8}>
              <Ionicons name="videocam" size={20} color={Colors.charcoal} />
            </Pressable>
            <Pressable style={styles.chatHeaderBtn} onPress={() => router.back()} hitSlop={8}>
              <Ionicons name="close" size={20} color={Colors.charcoal} />
            </Pressable>
          </View>
        </View>
      )}

      {!hasMessages && professional ? (
        <View style={styles.emptyChat}>
          <Text style={styles.emptyChatText}>Start a conversation with {professional.name}</Text>
        </View>
      ) : (
        <FlatList
          ref={flatListRef}
          data={messages}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => <MessageBubble message={item} />}
          contentContainerStyle={styles.messagesList}
          showsVerticalScrollIndicator={false}
          onContentSizeChange={() => flatListRef.current?.scrollToEnd({ animated: true })}
        />
      )}

      <View style={[styles.inputBar, { paddingBottom: Platform.OS === 'web' ? 34 : Math.max(insets.bottom, 12) }]}>
        <View style={styles.inputContainer}>
          <TextInput
            style={styles.input}
            placeholder="Type a message..."
            placeholderTextColor={Colors.mediumGray}
            value={inputText}
            onChangeText={setInputText}
            multiline
            maxLength={500}
          />
        </View>
        <Pressable
          style={[styles.sendBtn, !inputText.trim() && styles.sendBtnDisabled]}
          onPress={handleSend}
          disabled={!inputText.trim()}
        >
          <Ionicons name="send" size={18} color="#fff" />
        </Pressable>
      </View>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.white,
  },
  topHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingBottom: 10,
    backgroundColor: Colors.white,
  },
  logoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  logoContainer: {
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: '#E3F2FD',
    alignItems: 'center',
    justifyContent: 'center',
  },
  logoText: {
    fontSize: 17,
    fontFamily: 'Poppins_700Bold',
    color: Colors.charcoal,
    letterSpacing: 0.5,
  },
  headerTitle: {
    fontSize: 15,
    fontFamily: 'Poppins_600SemiBold',
    color: Colors.charcoal,
  },
  chatHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 12,
    marginHorizontal: 16,
    marginBottom: 8,
    backgroundColor: Colors.white,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: Colors.lightGray,
    gap: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.04,
    shadowRadius: 6,
    elevation: 1,
  },
  chatAvatar: {
    width: 44,
    height: 44,
    borderRadius: 22,
  },
  chatHeaderInfo: {
    flex: 1,
  },
  chatName: {
    fontSize: 16,
    fontFamily: 'Poppins_600SemiBold',
    color: Colors.charcoal,
  },
  chatProfession: {
    fontSize: 12,
    fontFamily: 'Poppins_400Regular',
    color: Colors.darkGray,
  },
  chatHeaderActions: {
    flexDirection: 'row',
    gap: 14,
  },
  chatHeaderBtn: {
    padding: 4,
  },
  emptyChat: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 40,
  },
  emptyChatText: {
    fontSize: 15,
    fontFamily: 'Poppins_400Regular',
    color: Colors.darkGray,
    textAlign: 'center',
    lineHeight: 22,
  },
  messagesList: {
    padding: 16,
    paddingBottom: 8,
  },
  bubbleRow: {
    marginBottom: 10,
    flexDirection: 'row',
    justifyContent: 'flex-start',
  },
  bubbleRowUser: {
    justifyContent: 'flex-end',
  },
  bubble: {
    maxWidth: '78%',
    padding: 12,
    borderRadius: 18,
    gap: 4,
  },
  bubblePro: {
    backgroundColor: Colors.offWhite,
    borderBottomLeftRadius: 4,
  },
  bubbleUser: {
    backgroundColor: Colors.primary,
    borderBottomRightRadius: 4,
  },
  bubbleText: {
    fontSize: 14,
    fontFamily: 'Poppins_400Regular',
    color: Colors.charcoal,
    lineHeight: 20,
  },
  bubbleTextUser: {
    color: '#fff',
  },
  bubbleTime: {
    fontSize: 10,
    fontFamily: 'Poppins_400Regular',
    color: Colors.mediumGray,
    alignSelf: 'flex-end',
  },
  bubbleTimeUser: {
    color: 'rgba(255,255,255,0.7)',
  },
  inputBar: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    paddingHorizontal: 16,
    paddingTop: 10,
    backgroundColor: Colors.white,
    borderTopWidth: 0.5,
    borderTopColor: Colors.lightGray,
    gap: 10,
  },
  inputContainer: {
    flex: 1,
    backgroundColor: Colors.offWhite,
    borderRadius: 24,
    paddingHorizontal: 18,
    paddingVertical: 10,
    maxHeight: 100,
    borderWidth: 1,
    borderColor: Colors.lightGray,
  },
  input: {
    fontSize: 14,
    fontFamily: 'Poppins_400Regular',
    color: Colors.charcoal,
    minHeight: 22,
  },
  sendBtn: {
    width: 42,
    height: 42,
    borderRadius: 21,
    backgroundColor: Colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 2,
  },
  sendBtnDisabled: {
    backgroundColor: Colors.primary,
    opacity: 0.6,
  },
});
