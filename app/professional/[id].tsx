import React, { useState } from 'react';
import {
  StyleSheet, View, Text, ScrollView, Pressable, Platform, StatusBar, FlatList, Dimensions, Share, Linking,
} from 'react-native';
import { Image } from 'expo-image';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { useLocalSearchParams, router } from 'expo-router';
import * as Haptics from 'expo-haptics';
import Animated, { FadeInDown } from 'react-native-reanimated';
import Colors from '@/constants/colors';
import { PROFESSIONALS } from '@/lib/data';
import { useFavorites } from '@/lib/favorites-context';

const { width: SCREEN_WIDTH } = Dimensions.get('window');

function ReviewItem({ name, rating, text, time }: { name: string; rating: number; text: string; time: string }) {
  return (
    <View style={styles.reviewCard}>
      <View style={styles.reviewHeader}>
        <View style={styles.reviewAvatar}>
          <Ionicons name="person" size={18} color={Colors.primary} />
        </View>
        <View style={{ flex: 1 }}>
          <Text style={styles.reviewName}>{name}</Text>
          <View style={styles.reviewStars}>
            {Array.from({ length: 5 }).map((_, i) => (
              <Ionicons key={i} name={i < rating ? 'star' : 'star-outline'} size={12} color={Colors.star} />
            ))}
          </View>
        </View>
        <Text style={styles.reviewTime}>{time}</Text>
      </View>
      <Text style={styles.reviewText}>{text}</Text>
    </View>
  );
}

export default function ProfessionalProfile() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const insets = useSafeAreaInsets();
  const { isFavorite, toggleFavorite } = useFavorites();
  const [activeTab, setActiveTab] = useState('Gallery');
  const [activeImageIndex, setActiveImageIndex] = useState(0);

  const professional = PROFESSIONALS.find((p) => p.id === id);
  if (!professional) {
    return (
      <View style={styles.notFound}>
        <Ionicons name="alert-circle-outline" size={48} color={Colors.mediumGray} />
        <Text style={styles.notFoundText}>Professional not found</Text>
        <Pressable onPress={() => router.back()} style={styles.backBtnAlt}>
          <Text style={styles.backBtnAltText}>Go Back</Text>
        </Pressable>
      </View>
    );
  }

  const liked = isFavorite(professional.id);

  const handleLike = () => {
    if (Platform.OS !== 'web') Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    toggleFavorite(professional.id);
  };

  const handleShare = async () => {
    try {
      await Share.share({ message: `Check out ${professional.name} on APNAGHAR - ${professional.profession} in ${professional.location}` });
    } catch { }
  };

  const handleCall = () => {
    Linking.openURL(`tel:${professional.phone.replace(/\s/g, '')}`);
  };

  const webTopInset = Platform.OS === 'web' ? 67 : 0;

  const reviews = [
    { name: 'Meera Kapoor', rating: 5, text: 'Absolutely amazing work! Transformed our home beyond expectations. Highly recommended.', time: '2 weeks ago' },
    { name: 'Rahul Joshi', rating: 4, text: 'Great design sense and professional approach. Delivered on time with excellent quality.', time: '1 month ago' },
    { name: 'Sunita Agarwal', rating: 5, text: 'Wonderful experience from start to finish. Very creative and attentive to our needs.', time: '2 months ago' },
  ];

  const tabs = ['Gallery', 'About', 'Reviews'];

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" />
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: 30 }}>
        <View style={styles.heroSection}>
          <Image
            source={{ uri: professional.avatar }}
            style={styles.heroImage}
            contentFit="cover"
            transition={400}
          />
          <View style={styles.floatingActions}>
          <Pressable onPress={handleLike} style={styles.floatingBtn}>
            <Ionicons
            name={liked ? 'heart' : 'heart-outline'}
            size={22}
            color={liked ? Colors.heart : Colors.darkGray}
            />
          </Pressable>

  <Pressable onPress={handleShare} style={styles.floatingBtn}>
    <Ionicons name="share-social-outline" size={22} color={Colors.darkGray} />
  </Pressable>
