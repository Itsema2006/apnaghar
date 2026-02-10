import React from 'react';
import {
  StyleSheet, View, Text, ScrollView, Pressable, Platform, StatusBar, Alert,
} from 'react-native';
import { Image } from 'expo-image';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import * as Haptics from 'expo-haptics';
import Animated, { FadeIn, FadeInUp } from 'react-native-reanimated';
import Colors from '@/constants/colors';
import { useFavorites } from '@/lib/favorites-context';
import { useUser } from '@/lib/user-context';
import { PROFESSIONALS } from '@/lib/data';
import { subtleShadow } from '@/lib/styles';

interface MenuItemProps {
  icon: string;
  label: string;
  value?: string;
  onPress?: () => void;
  danger?: boolean;
}

function MenuItem({ icon, label, value, onPress, danger }: MenuItemProps) {
  return (
    <Pressable
      style={({ pressed }) => [styles.menuItem, pressed && { backgroundColor: Colors.lightGray }]}
      onPress={onPress}
    >
      <View style={[styles.menuIcon, danger && { backgroundColor: '#FEF2F2' }]}>
        <Ionicons name={icon as any} size={18} color={danger ? Colors.error : Colors.primary} />
      </View>
      <Text style={[styles.menuLabel, danger && { color: Colors.error }]}>{label}</Text>
      {value && <Text style={styles.menuValue}>{value}</Text>}
      <Ionicons name="chevron-forward" size={16} color={Colors.lightGray} />
    </Pressable>
  );
}

