import React, { useState, useMemo } from 'react';
import {
  StyleSheet, View, Text, TextInput, FlatList, Pressable, Platform, StatusBar, ScrollView,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { router } from 'expo-router';
import Animated, { FadeIn, FadeInUp } from 'react-native-reanimated';
import Colors from '@/constants/colors';
import { CATEGORIES, PROFESSIONALS, Category } from '@/lib/data';
import { subtleShadow } from '@/lib/styles';

function CategoryCard({ category, index }: { category: Category; index: number }) {
  return (
    <Animated.View entering={FadeInUp.duration(400).delay(index * 60).springify()} style={styles.catCardWrap}>
      <Pressable style={({ pressed }) => [styles.catCard, pressed && { opacity: 0.8, transform: [{ scale: 0.97 }] }]}>
        <View style={styles.catIconBox}>
          <Ionicons name={category.icon as any} size={22} color={Colors.primary} />
        </View>
        <Text style={styles.catName}>{category.name}</Text>
        <Text style={styles.catCount}>{category.count} professionals</Text>
      </Pressable>
    </Animated.View>
  );
}

export default function SearchScreen() {
  const insets = useSafeAreaInsets();
  const [search, setSearch] = useState('');

  const results = useMemo(() => {
    if (!search.trim()) return [];
    return PROFESSIONALS.filter(
      (p) =>
        p.name.toLowerCase().includes(search.toLowerCase()) ||
        p.profession.toLowerCase().includes(search.toLowerCase()) ||
        p.location.toLowerCase().includes(search.toLowerCase())
    );
  }, [search]);

  const webTopInset = Platform.OS === 'web' ? 67 : 0;

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" />
      <LinearGradient
        colors={[Colors.gradientDark, '#1B4D7A', Colors.gradientEnd]}
        style={[styles.header, { paddingTop: (Platform.OS === 'web' ? webTopInset : insets.top) + 10 }]}
      >
        <Animated.View entering={FadeIn.duration(500)}>
          <Text style={styles.headerTitle}>Explore</Text>
        </Animated.View>
        <Animated.View entering={FadeIn.duration(500).delay(100)} style={styles.searchBar}>
          <Ionicons name="search" size={17} color={Colors.mediumGray} />
          <TextInput
            style={styles.searchInput}
            placeholder="Search by name, profession, city..."
            placeholderTextColor={Colors.mediumGray}
            value={search}
            onChangeText={setSearch}
          />
          {search.length > 0 && (
            <Pressable onPress={() => setSearch('')} hitSlop={10}>
              <Ionicons name="close-circle" size={17} color={Colors.mediumGray} />
            </Pressable>
          )}
        </Animated.View>
      </LinearGradient>

      {search.trim() ? (
        <FlatList
          data={results}
          keyExtractor={(item) => item.id}
          contentContainerStyle={styles.resultsList}
          renderItem={({ item, index }) => (
            <Animated.View entering={FadeInUp.duration(350).delay(index * 50)}>
              <Pressable
                style={({ pressed }) => [styles.resultItem, pressed && { opacity: 0.85, transform: [{ scale: 0.98 }] }]}
                onPress={() => router.push({ pathname: '/professional/[id]', params: { id: item.id } })}
              >
                <View style={styles.resultIcon}>
                  <Ionicons name="person" size={18} color={Colors.primary} />
                </View>
                <View style={styles.resultInfo}>
                  <Text style={styles.resultName}>{item.name}</Text>
                  <Text style={styles.resultMeta}>{item.profession} · {item.location}</Text>
                </View>
                <View style={styles.resultRating}>
                  <Ionicons name="star" size={12} color={Colors.star} />
                  <Text style={styles.resultRatingText}>{item.rating}</Text>
                </View>
                <Ionicons name="chevron-forward" size={16} color={Colors.mediumGray} />
              </Pressable>
            </Animated.View>
          )}
          ListEmptyComponent={
            <View style={styles.empty}>
              <Ionicons name="search-outline" size={40} color={Colors.mediumGray} />
              <Text style={styles.emptyText}>No results found</Text>
              <Text style={styles.emptySubtext}>Try a different search term</Text>
            </View>
          }
        />
      ) : (
        <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
          <Text style={styles.sectionTitle}>Browse by Category</Text>
          <View style={styles.catGrid}>
            {CATEGORIES.map((cat, i) => (
              <CategoryCard key={cat.id} category={cat} index={i} />
            ))}
          </View>

          <Text style={styles.sectionTitle}>Trending Searches</Text>
          <Animated.View entering={FadeIn.duration(400).delay(400)} style={styles.popularTags}>
            {['Modern Interiors', 'Vastu Shastra', 'Budget Homes', '3BHK Design', 'Kitchen Remodel', 'Landscape', 'Smart Home', 'Heritage'].map((tag) => (
              <Pressable
                key={tag}
                style={({ pressed }) => [styles.tag, pressed && { opacity: 0.7, transform: [{ scale: 0.96 }] }]}
                onPress={() => setSearch(tag)}
              >
                <Ionicons name="trending-up" size={13} color={Colors.primary} />
                <Text style={styles.tagText}>{tag}</Text>
              </Pressable>
            ))}
          </Animated.View>
        </ScrollView>
      )}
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
    paddingBottom: 20,
  },
  headerTitle: {
    fontSize: 22,
    fontFamily: 'Poppins_700Bold',
    color: '#fff',
    marginBottom: 14,
  },
  searchBar: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255,255,255,0.95)',
    borderRadius: 16,
    paddingHorizontal: 14,
    height: 46,
    gap: 8,
  },
  searchInput: {
    flex: 1,
    fontSize: 14,
    fontFamily: 'Poppins_400Regular',
    color: Colors.charcoal,
    height: '100%',
  },
  scrollContent: {
    padding: 20,
    paddingBottom: 100,
  },
  sectionTitle: {
    fontSize: 17,
    fontFamily: 'Poppins_600SemiBold',
    color: Colors.charcoal,
    marginBottom: 14,
    marginTop: 4,
  },
  catGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
    marginBottom: 28,
  },
  catCardWrap: {
    width: '47%',
  },
  catCard: {
    backgroundColor: Colors.white,
    borderRadius: 16,
    padding: 16,
    ...subtleShadow(),
  },
  catIconBox: {
    width: 44,
    height: 44,
    borderRadius: 14,
    backgroundColor: '#EBF5FF',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 10,
  },
  catName: {
    fontSize: 13,
    fontFamily: 'Poppins_600SemiBold',
    color: Colors.charcoal,
  },
  catCount: {
    fontSize: 11,
    fontFamily: 'Poppins_400Regular',
    color: Colors.mediumGray,
    marginTop: 2,
  },
  popularTags: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
  },
  tag: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 22,
    backgroundColor: Colors.white,
    borderWidth: 1,
    borderColor: Colors.lightGray,
  },
  tagText: {
    fontSize: 13,
    fontFamily: 'Poppins_500Medium',
    color: Colors.darkGray,
  },
  resultsList: {
    padding: 16,
    paddingBottom: 100,
  },
  resultItem: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.white,
    padding: 14,
    borderRadius: 16,
    marginBottom: 10,
    gap: 12,
    ...subtleShadow(),
  },
  resultIcon: {
    width: 42,
    height: 42,
    borderRadius: 14,
    backgroundColor: '#EBF5FF',
    alignItems: 'center',
    justifyContent: 'center',
  },
  resultInfo: {
    flex: 1,
  },
  resultName: {
    fontSize: 14,
    fontFamily: 'Poppins_600SemiBold',
    color: Colors.charcoal,
  },
  resultMeta: {
    fontSize: 12,
    fontFamily: 'Poppins_400Regular',
    color: Colors.mediumGray,
  },
  resultRating: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 3,
  },
  resultRatingText: {
    fontSize: 13,
    fontFamily: 'Poppins_600SemiBold',
    color: Colors.charcoal,
  },
  empty: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 60,
    gap: 8,
  },
  emptyText: {
    fontSize: 15,
    fontFamily: 'Poppins_600SemiBold',
    color: Colors.charcoal,
  },
  emptySubtext: {
    fontSize: 13,
    fontFamily: 'Poppins_400Regular',
    color: Colors.mediumGray,
  },
});
