import React, { useState, useCallback, useEffect } from 'react';
import {
  StyleSheet, View, Text, FlatList, Pressable, TextInput, RefreshControl, Platform, StatusBar,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { router } from 'expo-router';
import Animated, { FadeIn, FadeInRight } from 'react-native-reanimated';
import Colors from '@/constants/colors';
import { PROFESSIONALS, CITIES, Professional } from '@/lib/data';
import ProfessionalCard from '@/components/ProfessionalCard';
import { CardSkeleton } from '@/components/SkeletonLoader';

export default function HomeScreen() {
  const insets = useSafeAreaInsets();
  const [search, setSearch] = useState('');
  const [selectedCity, setSelectedCity] = useState('All');
  const [refreshing, setRefreshing] = useState(false);
  const [loading, setLoading] = useState(true);
  const [professionals, setProfessionals] = useState<Professional[]>([]);

  useEffect(() => {
    const timer = setTimeout(() => {
      setProfessionals(PROFESSIONALS);
      setLoading(false);
    }, 600);
    return () => clearTimeout(timer);
  }, []);

  const filtered = professionals.filter((p) => {
    const matchCity = selectedCity === 'All' || p.location === selectedCity;
    const matchSearch = search === '' ||
      p.name.toLowerCase().includes(search.toLowerCase()) ||
      p.profession.toLowerCase().includes(search.toLowerCase());
    return matchCity && matchSearch;
  });

  const onRefresh = useCallback(() => {
    setRefreshing(true);
    setTimeout(() => setRefreshing(false), 800);
  }, []);

  const webTopInset = Platform.OS === 'web' ? 67 : 0;

  const renderHeader = () => (
    <View>
      <View style={[styles.topBar, { paddingTop: (Platform.OS === 'web' ? webTopInset : insets.top) + 8 }]}>
        <Animated.View entering={FadeIn.duration(600)} style={styles.logoRow}>
          <View style={styles.logoContainer}>
            <Ionicons name="home" size={18} color={Colors.primary} />
          </View>
          <Text style={styles.appName}>APNAGHAR</Text>
        </Animated.View>
      </View>

      <Animated.View entering={FadeIn.duration(600).delay(100)}>
        <LinearGradient
          colors={[Colors.primary, '#1565C0']}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={styles.banner}
        >
          <View style={styles.bannerContent}>
            <View style={styles.bannerTextArea}>
              <Text style={styles.bannerTitle}>Find the best designers{'\n'}& builders near you</Text>
              <Text style={styles.bannerSubtitle}>Connect with verified professionals for your dream home</Text>
              <View style={styles.badgeRow}>
                <View style={styles.badge}>
                  <Ionicons name="location" size={12} color="#fff" />
                  <Text style={styles.badgeText}>Location-based</Text>
                </View>
                <View style={styles.badge}>
                  <Ionicons name="shield-checkmark" size={12} color="#fff" />
                  <Text style={styles.badgeText}>Verified Professionals</Text>
                </View>
              </View>
            </View>
            <View style={styles.bannerIcon}>
              <Ionicons name="star" size={28} color="rgba(255,255,255,0.3)" />
            </View>
          </View>
        </LinearGradient>
      </Animated.View>

      <Animated.View entering={FadeIn.duration(600).delay(200)} style={styles.searchSection}>
        <View style={styles.searchBar}>
          <Ionicons name="search" size={18} color={Colors.mediumGray} />
          <TextInput
            style={styles.searchInput}
            placeholder="Search professionals..."
            placeholderTextColor={Colors.mediumGray}
            value={search}
            onChangeText={setSearch}
          />
          {search.length > 0 && (
            <Pressable onPress={() => setSearch('')} hitSlop={10}>
              <Ionicons name="close-circle" size={17} color={Colors.mediumGray} />
            </Pressable>
          )}
        </View>
        <Pressable style={({ pressed }) => [styles.filterBtn, pressed && { opacity: 0.8 }]}>
          <Ionicons name="options" size={20} color="#fff" />
        </Pressable>
      </Animated.View>

      <Animated.View entering={FadeIn.duration(400).delay(300)} style={styles.sectionHeader}>
        <Text style={styles.sectionTitle}>Interior Designers Near You</Text>
        <Text style={styles.sectionSubtitle}>
          In {selectedCity === 'All' ? 'Mumbai' : selectedCity}, Maharashtra
        </Text>
      </Animated.View>

      <Animated.View entering={FadeIn.duration(400).delay(350)}>
        <FlatList
          data={['All', ...CITIES]}
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.cityList}
          keyExtractor={(item) => item}
          renderItem={({ item, index }) => (
            <Animated.View entering={FadeInRight.duration(300).delay(index * 40)}>
              <Pressable
                style={({ pressed }) => [
                  styles.cityChip,
                  selectedCity === item && styles.cityChipActive,
                  pressed && { opacity: 0.8 },
                ]}
                onPress={() => setSelectedCity(item)}
              >
                <Text style={[styles.cityText, selectedCity === item && styles.cityTextActive]}>
                  {item}
                </Text>
              </Pressable>
            </Animated.View>
          )}
        />
      </Animated.View>
    </View>
  );

  if (loading) {
    return (
      <View style={[styles.container, { paddingTop: Platform.OS === 'web' ? webTopInset : 0 }]}>
        <StatusBar barStyle="dark-content" />
        {renderHeader()}
        <CardSkeleton />
        <CardSkeleton />
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" />
      <FlatList
        data={filtered}
        keyExtractor={(item) => item.id}
        ListHeaderComponent={renderHeader}
        renderItem={({ item, index }) => (
          <ProfessionalCard
            professional={item}
            index={index}
            onPress={() => router.push({ pathname: '/professional/[id]', params: { id: item.id } })}
            onChat={() => router.push({ pathname: '/chat/[id]', params: { id: item.id } })}
          />
        )}
        ListEmptyComponent={
          <View style={styles.empty}>
            <Ionicons name="search-outline" size={44} color={Colors.mediumGray} />
            <Text style={styles.emptyText}>No professionals found</Text>
            <Text style={styles.emptySubtext}>Try adjusting your search or filters</Text>
          </View>
        }
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} tintColor={Colors.primary} />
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
  topBar: {
    paddingHorizontal: 20,
    paddingBottom: 12,
    backgroundColor: Colors.white,
  },
  logoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  logoContainer: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: '#E3F2FD',
    alignItems: 'center',
    justifyContent: 'center',
  },
  appName: {
    fontSize: 20,
    fontFamily: 'Poppins_700Bold',
    color: Colors.charcoal,
    letterSpacing: 1,
  },
  banner: {
    marginHorizontal: 16,
    marginTop: 4,
    borderRadius: 16,
    padding: 18,
    overflow: 'hidden',
  },
  bannerContent: {
    flexDirection: 'row',
    alignItems: 'flex-start',
  },
  bannerTextArea: {
    flex: 1,
  },
  bannerTitle: {
    fontSize: 17,
    fontFamily: 'Poppins_700Bold',
    color: '#fff',
    lineHeight: 24,
    marginBottom: 4,
  },
  bannerSubtitle: {
    fontSize: 12,
    fontFamily: 'Poppins_400Regular',
    color: 'rgba(255,255,255,0.8)',
    marginBottom: 12,
  },
  badgeRow: {
    flexDirection: 'row',
    gap: 10,
  },
  badge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    backgroundColor: 'rgba(255,255,255,0.18)',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 12,
  },
  badgeText: {
    fontSize: 10,
    fontFamily: 'Poppins_500Medium',
    color: '#fff',
  },
  bannerIcon: {
    marginLeft: 8,
    marginTop: 4,
  },
  searchSection: {
    flexDirection: 'row',
    paddingHorizontal: 16,
    paddingTop: 16,
    paddingBottom: 8,
    gap: 10,
  },
  searchBar: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.white,
    borderRadius: 14,
    paddingHorizontal: 14,
    height: 48,
    gap: 8,
    borderWidth: 1,
    borderColor: Colors.lightGray,
  },
  searchInput: {
    flex: 1,
    fontSize: 14,
    fontFamily: 'Poppins_400Regular',
    color: Colors.charcoal,
    height: '100%',
  },
  filterBtn: {
    width: 48,
    height: 48,
    borderRadius: 14,
    backgroundColor: Colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  sectionHeader: {
    paddingHorizontal: 20,
    paddingTop: 16,
    paddingBottom: 4,
  },
  sectionTitle: {
    fontSize: 20,
    fontFamily: 'Poppins_700Bold',
    color: Colors.charcoal,
  },
  sectionSubtitle: {
    fontSize: 13,
    fontFamily: 'Poppins_400Regular',
    color: Colors.darkGray,
    marginTop: 2,
  },
  cityList: {
    paddingHorizontal: 16,
    paddingVertical: 12,
    gap: 8,
  },
  cityChip: {
    paddingHorizontal: 17,
    paddingVertical: 8,
    borderRadius: 22,
    backgroundColor: Colors.white,
    borderWidth: 1,
    borderColor: Colors.lightGray,
  },
  cityChipActive: {
    backgroundColor: Colors.primary,
    borderColor: Colors.primary,
  },
  cityText: {
    fontSize: 13,
    fontFamily: 'Poppins_500Medium',
    color: Colors.darkGray,
  },
  cityTextActive: {
    color: '#fff',
  },
  listContent: {
    paddingBottom: 100,
  },
  empty: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 60,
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
