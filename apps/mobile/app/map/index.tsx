import { useCallback, useEffect, useState } from 'react';
import { Link } from 'expo-router';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import type { MapDiscovery, MapPin } from '@magobo/shared';
import { apiGet } from '@/lib/api-client';
import { colors } from '@/theme/colors';

type KindFilter = 'all' | 'people' | 'gigs';

export default function MobileMapScreen() {
  const [pins, setPins] = useState<MapPin[]>([]);
  const [kind, setKind] = useState<KindFilter>('all');
  const [loading, setLoading] = useState(true);

  const load = useCallback(async () => {
    setLoading(true);
    const params = kind === 'all' ? '' : `?kind=${kind}`;
    const response = await apiGet<{ map: MapDiscovery }>(`/api/map${params}`);
    if (response.success) setPins(response.data.map.pins);
    setLoading(false);
  }, [kind]);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    void load();
  }, [load]);

  const grouped = pins.reduce<Record<string, MapPin[]>>((acc, pin) => {
    const list = acc[pin.city] ?? [];
    list.push(pin);
    acc[pin.city] = list;
    return acc;
  }, {});

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>People & gigs nearby</Text>
      <Text style={styles.subtitle}>
        City-level avatars, not live GPS. Interactive map is on the web; this list uses the same public pins.
      </Text>
      <View style={styles.filters}>
        {(['all', 'people', 'gigs'] as const).map((value) => (
          <Pressable
            key={value}
            onPress={() => setKind(value)}
            style={[styles.chip, kind === value && styles.chipActive]}
          >
            <Text style={[styles.chipLabel, kind === value && styles.chipLabelActive]}>
              {value === 'all' ? 'All' : value === 'people' ? 'People' : 'Gigs'}
            </Text>
          </Pressable>
        ))}
      </View>
      {loading && <Text style={styles.subtitle}>Loading…</Text>}
      {!loading && pins.length === 0 && (
        <Text style={styles.subtitle}>Nobody is on the map yet. Opt in from Profile, or post a gig with a city.</Text>
      )}
      {Object.entries(grouped).map(([city, cityPins]) => (
        <View key={city} style={styles.cityBlock}>
          <Text style={styles.city}>{city}</Text>
          {cityPins.map((pin) => {
            const body = (
              <>
                <Text style={styles.cardTitle}>
                  {pin.initials} · {pin.title}
                </Text>
                <Text style={styles.cardMeta}>
                  {pin.kind === 'PERSON' ? 'Person' : 'Open gig'}
                  {pin.subtitle ? ` · ${pin.subtitle}` : ''}
                </Text>
              </>
            );
            return pin.kind === 'GIG' ? (
              <Link key={pin.id} href={`/gigs/${pin.id.replace('gig:', '')}`} style={styles.card}>
                {body}
              </Link>
            ) : (
              <View key={pin.id} style={styles.card}>
                {body}
              </View>
            );
          })}
        </View>
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { padding: 24, gap: 12, backgroundColor: colors.background },
  title: { fontSize: 24, fontWeight: '700', color: colors.foreground },
  subtitle: { fontSize: 14, lineHeight: 20, color: colors.mutedForeground },
  filters: { flexDirection: 'row', flexWrap: 'wrap', gap: 8, marginTop: 4 },
  chip: {
    minHeight: 44,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 999,
    paddingHorizontal: 14,
    justifyContent: 'center',
  },
  chipActive: { backgroundColor: colors.primary, borderColor: colors.primary },
  chipLabel: { fontSize: 14, color: colors.foreground },
  chipLabelActive: { color: colors.primaryForeground },
  cityBlock: { gap: 8, marginTop: 8 },
  city: { fontSize: 13, fontWeight: '700', color: colors.mutedForeground, textTransform: 'uppercase' },
  card: { borderWidth: 1, borderColor: colors.border, borderRadius: 12, padding: 14, gap: 4 },
  cardTitle: { fontSize: 16, fontWeight: '600', color: colors.foreground },
  cardMeta: { fontSize: 12, color: colors.mutedForeground },
});
