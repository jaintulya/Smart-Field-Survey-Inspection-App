import { StyleSheet, Text, View } from 'react-native';
function FallbackMap(props) {
  const { initialRegion } = props;
  return (
    <View style={[styles.map, props.style]}>
      <View style={styles.inner}>
        <Text style={styles.icon}>🗺️</Text>
        <Text style={styles.text}>Map Preview</Text>
        <Text style={styles.coords}>
          {initialRegion?.latitude?.toFixed(4)}, {initialRegion?.longitude?.toFixed(4)}
        </Text>
        <Text style={styles.hint}>Available on mobile devices</Text>
      </View>
    </View>
  );
}
function FallbackMarker() { return null; }
const styles = StyleSheet.create({
  map: { flex: 1, backgroundColor: '#F0F4F8', justifyContent: 'center', alignItems: 'center' },
  inner: { alignItems: 'center', gap: 4 },
  icon: { fontSize: 32 },
  text: { fontSize: 16, fontWeight: '600', color: '#4A5568' },
  coords: { fontSize: 13, color: '#8B9EB7' },
  hint: { fontSize: 11, color: '#8B9EB7', marginTop: 4 },
});
export { FallbackMap as MapView, FallbackMarker as Marker };
