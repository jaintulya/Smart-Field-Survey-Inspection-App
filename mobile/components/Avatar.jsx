import { View, Text, Image, StyleSheet } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { colors, radius } from '@/constants/theme';

export function Avatar({ uri, name, size = 56, showBadge }) {
  const initials = name.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2);
  const ringSize = size + 6;

  return (
    <View style={{ width: ringSize, height: ringSize, borderRadius: ringSize / 2, alignItems: 'center', justifyContent: 'center' }}>
      <LinearGradient
        colors={['#DC6B3E', '#B8532E', '#8B6FB8']}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={{ width: ringSize, height: ringSize, borderRadius: ringSize / 2, padding: 2.5, alignItems: 'center', justifyContent: 'center' }}
      >
        <View style={{ width: size, height: size, borderRadius: size / 2, backgroundColor: colors.base, alignItems: 'center', justifyContent: 'center', overflow: 'hidden' }}>
          {uri ? (
            <Image source={{ uri }} style={{ width: size, height: size, borderRadius: size / 2 }} resizeMode="cover" />
          ) : (
            <LinearGradient
              colors={['#DC6B3E', '#5A99C4']}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 1 }}
              style={{ width: size, height: size, borderRadius: size / 2, alignItems: 'center', justifyContent: 'center' }}
            >
              <Text style={{ color: '#FFF', fontSize: size * 0.38, fontWeight: '800', letterSpacing: -0.5 }}>
                {initials}
              </Text>
            </LinearGradient>
          )}
        </View>
      </LinearGradient>

      {showBadge && (
        <View style={[styles.badge, {
          width: size * 0.28,
          height: size * 0.28,
          borderRadius: size * 0.14,
          right: 2,
          bottom: 2,
        }]} />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  badge: {
    position: 'absolute',
    backgroundColor: '#5AAA6E',
    borderWidth: 2.5,
    borderColor: colors.base,
    shadowColor: '#5AAA6E',
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.8,
    shadowRadius: 6,
    elevation: 4,
  },
});
