import React from 'react';
import { ScrollView, View, StyleSheet, Text, Pressable, Platform } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import MaterialIcons from '@expo/vector-icons/MaterialIcons';
import { EcoColors, Spacing, CardStyle, Radius } from '@/constants/theme';

function SettingsItem({ icon, label, value, color, isLast }: {
  icon: string; label: string; value?: string; color?: string; isLast?: boolean;
}) {
  return (
    <Pressable
      style={({ pressed }) => [
        settingItemStyles.row,
        !isLast && settingItemStyles.rowBorder,
        pressed && settingItemStyles.rowPressed,
      ]}
      accessibilityRole="button"
      accessibilityLabel={`${label}${value ? `, ${value}` : ''}`}
    >
      <View style={[settingItemStyles.iconWrap, { backgroundColor: `${color || EcoColors.blue}22` }]}>
        <MaterialIcons name={icon as any} size={20} color={color || EcoColors.blue} />
      </View>
      <Text style={settingItemStyles.label} numberOfLines={1}>{label}</Text>
      <View style={settingItemStyles.right}>
        {value ? <Text style={settingItemStyles.value} numberOfLines={1}>{value}</Text> : null}
        <MaterialIcons name="chevron-right" size={20} color={EcoColors.textMuted} />
      </View>
    </Pressable>
  );
}

function SettingsSection({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <View style={sectionStyles.container}>
      <Text style={sectionStyles.title}>{title}</Text>
      <View style={sectionStyles.card}>{children}</View>
    </View>
  );
}

export default function SettingsScreen() {
  return (
    <SafeAreaView style={styles.safeArea} edges={['top']}>
      <ScrollView
        style={styles.container}
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        <Text style={styles.title}>Settings</Text>

        {/* Profile */}
        <Pressable style={({ pressed }) => [styles.profileCard, pressed && { opacity: 0.85 }]}>
          <View style={styles.avatar}>
            <Text style={styles.avatarText}>A</Text>
          </View>
          <View style={styles.profileInfo}>
            <Text style={styles.profileName}>User</Text>
            <Text style={styles.profileEmail}>user@ecopilot.app</Text>
          </View>
          <MaterialIcons name="chevron-right" size={20} color={EcoColors.textMuted} />
        </Pressable>

        <SettingsSection title="Smart Plug">
          <SettingsItem icon="router" label="My Plugs" value="6 devices" color={EcoColors.lime} />
          <SettingsItem icon="add-circle-outline" label="Add New Plug" color={EcoColors.lime} />
          <SettingsItem icon="system-update" label="Firmware Update" value="Up to date" color={EcoColors.lime} isLast />
        </SettingsSection>

        <SettingsSection title="Energy">
          <SettingsItem icon="attach-money" label="Electricity Tariff" value="€0.28/kWh" color={EcoColors.lemon} />
          <SettingsItem icon="flag" label="Savings Goal" value="€15/mo" color={EcoColors.lemon} />
          <SettingsItem icon="bar-chart" label="Export Data" color={EcoColors.lemon} isLast />
        </SettingsSection>

        <SettingsSection title="App">
          <SettingsItem icon="notifications" label="Notifications" value="On" color={EcoColors.blue} />
          <SettingsItem icon="dark-mode" label="Theme" value="Dark" color={EcoColors.blue} />
          <SettingsItem icon="language" label="Language" value="English" color={EcoColors.blue} />
          <SettingsItem icon="info" label="About ecoPilot" value="v1.0.0" color={EcoColors.blue} isLast />
        </SettingsSection>

        {/* App info */}
        <Text style={styles.footer}>ecoPilot v1.0.0 · Made with 🌱</Text>

        <View style={styles.bottomSpacer} />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: EcoColors.navyBg },
  container: { flex: 1 },
  content: {
    paddingHorizontal: Spacing.xl,
    paddingTop: Spacing.lg,
    paddingBottom: Platform.OS === 'android' ? 24 : 12,
  },
  title: {
    fontSize: 26, fontWeight: '700', color: EcoColors.textPrimary,
    marginBottom: Spacing.xl, letterSpacing: -0.3,
  },
  profileCard: {
    ...CardStyle,
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: Spacing.xl,
  },
  avatar: {
    width: 50, height: 50, borderRadius: 25, backgroundColor: EcoColors.blue,
    alignItems: 'center', justifyContent: 'center', marginRight: 14,
  },
  avatarText: { fontSize: 22, fontWeight: '700', color: EcoColors.textPrimary },
  profileInfo: { flex: 1 },
  profileName: { fontSize: 17, fontWeight: '700', color: EcoColors.textPrimary },
  profileEmail: { fontSize: 13, color: EcoColors.textMuted, marginTop: 1 },
  footer: {
    textAlign: 'center', fontSize: 12, color: EcoColors.textMuted,
    marginTop: Spacing.xl, marginBottom: Spacing.md,
  },
  bottomSpacer: { height: 20 },
});

const sectionStyles = StyleSheet.create({
  container: { marginBottom: Spacing.xl },
  title: {
    fontSize: 12, fontWeight: '600', color: EcoColors.textMuted, textTransform: 'uppercase',
    letterSpacing: 0.8, marginBottom: Spacing.sm, marginLeft: 4,
  },
  card: {
    backgroundColor: EcoColors.cardBgSolid, borderRadius: Radius.lg,
    borderWidth: 1, borderColor: 'rgba(74,144,217,0.12)', overflow: 'hidden',
  },
});

const settingItemStyles = StyleSheet.create({
  row: {
    flexDirection: 'row', alignItems: 'center',
    paddingVertical: 14, paddingHorizontal: Spacing.lg,
  },
  rowBorder: {
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(74,144,217,0.08)',
  },
  rowPressed: {
    backgroundColor: 'rgba(74,144,217,0.06)',
  },
  iconWrap: {
    width: 34, height: 34, borderRadius: Radius.sm, alignItems: 'center',
    justifyContent: 'center', marginRight: Spacing.md,
  },
  label: { flex: 1, fontSize: 15, color: EcoColors.textPrimary, fontWeight: '500' },
  right: { flexDirection: 'row', alignItems: 'center', gap: 4 },
  value: { fontSize: 13, color: EcoColors.textMuted, maxWidth: 120 },
});
