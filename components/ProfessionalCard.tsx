import React from 'react';
import { StyleSheet, View, Text, Pressable, Platform } from 'react-native';
import { Image } from 'expo-image';
import { Ionicons } from '@expo/vector-icons';
import * as Haptics from 'expo-haptics';
import Animated, { FadeInUp } from 'react-native-reanimated';
import Colors from '@/constants/colors';
import { Professional } from '@/lib/data';
import { useFavorites } from '@/lib/favorites-context';
import { cardShadow } from '@/lib/styles';

interface Props {
  professional: Professional;
  onPress: () => void;
  onChat?: () => void;
  index?: number;
}

export default function ProfessionalCard({ professional, onPress, onChat, index = 0 }: Props) {
  const { isFavorite, toggleFavorite } = useFavorites();
  const liked = isFavorite(professional.id);

  const handleLike = () => {
    if (Platform.OS !== 'web') Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    toggleFavorite(professional.id);
  };

  return (
    <Animated.View entering={FadeInUp.duration(500).delay(index * 80).springify()}>
      <Pressable
        style={({ pressed }) => [styles.card, pressed && styles.cardPressed]}
        onPress={onPress}
        testID={`professional-card-${professional.id}`}
      >
        <View style={styles.imageContainer}>
          <Image
            source={{ uri: professional.avatar }}
            style={styles.image}
            contentFit="cover"
            transition={400}
          />
          <View style={styles.ratingBadge}>
            <Ionicons name="star" size={13} color="#fff" />
            <Text style={styles.ratingText}>{professional.rating}</Text>
          </View>
        </View>

        <View style={styles.content}>
          <View style={styles.nameRow}>
            <Text style={styles.name} numberOfLines={1}>{professional.name}</Text>
            <View style={styles.professionTag}>
              <Text style={styles.professionTagText}>{professional.profession}</Text>
            </View>
          </View>

          <Text style={styles.location}>{professional.location}, Maharashtra</Text>

          <Text style={styles.description} numberOfLines={2}>{professional.description}</Text>

          <View style={styles.metaRow}>
            <Text style={styles.experienceText}>
              <Text style={styles.experienceLabel}>Experience: </Text>
              {professional.experience} Years
            </Text>
            <View style={styles.likesCount}>
              <Ionicons name="heart" size={14} color={Colors.mediumGray} />
              <Text style={styles.likesText}>{professional.reviewCount}</Text>
            </View>
          </View>

          <View style={styles.actionsRow}>
            <Pressable style={styles.viewLink} onPress={onPress}>
              <Ionicons name="open-outline" size={14} color={Colors.primary} />
              <Text style={styles.viewLinkText}>360° View</Text>
            </Pressable>

            <View style={styles.iconActions}>
              <Pressable onPress={handleLike} style={styles.iconBtn} hitSlop={8}>
                <Ionicons name={liked ? 'heart' : 'heart-outline'} size={22} color={liked ? Colors.heart : Colors.darkGray} />
              </Pressable>
              <Pressable style={styles.iconBtn} hitSlop={8}>
                <Ionicons name="share-social-outline" size={22} color={Colors.darkGray} />
              </Pressable>
              <Pressable
                style={styles.chatCircle}
                onPress={onChat}
              >
                <Ionicons name="chatbubble" size={18} color="#fff" />
              </Pressable>
            </View>
          </View>
        </View>
      </Pressable>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: Colors.cardBg,
    borderRadius: 16,
    marginHorizontal: 16,
    marginBottom: 16,
    ...cardShadow(),
    overflow: 'hidden',
  },
  cardPressed: {
    transform: [{ scale: 0.985 }],
    opacity: 0.97,
  },
  imageContainer: {
    height: 220,
    position: 'relative',
  },
  image: {
    width: '100%',
    height: '100%',
  },
  ratingBadge: {
    position: 'absolute',
    top: 14,
    right: 14,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    backgroundColor: Colors.star,
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 14,
  },
  ratingText: {
    fontSize: 14,
    fontFamily: 'Poppins_600SemiBold',
    color: '#fff',
  },
  content: {
    padding: 16,
    gap: 6,
  },
  nameRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 10,
  },
  name: {
    fontSize: 18,
    fontFamily: 'Poppins_700Bold',
    color: Colors.charcoal,
    flex: 1,
  },
  professionTag: {
    backgroundColor: '#E8F5E9',
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 12,
  },
  professionTagText: {
    fontSize: 11,
    fontFamily: 'Poppins_500Medium',
    color: '#2E7D32',
  },
  location: {
    fontSize: 13,
    fontFamily: 'Poppins_400Regular',
    color: Colors.darkGray,
    marginBottom: 2,
  },
  description: {
    fontSize: 13,
    fontFamily: 'Poppins_400Regular',
    color: Colors.darkGray,
    lineHeight: 20,
  },
  metaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: 4,
  },
  experienceText: {
    fontSize: 13,
    fontFamily: 'Poppins_500Medium',
    color: Colors.charcoal,
  },
  experienceLabel: {
    fontFamily: 'Poppins_600SemiBold',
  },
  likesCount: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  likesText: {
    fontSize: 13,
    fontFamily: 'Poppins_500Medium',
    color: Colors.darkGray,
  },
  actionsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: 8,
    paddingTop: 10,
    borderTopWidth: 0.5,
    borderTopColor: Colors.lightGray,
  },
  viewLink: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
  },
  viewLinkText: {
    fontSize: 13,
    fontFamily: 'Poppins_500Medium',
    color: Colors.primary,
  },
  iconActions: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
  },
  iconBtn: {
    padding: 2,
  },
  chatCircle: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: Colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
