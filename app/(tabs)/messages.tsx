import React from 'react';
import { StyleSheet, View, Text, FlatList, Pressable, Platform, StatusBar } from 'react-native';
import { Image } from 'expo-image';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import Animated, { FadeIn, FadeInRight } from 'react-native-reanimated';
import Colors from '@/constants/colors';
import { MESSAGES } from '@/lib/data';

export default function MessagesScreen() {
  const insets = useSafeAreaInsets();
  const webTopInset = Platform.OS === 'web' ? 67 : 0;

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" />
      <LinearGradient
        colors={[Colors.gradientDark, '#1B4D7A', Colors.gradientEnd]}
        style={[styles.header, { paddingTop: (Platform.OS === 'web' ? webTopInset : insets.top) + 10 }]}
      >
        <Animated.View entering={FadeIn.duration(500)} style={styles.headerRow}>
          <Text style={styles.headerTitle}>Messages</Text>
          <Pressable style={({ pressed }) => [styles.composeBtn, pressed && { opacity: 0.7 }]}>
            <Ionicons name="create-outline" size={19} color="#fff" />
          </Pressable>
        </Animated.View>
      </LinearGradient>

      <FlatList
        data={MESSAGES}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
        renderItem={({ item, index }) => (
          <Animated.View entering={FadeInRight.duration(400).delay(index * 70)}>
            <Pressable
              style={({ pressed }) => [styles.messageItem, pressed && { backgroundColor: Colors.lightGray }]}
              onPress={() => router.push({ pathname: '/chat/[id]', params: { id: item.professionalId } })}
            >
              <View style={styles.avatarContainer}>
                <Image source={{ uri: item.professionalAvatar }} style={styles.avatar} contentFit="cover" transition={300} />
                {item.online && <View style={styles.onlineDot} />}
              </View>
              <View style={styles.messageInfo}>
                <View style={styles.messageTop}>
                  <Text style={[styles.name, item.unread > 0 && styles.nameUnread]} numberOfLines={1}>{item.professionalName}</Text>
                  <Text style={[styles.time, item.unread > 0 && styles.timeUnread]}>{item.time}</Text>
                </View>
                <View style={styles.messageBottom}>
                  <Text style={[styles.lastMessage, item.unread > 0 && styles.lastMessageUnread]} numberOfLines={1}>
                    {item.lastMessage}
                  </Text>
                  {item.unread > 0 && (
                    <View style={styles.unreadBadge}>
                      <Text style={styles.unreadText}>{item.unread}</Text>
                    </View>
                  )}
                </View>
              </View>
            </Pressable>
          </Animated.View>
        )}
        ListEmptyComponent={
          <View style={styles.empty}>
            <Ionicons name="chatbubbles-outline" size={44} color={Colors.mediumGray} />
            <Text style={styles.emptyText}>No messages yet</Text>
            <Text style={styles.emptySubtext}>Start a conversation with a professional</Text>
          </View>
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.offWhite,
  },
  header: {
    paddingHorizontal: 20,
    paddingBottom: 18,
  },
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  headerTitle: {
    fontSize: 22,
    fontFamily: 'Poppins_700Bold',
    color: '#fff',
  },
  composeBtn: {
    width: 38,
    height: 38,
    borderRadius: 14,
    backgroundColor: 'rgba(255,255,255,0.12)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  listContent: {
    paddingTop: 4,
    paddingBottom: 100,
  },
  messageItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 14,
    gap: 12,
    backgroundColor: Colors.white,
    marginHorizontal: 12,
    marginBottom: 6,
    borderRadius: 16,
  },
  avatarContainer: {
    position: 'relative',
  },
  avatar: {
    width: 50,
    height: 50,
    borderRadius: 25,
  },
  onlineDot: {
    position: 'absolute',
    bottom: 1,
    right: 1,
    width: 13,
    height: 13,
    borderRadius: 7,
    backgroundColor: Colors.online,
    borderWidth: 2.5,
    borderColor: Colors.white,
  },
  messageInfo: {
    flex: 1,
    gap: 4,
  },
  messageTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  name: {
    fontSize: 14,
    fontFamily: 'Poppins_500Medium',
    color: Colors.charcoal,
    flex: 1,
  },
  nameUnread: {
    fontFamily: 'Poppins_600SemiBold',
  },
  time: {
    fontSize: 11,
    fontFamily: 'Poppins_400Regular',
    color: Colors.mediumGray,
  },
  timeUnread: {
    color: Colors.primary,
    fontFamily: 'Poppins_500Medium',
  },
  messageBottom: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  lastMessage: {
    fontSize: 13,
    fontFamily: 'Poppins_400Regular',
    color: Colors.mediumGray,
    flex: 1,
    marginRight: 8,
  },
  lastMessageUnread: {
    color: Colors.darkGray,
    fontFamily: 'Poppins_500Medium',
  },
  unreadBadge: {
    minWidth: 20,
    height: 20,
    borderRadius: 10,
    backgroundColor: Colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 6,
  },
  unreadText: {
    fontSize: 11,
    fontFamily: 'Poppins_600SemiBold',
    color: '#fff',
  },
  empty: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 80,
    gap: 8,
  },
  emptyText: {
    fontSize: 16,
    fontFamily: 'Poppins_600SemiBold',
    color: Colors.charcoal,
  },
  emptySubtext: {
    fontSize: 13,
    fontFamily: 'Poppins_400Regular',
    color: Colors.mediumGray,
  },
});
