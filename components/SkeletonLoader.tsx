import React, { useEffect } from 'react';
import { StyleSheet, View, ViewStyle } from 'react-native';
import Animated, { useSharedValue, useAnimatedStyle, withRepeat, withTiming, Easing } from 'react-native-reanimated';
import Colors from '@/constants/colors';
import { cardShadow } from '@/lib/styles';

interface Props {
  width?: number | string;
  height?: number;
  borderRadius?: number;
  style?: ViewStyle;
}

export default function SkeletonLoader({ width = '100%', height = 16, borderRadius = 10, style }: Props) {
  const opacity = useSharedValue(0.35);

  useEffect(() => {
    opacity.value = withRepeat(
      withTiming(0.8, { duration: 900, easing: Easing.inOut(Easing.ease) }),
      -1,
      true
    );
  }, []);

  const animatedStyle = useAnimatedStyle(() => ({
    opacity: opacity.value,
  }));

  return (
    <Animated.View
      style={[
        styles.skeleton,
        { width: width as any, height, borderRadius },
        animatedStyle,
        style,
      ]}
    />
  );
}

export function CardSkeleton() {
  return (
    <View style={styles.card}>
      <SkeletonLoader height={175} borderRadius={0} />
      <View style={styles.cardContent}>
        <View style={styles.row}>
          <SkeletonLoader width={40} height={40} borderRadius={20} />
          <View style={styles.textGroup}>
            <SkeletonLoader width={120} height={13} />
            <SkeletonLoader width={80} height={10} />
          </View>
        </View>
        <SkeletonLoader width="100%" height={11} />
        <SkeletonLoader width="65%" height={11} />
        <View style={{ height: 8 }} />
        <View style={styles.btnRow}>
          <SkeletonLoader width={80} height={34} borderRadius={17} />
          <SkeletonLoader width={140} height={34} borderRadius={17} />
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  skeleton: {
    backgroundColor: Colors.lightGray,
  },
  card: {
    backgroundColor: Colors.cardBg,
    borderRadius: 20,
    marginHorizontal: 16,
    marginBottom: 16,
    overflow: 'hidden',
    ...cardShadow(),
  },
  cardContent: {
    padding: 14,
    gap: 10,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  textGroup: {
    gap: 7,
  },
  btnRow: {
    flexDirection: 'row',
    gap: 10,
  },
});
