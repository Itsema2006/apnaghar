import React, { useState } from 'react';
import { StyleSheet, View, Text, Pressable, Platform } from 'react-native';
import { Image } from 'expo-image';
import { Ionicons } from '@expo/vector-icons';
import * as Haptics from 'expo-haptics';
import Animated, { FadeInUp } from 'react-native-reanimated';
import Colors from '@/constants/colors';
import { FeedPost } from '@/lib/data';
import { subtleShadow } from '@/lib/styles';

interface Props {
  post: FeedPost;
  index?: number;
}

export default function FeedCard({ post, index = 0 }: Props) {
  const [liked, setLiked] = useState(post.liked);
  const [saved, setSaved] = useState(post.saved);
  const [likes, setLikes] = useState(post.likes);

  const handleLike = () => {
    if (Platform.OS !== 'web') Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    setLiked(!liked);
    setLikes(liked ? likes - 1 : likes + 1);
  };

  const handleSave = () => {
    if (Platform.OS !== 'web') Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    setSaved(!saved);
  };

  return (
    <Animated.View entering={FadeInUp.duration(450).delay(index * 80).springify()}>
      <View style={styles.card}>
        <View style={styles.header}>
          <Image source={{ uri: post.authorAvatar }} style={styles.avatar} contentFit="cover" transition={300} />
          <View style={styles.headerInfo}>
            <Text style={styles.authorName}>{post.authorName}</Text>
            <Text style={styles.timeAgo}>{post.timeAgo}</Text>
          </View>
          <Pressable hitSlop={10} style={({ pressed }) => [pressed && { opacity: 0.5 }]}>
            <Ionicons name="ellipsis-horizontal" size={18} color={Colors.mediumGray} />
          </Pressable>
        </View>

        <View style={styles.imageWrap}>
          <Image source={{ uri: post.image }} style={styles.image} contentFit="cover" transition={400} />
        </View>

        <View style={styles.actions}>
          <View style={styles.leftActions}>
            <Pressable
              onPress={handleLike}
              style={({ pressed }) => [styles.actionBtn, pressed && { transform: [{ scale: 0.88 }] }]}
              hitSlop={8}
            >
              <Ionicons name={liked ? 'heart' : 'heart-outline'} size={22} color={liked ? Colors.heart : Colors.charcoal} />
            </Pressable>
            <Pressable style={({ pressed }) => [styles.actionBtn, pressed && { opacity: 0.6 }]} hitSlop={8}>
              <Ionicons name="chatbubble-outline" size={20} color={Colors.charcoal} />
            </Pressable>
            <Pressable style={({ pressed }) => [styles.actionBtn, pressed && { opacity: 0.6 }]} hitSlop={8}>
              <Ionicons name="paper-plane-outline" size={20} color={Colors.charcoal} />
            </Pressable>
          </View>
          <Pressable
            onPress={handleSave}
            style={({ pressed }) => [pressed && { transform: [{ scale: 0.88 }] }]}
            hitSlop={8}
          >
            <Ionicons name={saved ? 'bookmark' : 'bookmark-outline'} size={20} color={saved ? Colors.primary : Colors.charcoal} />
          </Pressable>
        </View>

        <View style={styles.content}>
          <Text style={styles.likesText}>{likes.toLocaleString()} likes</Text>
          <Text style={styles.title}>{post.title}</Text>
          <Text style={styles.description} numberOfLines={2}>{post.description}</Text>
          <Pressable>
            <Text style={styles.commentsLink}>View all {post.comments} comments</Text>
          </Pressable>
        </View>
      </View>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: Colors.cardBg,
    marginBottom: 8,
    marginHorizontal: 12,
    borderRadius: 18,
    overflow: 'hidden',
    marginTop: 4,
    ...subtleShadow(),
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 14,
    gap: 10,
  },
  avatar: {
    width: 36,
    height: 36,
    borderRadius: 18,
    borderWidth: 1.5,
    borderColor: Colors.primarySoft,
  },
  headerInfo: {
    flex: 1,
  },
  authorName: {
    fontSize: 13,
    fontFamily: 'Poppins_600SemiBold',
    color: Colors.charcoal,
  },
  timeAgo: {
    fontSize: 11,
    fontFamily: 'Poppins_400Regular',
    color: Colors.mediumGray,
  },
  imageWrap: {
    marginHorizontal: 0,
  },
  image: {
    width: '100%',
    height: 280,
  },
  actions: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 14,
    paddingVertical: 10,
  },
  leftActions: {
    flexDirection: 'row',
    gap: 16,
  },
  actionBtn: {
    padding: 2,
  },
  content: {
    paddingHorizontal: 14,
    paddingBottom: 16,
    gap: 3,
  },
  likesText: {
    fontSize: 13,
    fontFamily: 'Poppins_600SemiBold',
    color: Colors.charcoal,
  },
  title: {
    fontSize: 14,
    fontFamily: 'Poppins_600SemiBold',
    color: Colors.charcoal,
  },
  description: {
    fontSize: 13,
    fontFamily: 'Poppins_400Regular',
    color: Colors.darkGray,
    lineHeight: 19,
  },
  commentsLink: {
    fontSize: 12,
    fontFamily: 'Poppins_400Regular',
    color: Colors.mediumGray,
    marginTop: 4,
  },
});
