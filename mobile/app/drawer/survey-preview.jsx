import { useState } from "react";
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  Image,
  StyleSheet,
} from "react-native";
import { useLocalSearchParams, useRouter } from "expo-router";
import { LinearGradient } from "expo-linear-gradient";
import { Ionicons } from "@expo/vector-icons";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { colors, spacing, radius, typography } from "@/constants/theme";
import { useSurvey } from "@/store/SurveyContext";
import { Card } from "@/components/Card";
import { PriorityChip, StatusChip } from "@/components/Badge";
import { PrimaryButton } from "@/components/PrimaryButton";
import { ConfirmationModal } from "@/components/ConfirmationModal";
import { MapView, Marker } from "@/components/map-view";

export default function SurveyPreviewScreen() {
  const { index } = useLocalSearchParams();
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { surveys, updateSurvey } = useSurvey();
  const survey = surveys[Number(index)];
  const [submitModal, setSubmitModal] = useState(false);

  if (!survey)
    return (
      <View style={styles.center}>
        <Text style={styles.notFoundText}>Survey not found</Text>
        <TouchableOpacity onPress={() => router.back()} style={styles.backLink}>
          <Text style={styles.backLinkText}>Go Back</Text>
        </TouchableOpacity>
      </View>
    );

  function handleSubmit() {
    updateSurvey(Number(index), { submitted: true });
    setSubmitModal(false);
    router.back();
  }

  return (
    <View style={styles.page}>
      {/* Header */}
      <View style={[styles.header, { paddingTop: insets.top + 16 }]}>
        <TouchableOpacity
          onPress={() => router.back()}
          style={styles.backBtn}
          activeOpacity={0.7}
        >
          <Ionicons name="arrow-back" size={20} color={colors.textPrimary} />
        </TouchableOpacity>
        <TouchableOpacity
          style={{ flex: 1 }}
          onPress={() => router.push("/drawer/(tabs)")}
          activeOpacity={0.7}
        >
          <Text style={styles.headerTitle}>Survey Report</Text>
        </TouchableOpacity>
        <StatusChip submitted={survey.submitted} />
      </View>

      <ScrollView
        style={styles.body}
        contentContainerStyle={{ paddingBottom: 120 }}
        showsVerticalScrollIndicator={false}
      >
        {/* Main Details Card */}
        <Card style={styles.heroCard}>
          <Text style={styles.siteName}>{survey.site}</Text>
          <Text style={styles.clientName}>{survey.client}</Text>
          <View style={styles.chips}>
            <PriorityChip priority={survey.priority} />
          </View>
        </Card>

        <View style={styles.detailsList}>
          {/* Description */}
          <Card style={styles.detailCard}>
            <Text style={styles.sectionLabel}>DESCRIPTION</Text>
            <Text style={styles.sectionValue}>
              {survey.description || "No description provided."}
            </Text>
          </Card>

          {/* Date info */}
          <Card style={styles.detailCard}>
            <Text style={styles.sectionLabel}>INSPECTION DATE</Text>
            <View style={styles.row}>
              <Ionicons
                name="calendar-outline"
                size={16}
                color={colors.primary}
              />
              <Text style={styles.sectionValue}>{survey.date}</Text>
            </View>
          </Card>

          {/* Photo preview */}
          <Card style={styles.detailCard}>
            <Text style={styles.sectionLabel}>PHOTO EVIDENCE</Text>
            {survey.photo ? (
              <Image
                source={{ uri: survey.photo }}
                style={styles.photo}
                resizeMode="cover"
              />
            ) : (
              <View style={styles.noData}>
                <Ionicons
                  name="image-outline"
                  size={26}
                  color={colors.textMuted}
                />
                <Text style={styles.noDataText}>
                  No photo evidence attached
                </Text>
              </View>
            )}
          </Card>

          {/* Contact Details */}
          <Card style={styles.detailCard}>
            <Text style={styles.sectionLabel}>CONTACT PERSON</Text>
            {survey.contact ? (
              <View style={styles.contactContainer}>
                {survey.contactName ? (
                  <Text style={styles.contactName}>{survey.contactName}</Text>
                ) : null}
                <View style={styles.contactPhoneRow}>
                  <Ionicons name="call-outline" size={14} color={colors.sky} />
                  <Text style={styles.contactPhone}>{survey.contact}</Text>
                </View>
              </View>
            ) : (
              <View style={styles.noData}>
                <Ionicons
                  name="person-outline"
                  size={24}
                  color={colors.textMuted}
                />
                <Text style={styles.noDataText}>
                  No contact person assigned
                </Text>
              </View>
            )}
          </Card>

          {/* Location details & Map preview */}
          <Card style={styles.detailCard}>
            <Text style={styles.sectionLabel}>LOCATION COORDINATES</Text>
            {survey.location ? (
              <View style={styles.locationContainer}>
                <View style={styles.mapWrap}>
                  <MapView
                    style={styles.map}
                    initialRegion={{
                      latitude: survey.location.lat,
                      longitude: survey.location.lng,
                      latitudeDelta: 0.01,
                      longitudeDelta: 0.01,
                    }}
                    scrollEnabled={false}
                    zoomEnabled={false}
                  >
                    <Marker
                      coordinate={{
                        latitude: survey.location.lat,
                        longitude: survey.location.lng,
                      }}
                    />
                  </MapView>
                </View>
                <View style={styles.coordsRow}>
                  <Ionicons
                    name="location-outline"
                    size={14}
                    color={colors.primary}
                  />
                  <Text style={styles.coordText}>
                    Lat: {survey.location.lat.toFixed(6)}, Lng:{" "}
                    {survey.location.lng.toFixed(6)}
                  </Text>
                </View>
              </View>
            ) : (
              <View style={styles.noData}>
                <Ionicons
                  name="location-outline"
                  size={24}
                  color={colors.textMuted}
                />
                <Text style={styles.noDataText}>
                  No location coordinates mapped
                </Text>
              </View>
            )}
          </Card>

          {/* Custom Notes */}
          <Card style={styles.detailCard}>
            <Text style={styles.sectionLabel}>ADDITIONAL NOTES</Text>
            <Text style={styles.sectionValue}>
              {survey.notes || "No additional notes workspace entries."}
            </Text>
          </Card>
        </View>
      </ScrollView>

      {!survey.submitted && (
        <View
          style={[
            styles.actionsContainer,
            {
              position: "absolute",
              bottom: 0,
              left: 0,
              right: 0,
              paddingBottom: insets.bottom + 16,
            },
          ]}
        >
          <PrimaryButton
            title="Submit Final Report"
            onPress={() => setSubmitModal(true)}
            icon={
              <Ionicons
                name="checkmark-circle-outline"
                size={18}
                color="#FFF"
              />
            }
          />
        </View>
      )}

      <ConfirmationModal
        visible={submitModal}
        title="Submit Survey Report"
        message="Are you sure you want to finalize this survey report? Its status will be permanently marked as submitted."
        confirmLabel="Submit"
        onConfirm={handleSubmit}
        onCancel={() => setSubmitModal(false)}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  page: { flex: 1, backgroundColor: colors.canvas },
  center: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: colors.canvas,
  },
  notFoundText: {
    fontSize: 16,
    color: colors.textSecondary,
    fontWeight: "600",
  },
  backLink: { marginTop: 12 },
  backLinkText: { fontSize: 14, color: colors.primary, fontWeight: "700" },

  header: {
    backgroundColor: colors.canvas,
    paddingHorizontal: spacing.lg,
    paddingBottom: 20,
    borderBottomWidth: 1,
    borderBottomColor: colors.divider,
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
  },
  backBtn: {
    width: 38,
    height: 38,
    borderRadius: 12,
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
    alignItems: "center",
    justifyContent: "center",
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: "800",
    color: colors.textPrimary,
    letterSpacing: -0.4,
    flex: 1,
  },

  body: { flex: 1, padding: spacing.lg },

  heroCard: {
    backgroundColor: colors.base,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 18,
    padding: 20,
    marginBottom: 16,
  },
  siteName: {
    fontSize: 22,
    fontWeight: "800",
    color: colors.textPrimary,
    letterSpacing: -0.5,
  },
  clientName: { fontSize: 15, color: colors.textSecondary, marginTop: 4 },
  chips: { flexDirection: "row", gap: 6, marginTop: 12 },

  detailsList: { gap: 4 },

  detailCard: {
    backgroundColor: colors.base,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 16,
    padding: 16,
  },
  sectionLabel: {
    fontSize: 10,
    fontWeight: "700",
    color: colors.textMuted,
    letterSpacing: 0.8,
    textTransform: "uppercase",
    marginBottom: 8,
  },
  sectionValue: {
    fontSize: 15,
    color: colors.textPrimary,
    lineHeight: 22,
  },
  row: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },
  photo: {
    width: "100%",
    height: 220,
    borderRadius: 12,
    marginTop: 4,
    backgroundColor: colors.surface,
  },
  noData: {
    alignItems: "center",
    paddingVertical: 20,
    gap: 8,
  },
  noDataText: {
    fontSize: 13,
    color: colors.textMuted,
    fontWeight: "500",
  },
  contactContainer: {
    padding: 12,
    backgroundColor: colors.surface,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: colors.border,
    gap: 4,
  },
  contactName: { fontSize: 14, fontWeight: "700", color: colors.sky },
  contactPhoneRow: { flexDirection: "row", alignItems: "center", gap: 6 },
  contactPhone: { fontSize: 14, color: colors.textPrimary },

  locationContainer: {
    gap: 12,
  },
  mapWrap: {
    height: 200,
    borderRadius: 12,
    overflow: "hidden",
    borderWidth: 1,
    borderColor: colors.border,
  },
  map: { flex: 1 },
  coordsRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
  },
  coordText: { fontSize: 13, color: colors.textSecondary, fontWeight: "500" },

  actionsContainer: {
    paddingHorizontal: spacing.lg,
    paddingTop: 12,
    paddingBottom: 16,
    backgroundColor: colors.canvas,
    borderTopWidth: 1,
    borderTopColor: colors.divider,
    gap: 12,
  },
  buttonRow: {
    flexDirection: "row",
    gap: 8,
  },
  secondaryBtn: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 6,
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderRadius: 12,
    backgroundColor: colors.base,
    borderWidth: 1,
    borderColor: colors.border,
  },
  secondaryBtnText: {
    fontSize: 14,
    fontWeight: "700",
    color: colors.textPrimary,
  },
});