export default function ProfileScreen() {
  const insets = useSafeAreaInsets();
  const { favorites } = useFavorites();
  const { profile } = useUser();
  const favoritePros = PROFESSIONALS.filter((p) => favorites.includes(p.id));
  const webTopInset = Platform.OS === 'web' ? 67 : 0;

  const handleLogout = () => {
    if (Platform.OS !== 'web') Haptics.notificationAsync(Haptics.NotificationFeedbackType.Warning);
    Alert.alert('Logout', 'Are you sure you want to logout?', [
      { text: 'Cancel', style: 'cancel' },
      { text: 'Logout', style: 'destructive' },
    ]);
  };

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" />
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: 100 }}>
        <LinearGradient
          colors={[Colors.gradientDark, '#1B4D7A', Colors.gradientEnd]}
          style={[styles.header, { paddingTop: (Platform.OS === 'web' ? webTopInset : insets.top) + 16 }]}
        >
          <Animated.View entering={FadeIn.duration(500)} style={styles.headerRow}>
            <Text style={styles.headerTitle}>Profile</Text>
            <Pressable style={({ pressed }) => [styles.settingsBtn, pressed && { opacity: 0.7 }]}>
              <Ionicons name="settings-outline" size={20} color="#fff" />
            </Pressable>
          </Animated.View>
          <Animated.View entering={FadeIn.duration(500).delay(100)} style={styles.profileCard}>
            <Image
              source={{ uri: profile.avatar }}
              style={styles.profileAvatar}
              contentFit="cover"
              transition={300}
            />
            <View style={styles.profileInfo}>
              <Text style={styles.profileName}>{profile.name}</Text>
              <Text style={styles.profileEmail}>{profile.email}</Text>
              <Text style={styles.profilePhone}>{profile.phone}</Text>
            </View>
          </Animated.View>

          <Animated.View entering={FadeIn.duration(500).delay(200)} style={styles.statsRow}>
            <View style={styles.statItem}>
              <Text style={styles.statNum}>{favorites.length}</Text>
              <Text style={styles.statLabel}>Saved</Text>
            </View>
            <View style={styles.statDivider} />
            <View style={styles.statItem}>
              <Text style={styles.statNum}>4</Text>
              <Text style={styles.statLabel}>Chats</Text>
            </View>
            <View style={styles.statDivider} />
            <View style={styles.statItem}>
              <Text style={styles.statNum}>2</Text>
              <Text style={styles.statLabel}>Projects</Text>
            </View>
          </Animated.View>
        </LinearGradient>

        {favoritePros.length > 0 && (
          <Animated.View entering={FadeInUp.duration(400).delay(300)} style={styles.section}>
            <Text style={styles.sectionTitle}>Saved Professionals</Text>
            <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.savedList}>
              {favoritePros.map((p) => (
                <Pressable
                  key={p.id}
                  style={({ pressed }) => [styles.savedCard, pressed && { opacity: 0.8, transform: [{ scale: 0.96 }] }]}
                  onPress={() => router.push({ pathname: '/professional/[id]', params: { id: p.id } })}
                >
                  <Image source={{ uri: p.avatar }} style={styles.savedAvatar} contentFit="cover" transition={300} />
                  <Text style={styles.savedName} numberOfLines={1}>{p.name}</Text>
                  <Text style={styles.savedProf} numberOfLines={1}>{p.profession}</Text>
                </Pressable>
              ))}
            </ScrollView>
          </Animated.View>
        )}

        <Animated.View entering={FadeInUp.duration(400).delay(350)} style={styles.menuSection}>
          <MenuItem icon="person-outline" label="Edit Profile" onPress={() => router.push('/edit-profile')} />
          <MenuItem icon="notifications-outline" label="Notifications" value="On" />
          <MenuItem icon="heart-outline" label="Favorites" value={`${favorites.length}`} />
          <MenuItem icon="shield-checkmark-outline" label="Privacy & Security" />
          <MenuItem icon="help-circle-outline" label="Help & Support" />
          <MenuItem icon="document-text-outline" label="Terms & Conditions" />
          <MenuItem icon="information-circle-outline" label="About APNAGHAR" />
        </Animated.View>

        <Animated.View entering={FadeInUp.duration(400).delay(400)} style={styles.menuSection}>
          <MenuItem icon="log-out-outline" label="Logout" onPress={handleLogout} danger />
        </Animated.View>

        <Text style={styles.version}>APNAGHAR v1.0.0</Text>
      </ScrollView>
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
    paddingBottom: 24,
  },
  headerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
  },
  headerTitle: {
    fontSize: 22,
    fontFamily: 'Poppins_700Bold',
    color: '#fff',
  },
  settingsBtn: {
    width: 38,
    height: 38,
    borderRadius: 14,
    backgroundColor: 'rgba(255,255,255,0.12)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  profileCard: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 16,
    marginBottom: 20,
  },
  profileAvatar: {
    width: 68,
    height: 68,
    borderRadius: 34,
    borderWidth: 3,
    borderColor: 'rgba(255,255,255,0.25)',
  },
  profileInfo: {
    flex: 1,
  },
  profileName: {
    fontSize: 19,
    fontFamily: 'Poppins_700Bold',
    color: '#fff',
  },
  profileEmail: {
    fontSize: 12,
    fontFamily: 'Poppins_400Regular',
    color: 'rgba(255,255,255,0.6)',
  },
  profilePhone: {
    fontSize: 12,
    fontFamily: 'Poppins_400Regular',
    color: 'rgba(255,255,255,0.6)',
  },
  statsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'rgba(255,255,255,0.1)',
    borderRadius: 16,
    paddingVertical: 14,
  },
  statItem: {
    flex: 1,
    alignItems: 'center',
  },
  statNum: {
    fontSize: 20,
    fontFamily: 'Poppins_700Bold',
    color: '#fff',
  },
  statLabel: {
    fontSize: 11,
    fontFamily: 'Poppins_400Regular',
    color: 'rgba(255,255,255,0.6)',
  },
  statDivider: {
    width: 1,
    height: 28,
    backgroundColor: 'rgba(255,255,255,0.15)',
  },
  section: {
    paddingTop: 20,
  },
  sectionTitle: {
    fontSize: 15,
    fontFamily: 'Poppins_600SemiBold',
    color: Colors.charcoal,
    paddingHorizontal: 20,
    marginBottom: 12,
  },
  savedList: {
    paddingHorizontal: 16,
    gap: 12,
  },
  savedCard: {
    width: 90,
    alignItems: 'center',
    gap: 5,
  },
  savedAvatar: {
    width: 56,
    height: 56,
    borderRadius: 28,
    borderWidth: 2,
    borderColor: Colors.primarySoft,
  },
  savedName: {
    fontSize: 11,
    fontFamily: 'Poppins_600SemiBold',
    color: Colors.charcoal,
    textAlign: 'center',
  },
  savedProf: {
    fontSize: 10,
    fontFamily: 'Poppins_400Regular',
    color: Colors.mediumGray,
    textAlign: 'center',
  },
  menuSection: {
    marginTop: 20,
    marginHorizontal: 16,
    backgroundColor: Colors.white,
    borderRadius: 16,
    overflow: 'hidden',
    ...subtleShadow(),
  },
  menuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 14,
    paddingVertical: 13,
    gap: 12,
    borderBottomWidth: 0.5,
    borderBottomColor: Colors.lightGray,
  },
  menuIcon: {
    width: 34,
    height: 34,
    borderRadius: 10,
    backgroundColor: '#EBF5FF',
    alignItems: 'center',
    justifyContent: 'center',
  },
  menuLabel: {
    flex: 1,
    fontSize: 14,
    fontFamily: 'Poppins_500Medium',
    color: Colors.charcoal,
  },
  menuValue: {
    fontSize: 12,
    fontFamily: 'Poppins_400Regular',
    color: Colors.mediumGray,
  },
  version: {
    textAlign: 'center',
    fontSize: 11,
    fontFamily: 'Poppins_400Regular',
    color: Colors.mediumGray,
    marginTop: 24,
    marginBottom: 20,
  },
});