</View>
          <LinearGradient colors={['rgba(0,0,0,0.3)', 'transparent']} style={styles.heroTopGradient} />
          <LinearGradient colors={['transparent', 'rgba(0,0,0,0.6)']} style={styles.heroBottomGradient} />

          <View style={[styles.heroNav, { top: (Platform.OS === 'web' ? webTopInset : insets.top) + 8 }]}>
            <Pressable style={styles.heroNavBtn} onPress={() => router.back()}>
              <Ionicons name="arrow-back" size={22} color="#fff" />
            </Pressable>
            <Pressable style={styles.heroNavBtn}>
              <Ionicons name="home-outline" size={22} color="#fff" />
            </Pressable>
          </View>

          <View style={styles.heroInfo}>
            <Text style={styles.heroName}>{professional.name}</Text>
            <Text style={styles.heroProfession}>{professional.profession}</Text>
          </View>
        </View>
        

        <Animated.View entering={FadeInDown.duration(400).delay(100)} style={styles.infoBar}>
          <View style={styles.infoItem}>
            <Ionicons name="star" size={16} color={Colors.star} />
            <Text style={styles.infoValue}>{professional.rating}</Text>
          </View>
          <View style={styles.infoItem}>
            <Ionicons name="location" size={16} color={Colors.primary} />
            <Text style={styles.infoValue}>{professional.location},{'\n'}Maharashtra</Text>
          </View>
          <View style={styles.infoItem}>
            <Ionicons name="calendar" size={16} color={Colors.primary} />
            <Text style={styles.infoValue}>{professional.experience}{'\n'}Years</Text>
          </View>
          
        </Animated.View>

        <Animated.View entering={FadeInDown.duration(400).delay(200)} style={styles.actionButtons}>
          <Pressable
            style={styles.messageBtn}
            onPress={() => router.push({ pathname: '/chat/[id]', params: { id: professional.id } })}
          >
            <Ionicons name="chatbubble" size={18} color="#fff" />
            <Text style={styles.messageBtnText}>Message Now</Text>
          </Pressable>
          <Pressable style={styles.callBtn} onPress={handleCall}>
            <Ionicons name="call" size={18} color="#fff" />
            <Text style={styles.callBtnText}>Call Now</Text>
          </Pressable>
        </Animated.View>

        <Animated.View entering={FadeInDown.duration(400).delay(250)} style={styles.secondaryActions}>
          <Pressable style={styles.outlineBtn}>
            <Ionicons name="calendar-outline" size={16} color={Colors.charcoal} />
            <Text style={styles.outlineBtnText}>Schedule</Text>
          </Pressable>
          <Pressable style={styles.outlineBtn}>
            <Ionicons name="document-text-outline" size={16} color={Colors.charcoal} />
            <Text style={styles.outlineBtnText}>Get Quote</Text>
          </Pressable>
          <Pressable style={styles.outlineBtn}>
            <Ionicons name="eye-outline" size={16} color={Colors.charcoal} />
            <Text style={styles.outlineBtnText}>360° View</Text>
          </Pressable>
        </Animated.View>

        <Animated.View entering={FadeInDown.duration(400).delay(300)} style={styles.tabBar}>
          {tabs.map((tab) => (
            <Pressable
              key={tab}
              style={[styles.tab, activeTab === tab && styles.tabActive]}
              onPress={() => setActiveTab(tab)}
            >
              <Text style={[styles.tabText, activeTab === tab && styles.tabTextActive]}>{tab}</Text>
            </Pressable>
          ))}
        </Animated.View>

        {activeTab === 'Gallery' && (
          <Animated.View entering={FadeInDown.duration(400)} style={styles.tabContent}>
            <View style={styles.galleryHeader}>
              <Text style={styles.galleryTitle}>Work Gallery</Text>
              <Text style={styles.galleryCount}>{professional.images.length} projects</Text>
            </View>
            {professional.images.map((img, i) => (
              <View key={i} style={styles.galleryImageContainer}>
                <Image source={{ uri: img }} style={styles.galleryImage} contentFit="cover" transition={300} />
              </View>
            ))}
          </Animated.View>
        )}

        {activeTab === 'About' && (
          <Animated.View entering={FadeInDown.duration(400)} style={styles.tabContent}>
            <View style={styles.aboutSection}>
              <Text style={styles.aboutTitle}>About</Text>
              <Text style={styles.aboutText}>{professional.about}</Text>
            </View>

            <View style={styles.aboutSection}>
              <Text style={styles.aboutTitle}>Details</Text>
              <View style={styles.detailsGrid}>
                <View style={styles.detailItem}>
                  <Ionicons name="location" size={18} color={Colors.primary} />
                  <View>
                    <Text style={styles.detailLabel}>Location</Text>
                    <Text style={styles.detailValue}>{professional.location}</Text>
                  </View>
                </View>
                <View style={styles.detailItem}>
                  <Ionicons name="cash" size={18} color={Colors.primary} />
                  <View>
                    <Text style={styles.detailLabel}>Price Range</Text>
                    <Text style={styles.detailValue}>{professional.priceRange}</Text>
                  </View>
                </View>
                <View style={styles.detailItem}>
                  <Ionicons name="call" size={18} color={Colors.primary} />
                  <View>
                    <Text style={styles.detailLabel}>Phone</Text>
                    <Text style={styles.detailValue}>{professional.phone}</Text>
                  </View>
                </View>
                <View style={styles.detailItem}>
                  <Ionicons name="mail" size={18} color={Colors.primary} />
                  <View>
                    <Text style={styles.detailLabel}>Email</Text>
                    <Text style={styles.detailValue}>{professional.email}</Text>
                  </View>
                </View>
              </View>
            </View>

            <View style={styles.aboutSection}>
              <Text style={styles.aboutTitle}>Skills & Specialization</Text>
              <View style={styles.skillsWrap}>
                {professional.skills.map((skill) => (
                  <View key={skill} style={styles.skillChip}>
                    <Text style={styles.skillText}>{skill}</Text>
                  </View>
                ))}
              </View>
            </View>
          </Animated.View>
        )}

        {activeTab === 'Reviews' && (
          <Animated.View entering={FadeInDown.duration(400)} style={styles.tabContent}>
            <Text style={styles.reviewsSummary}>{professional.reviewCount} reviews</Text>
            {reviews.map((r, i) => (
              <ReviewItem key={i} {...r} />
            ))}
          </Animated.View>
        )}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.offWhite,
  },
  notFound: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 12,
    backgroundColor: Colors.offWhite,
  },
  notFoundText: {
    fontSize: 16,
    fontFamily: 'Poppins_500Medium',
    color: Colors.mediumGray,
  },
  backBtnAlt: {
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 20,
    backgroundColor: Colors.primary,
  },
  backBtnAltText: {
    color: '#fff',
    fontFamily: 'Poppins_500Medium',
    fontSize: 14,
  },
  heroSection: {
    height: 320,
    position: 'relative',
  },
  heroImage: {
    width: '100%',
    height: '100%',
  },
  heroTopGradient: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    height: 100,
  },
  heroBottomGradient: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    height: 140,
  },
  heroNav: {
    position: 'absolute',
    left: 16,
    right: 16,
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  heroNavBtn: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: 'rgba(0,0,0,0.3)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  heroInfo: {
    position: 'absolute',
    bottom: 20,
    left: 20,
    right: 20,
  },
  heroName: {
    fontSize: 26,
    fontFamily: 'Poppins_700Bold',
    color: '#fff',
    marginBottom: 2,
  },
  heroProfession: {
    fontSize: 15,
    fontFamily: 'Poppins_500Medium',
    color: 'rgba(255,255,255,0.85)',
  },
  infoBar: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 14,
    gap: 12,
  },
  infoItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  infoValue: {
    fontSize: 12,
    fontFamily: 'Poppins_500Medium',
    color: Colors.charcoal,
  },
  infoIconBtn: {
    marginLeft: 'auto',
    paddingRight: 4,
  },
  actionButtons: {
    flexDirection: 'row',
    paddingHorizontal: 20,
    gap: 12,
    marginBottom: 12,
  },
  messageBtn: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    height: 48,
    borderRadius: 24,
    backgroundColor: Colors.primary,
  },
  messageBtnText: {
    fontSize: 15,
    fontFamily: 'Poppins_600SemiBold',
    color: '#fff',
  },
  callBtn: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    height: 48,
    borderRadius: 24,
    backgroundColor: '#43A047',
  },
  callBtnText: {
    fontSize: 15,
    fontFamily: 'Poppins_600SemiBold',
    color: '#fff',
  },
  secondaryActions: {
    flexDirection: 'row',
    paddingHorizontal: 20,
    gap: 10,
    marginBottom: 16,
  },
  outlineBtn: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
    height: 40,
    borderRadius: 20,
    borderWidth: 1.2,
    borderColor: Colors.lightGray,
    backgroundColor: Colors.white,
  },
  outlineBtnText: {
    fontSize: 12,
    fontFamily: 'Poppins_500Medium',
    color: Colors.charcoal,
  },
  tabBar: {
    flexDirection: 'row',
    borderBottomWidth: 1,
    borderBottomColor: Colors.lightGray,
    marginHorizontal: 20,
  },
  tab: {
    flex: 1,
    alignItems: 'center',
    paddingVertical: 12,
    borderBottomWidth: 2,
    borderBottomColor: 'transparent',
  },
  tabActive: {
    borderBottomColor: Colors.primary,
  },
  tabText: {
    fontSize: 14,
    fontFamily: 'Poppins_500Medium',
    color: Colors.mediumGray,
  },
  tabTextActive: {
    color: Colors.charcoal,
    fontFamily: 'Poppins_600SemiBold',
  },
  tabContent: {
    paddingHorizontal: 20,
    paddingTop: 16,
  },
  galleryHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 14,
  },
  galleryTitle: {
    fontSize: 18,
    fontFamily: 'Poppins_700Bold',
    color: Colors.charcoal,
  },
  galleryCount: {
    fontSize: 13,
    fontFamily: 'Poppins_400Regular',
    color: Colors.mediumGray,
  },
  galleryImageContainer: {
    marginBottom: 14,
    borderRadius: 14,
    overflow: 'hidden',
  },
  galleryImage: {
    width: '100%',
    height: 200,
    borderRadius: 14,
  },
  aboutSection: {
    marginBottom: 20,
  },
  aboutTitle: {
    fontSize: 17,
    fontFamily: 'Poppins_600SemiBold',
    color: Colors.charcoal,
    marginBottom: 10,
  },
  aboutText: {
    fontSize: 14,
    fontFamily: 'Poppins_400Regular',
    color: Colors.darkGray,
    lineHeight: 22,
  },
  detailsGrid: {
    gap: 10,
  },
  detailItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    backgroundColor: Colors.white,
    padding: 14,
    borderRadius: 12,
  },
  detailLabel: {
    fontSize: 11,
    fontFamily: 'Poppins_400Regular',
    color: Colors.mediumGray,
  },
  detailValue: {
    fontSize: 14,
    fontFamily: 'Poppins_500Medium',
    color: Colors.charcoal,
  },
  skillsWrap: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  skillChip: {
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 20,
    backgroundColor: '#E3F2FD',
  },
  skillText: {
    fontSize: 13,
    fontFamily: 'Poppins_500Medium',
    color: Colors.primary,
  },
  reviewsSummary: {
    fontSize: 14,
    fontFamily: 'Poppins_500Medium',
    color: Colors.darkGray,
    marginBottom: 14,
  },
  reviewCard: {
    backgroundColor: Colors.white,
    borderRadius: 14,
    padding: 14,
    marginBottom: 10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.04,
    shadowRadius: 6,
    elevation: 1,
  },
  reviewHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    marginBottom: 8,
  },
  reviewAvatar: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: '#E3F2FD',
    alignItems: 'center',
    justifyContent: 'center',
  },
  reviewName: {
    fontSize: 13,
    fontFamily: 'Poppins_600SemiBold',
    color: Colors.charcoal,
  },
  reviewStars: {
    flexDirection: 'row',
    gap: 2,
  },
  reviewTime: {
    fontSize: 11,
    fontFamily: 'Poppins_400Regular',
    color: Colors.mediumGray,
  },
  reviewText: {
    fontSize: 13,
    fontFamily: 'Poppins_400Regular',
    color: Colors.darkGray,
    lineHeight: 19,
  },
});
