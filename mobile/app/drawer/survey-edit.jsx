import * as ImagePicker from "expo-image-picker";
import * as ExpoLocation from "expo-location";
import * as ExpoContacts from "expo-contacts";
import { useState } from "react";
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  Image,
  FlatList,
  Modal,
  StyleSheet,
} from "react-native";
import { useLocalSearchParams, useRouter } from "expo-router";
import { LinearGradient } from "expo-linear-gradient";
import { Ionicons } from "@expo/vector-icons";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import {
  colors,
  spacing,
  radius,
  typography,
  gradients,
} from "@/constants/theme";
import { useSurvey } from "@/store/SurveyContext";
import { Input } from "@/components/Input";
import { Card } from "@/components/Card";
import { PrimaryButton } from "@/components/PrimaryButton";

const priorities = [
  {
    key: "High",
    icon: "flame-outline",
    color: colors.danger,
    bg: colors.dangerBg,
    label: "High Priority",
  },
  {
    key: "Medium",
    icon: "remove-circle-outline",
    color: colors.amber,
    bg: colors.amberBg,
    label: "Medium",
  },
  {
    key: "Low",
    icon: "checkmark-circle-outline",
    color: colors.primary,
    bg: colors.primaryBg,
    label: "Low Priority",
  },
];

export default function SurveyEditScreen() {
  const { index } = useLocalSearchParams();
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { surveys, updateSurvey } = useSurvey();
  const survey = surveys[Number(index)];

  const [site, setSite] = useState(survey?.site || "");
  const [client, setClient] = useState(survey?.client || "");
  const [description, setDescription] = useState(survey?.description || "");
  const [priority, setPriority] = useState(survey?.priority || "Medium");
  const [photo, setPhoto] = useState(survey?.photo || "");
  const [contact, setContact] = useState(survey?.contact || "");
  const [contactName, setContactName] = useState(survey?.contactName || "");
  const [location, setLocation] = useState(survey?.location || null);
  const [notes, setNotes] = useState(survey?.notes || "");
  const [showContacts, setShowContacts] = useState(false);
  const [contactList, setContactList] = useState([]);
  const [loadingContacts, setLoadingContacts] = useState(false);

  if (!survey)
    return (
      <View style={styles.center}>
        <Text style={styles.notFoundText}>Survey report not found</Text>
        <TouchableOpacity onPress={() => router.back()} style={styles.backLink}>
          <Text style={styles.backLinkText}>Go Back</Text>
        </TouchableOpacity>
      </View>
    );

  async function pickFromGallery() {
    const perm = await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (!perm.granted) return;
    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ["images"],
      quality: 0.8,
    });
    if (!result.canceled) setPhoto(result.assets[0].uri);
  }

  async function takePhoto() {
    const perm = await ImagePicker.requestCameraPermissionsAsync();
    if (!perm.granted) return;
    const result = await ImagePicker.launchCameraAsync({ quality: 0.8 });
    if (!result.canceled) setPhoto(result.assets[0].uri);
  }

  async function getNewLocation() {
    const { status } = await ExpoLocation.requestForegroundPermissionsAsync();
    if (status !== "granted") return;
    const loc = await ExpoLocation.getCurrentPositionAsync({
      accuracy: ExpoLocation.Accuracy.High,
    });
    setLocation({ lat: loc.coords.latitude, lng: loc.coords.longitude });
  }

  async function openContacts() {
    setLoadingContacts(true);
    const { status } = await ExpoContacts.requestPermissionsAsync();
    if (status !== "granted") {
      setLoadingContacts(false);
      return;
    }
    const { data } = await ExpoContacts.getContactsAsync({ sort: "firstName" });
    setContactList(data || []);
    setShowContacts(true);
    setLoadingContacts(false);
  }

  function selectContact(item) {
    const name =
      `${item.firstName || ""} ${item.lastName || ""}`.trim() || "Unknown";
    const phone = item.phoneNumbers?.[0]?.number || "";
    setContact(phone);
    setContactName(name);
    setShowContacts(false);
  }

  function saveChanges() {
    updateSurvey(Number(index), {
      site,
      client,
      description,
      priority,
      photo,
      contact,
      contactName,
      location,
      notes,
    });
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
          <Text style={styles.headerTitle}>Edit Survey</Text>
        </TouchableOpacity>
      </View>

      <ScrollView
        style={styles.body}
        contentContainerStyle={{ padding: spacing.lg, paddingBottom: 60 }}
        showsVerticalScrollIndicator={false}
      >
        <Input
          label="Site Name"
          value={site}
          onChangeText={setSite}
          placeholder="Enter site name"
        />
        <Input
          label="Client Name"
          value={client}
          onChangeText={setClient}
          placeholder="Enter client name"
        />
        <Input
          label="Description"
          value={description}
          onChangeText={setDescription}
          placeholder="Enter description"
          multiline
        />

        {/* Priority */}
        <Text style={styles.fieldLabel}>PRIORITY STATUS</Text>
        <View style={styles.priorityCards}>
          {priorities.map((p) => (
            <TouchableOpacity
              key={p.key}
              style={[
                styles.priorityCard,
                priority === p.key && {
                  borderColor: p.color,
                  backgroundColor: p.bg,
                },
              ]}
              onPress={() => setPriority(p.key)}
              activeOpacity={0.75}
            >
              <View
                style={[
                  styles.prioIconWrap,
                  {
                    backgroundColor:
                      priority === p.key ? p.color : colors.surface,
                  },
                ]}
              >
                <Ionicons
                  name={p.icon}
                  size={20}
                  color={priority === p.key ? "#FFF" : p.color}
                />
              </View>
              <Text
                style={[
                  styles.prioKey,
                  priority === p.key && { color: p.color },
                ]}
              >
                {p.key}
              </Text>
              {priority === p.key && (
                <View style={[styles.prioCheck, { backgroundColor: p.color }]}>
                  <Ionicons name="checkmark" size={11} color="#FFF" />
                </View>
              )}
            </TouchableOpacity>
          ))}
        </View>

        {/* Photo */}
        <Card style={styles.attachCard}>
          <View style={styles.attachCardHeader}>
            <View
              style={[
                styles.attachIconWrap,
                { backgroundColor: colors.violetBg },
              ]}
            >
              <Ionicons name="camera-outline" size={18} color={colors.violet} />
            </View>
            <Text style={styles.attachCardTitle}>Photo Evidence</Text>
          </View>
          {photo ? (
            <View style={styles.photoPreviewWrap}>
              <Image source={{ uri: photo }} style={styles.photoPreview} />
              <TouchableOpacity
                style={styles.photoRemoveBtn}
                onPress={() => setPhoto("")}
              >
                <Ionicons name="close-circle" size={24} color={colors.danger} />
              </TouchableOpacity>
            </View>
          ) : null}
          <View style={styles.attachBtns}>
            <TouchableOpacity style={styles.attachBtn} onPress={takePhoto}>
              <Ionicons name="camera-outline" size={16} color={colors.violet} />
              <Text style={[styles.attachBtnText, { color: colors.violet }]}>
                Camera
              </Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={styles.attachBtn}
              onPress={pickFromGallery}
            >
              <Ionicons name="image-outline" size={16} color={colors.sky} />
              <Text style={[styles.attachBtnText, { color: colors.sky }]}>
                Gallery
              </Text>
            </TouchableOpacity>
          </View>
        </Card>

        {/* Contact */}
        <Card style={styles.attachCard}>
          <View style={styles.attachCardHeader}>
            <View
              style={[styles.attachIconWrap, { backgroundColor: colors.skyBg }]}
            >
              <Ionicons name="people-outline" size={18} color={colors.sky} />
            </View>
            <Text style={styles.attachCardTitle}>Contact Person</Text>
          </View>
          {contactName ? (
            <Text style={styles.contactLabel}>{contactName}</Text>
          ) : null}
          <View style={styles.contactRow}>
            <Input
              label="Number"
              value={contact}
              onChangeText={setContact}
              keyboardType="phone-pad"
              style={{ flex: 1, marginBottom: 0 }}
            />
            <TouchableOpacity
              style={styles.pickBtn}
              onPress={openContacts}
              activeOpacity={0.7}
            >
              <Ionicons
                name="people-outline"
                size={20}
                color={colors.primary}
              />
            </TouchableOpacity>
          </View>
        </Card>

        {/* Location */}
        <Card style={styles.attachCard}>
          <View style={styles.attachCardHeader}>
            <View
              style={[
                styles.attachIconWrap,
                { backgroundColor: colors.amberBg },
              ]}
            >
              <Ionicons
                name="location-outline"
                size={18}
                color={colors.amber}
              />
            </View>
            <Text style={styles.attachCardTitle}>Location Coordinates</Text>
          </View>
          {location ? (
            <View style={styles.locItem}>
              <Ionicons
                name="location-outline"
                size={16}
                color={colors.amber}
              />
              <Text style={[styles.locText, { color: colors.amber }]}>
                Lat: {location.lat.toFixed(6)}, Lng: {location.lng.toFixed(6)}
              </Text>
              <TouchableOpacity onPress={() => setLocation(null)}>
                <Ionicons
                  name="close-circle-outline"
                  size={18}
                  color={colors.danger}
                />
              </TouchableOpacity>
            </View>
          ) : null}
          <TouchableOpacity style={styles.attachBtn} onPress={getNewLocation}>
            <Ionicons name="navigate-outline" size={16} color={colors.amber} />
            <Text style={[styles.attachBtnText, { color: colors.amber }]}>
              Update Current Location
            </Text>
          </TouchableOpacity>
        </Card>

        {/* Notes Workspace */}
        <Input
          label="Notes"
          value={notes}
          onChangeText={setNotes}
          placeholder="Add inspection notes workspace details..."
          multiline
        />

        <View style={{ marginTop: 12 }}>
          <PrimaryButton
            title="Save Changes"
            onPress={saveChanges}
            icon={<Ionicons name="save-outline" size={18} color="#FFF" />}
          />
        </View>
      </ScrollView>

      {/* Contact selector modal bottom sheet */}
      <Modal
        visible={showContacts}
        animationType="slide"
        transparent
        onRequestClose={() => setShowContacts(false)}
      >
        <View style={styles.modalOverlay}>
          <TouchableOpacity
            style={styles.dismissOverlay}
            activeOpacity={1}
            onPress={() => setShowContacts(false)}
          />
          <View style={styles.modal}>
            <View style={styles.modalHeader}>
              <Text style={styles.modalTitle}>Select Contact</Text>
              <TouchableOpacity
                onPress={() => setShowContacts(false)}
                style={styles.closeModalBtn}
              >
                <Ionicons name="close" size={22} color={colors.textPrimary} />
              </TouchableOpacity>
            </View>
            <FlatList
              data={contactList}
              keyExtractor={(item) => item.id || Math.random().toString()}
              contentContainerStyle={{
                paddingHorizontal: spacing.lg,
                paddingBottom: 40,
              }}
              renderItem={({ item }) => {
                const name =
                  `${item.firstName || ""} ${item.lastName || ""}`.trim() ||
                  "Unknown";
                const initial = (item.firstName || "?")[0].toUpperCase();
                const phone = item.phoneNumbers?.[0]?.number;
                return (
                  <TouchableOpacity
                    style={styles.contactItem}
                    onPress={() => selectContact(item)}
                    activeOpacity={0.7}
                  >
                    <View style={styles.contactAvatar}>
                      <Text style={styles.contactAvatarText}>{initial}</Text>
                    </View>
                    <View style={{ flex: 1 }}>
                      <Text style={styles.contactItemName}>{name}</Text>
                      <Text style={styles.contactItemPhone}>
                        {phone || "No Number"}
                      </Text>
                    </View>
                    {phone ? (
                      <Ionicons
                        name="chevron-forward"
                        size={16}
                        color={colors.primary}
                      />
                    ) : null}
                  </TouchableOpacity>
                );
              }}
            />
          </View>
        </View>
      </Modal>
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

  body: { flex: 1 },
  fieldLabel: {
    fontSize: 11,
    fontWeight: "700",
    color: colors.textMuted,
    letterSpacing: 1,
    textTransform: "uppercase",
    marginBottom: 12,
    marginTop: 8,
  },

  priorityCards: { gap: 10, marginBottom: 16 },
  priorityCard: {
    flexDirection: "row",
    alignItems: "center",
    gap: 14,
    padding: 14,
    borderRadius: 14,
    backgroundColor: colors.base,
    borderWidth: 1.5,
    borderColor: colors.border,
    borderTopWidth: 2,
    borderTopColor: "rgba(255,255,255,0.3)",
    position: "relative",
  },
  prioIconWrap: {
    width: 38,
    height: 38,
    borderRadius: 10,
    alignItems: "center",
    justifyContent: "center",
  },
  prioKey: {
    fontSize: 15,
    fontWeight: "700",
    color: colors.textPrimary,
    flex: 1,
  },
  prioCheck: {
    position: "absolute",
    top: 12,
    right: 12,
    width: 20,
    height: 20,
    borderRadius: 10,
    alignItems: "center",
    justifyContent: "center",
  },

  attachCard: { marginBottom: 8 },
  attachCardHeader: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    marginBottom: 14,
  },
  attachIconWrap: {
    width: 34,
    height: 34,
    borderRadius: 10,
    alignItems: "center",
    justifyContent: "center",
  },
  attachCardTitle: {
    fontSize: 15,
    fontWeight: "700",
    color: colors.textPrimary,
  },
  photoPreviewWrap: { position: "relative", marginBottom: 12 },
  photoPreview: {
    width: "100%",
    height: 160,
    borderRadius: 12,
    backgroundColor: colors.surface,
  },
  photoRemoveBtn: { position: "absolute", top: 8, right: 8 },
  attachBtns: { flexDirection: "row", gap: 10 },
  attachBtn: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    paddingVertical: 10,
    paddingHorizontal: 14,
    borderRadius: 10,
    borderWidth: 1.5,
    borderColor: colors.border,
    backgroundColor: colors.elevated,
  },
  attachBtnText: { fontSize: 13, fontWeight: "600" },

  contactLabel: {
    fontSize: 14,
    fontWeight: "700",
    color: colors.sky,
    marginBottom: 8,
  },
  contactRow: { flexDirection: "row", gap: 10, alignItems: "center" },
  pickBtn: {
    width: 58,
    height: 58,
    borderRadius: 14,
    borderWidth: 1.5,
    borderColor: colors.border,
    backgroundColor: colors.surface,
    alignItems: "center",
    justifyContent: "center",
  },

  locItem: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    padding: 12,
    borderRadius: 10,
    backgroundColor: colors.elevated,
    marginBottom: 10,
  },
  locText: { flex: 1, fontSize: 13, fontWeight: "600" },

  modalOverlay: {
    flex: 1,
    backgroundColor: "rgba(22,32,50,0.85)",
    justifyContent: "flex-end",
  },
  dismissOverlay: {
    position: "absolute",
    top: 0,
    bottom: 0,
    left: 0,
    right: 0,
  },
  modal: {
    backgroundColor: colors.surface,
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    maxHeight: "75%",
    paddingBottom: 20,
    borderTopWidth: 1,
    borderTopColor: colors.border,
  },
  modalHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    padding: spacing.lg,
    borderBottomWidth: 1,
    borderBottomColor: colors.divider,
    marginBottom: 12,
  },
  modalTitle: {
    fontSize: 18,
    fontWeight: "800",
    color: colors.textPrimary,
    letterSpacing: -0.3,
  },
  closeModalBtn: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: colors.elevated,
    alignItems: "center",
    justifyContent: "center",
  },
  contactItem: {
    flexDirection: "row",
    alignItems: "center",
    padding: 12,
    backgroundColor: colors.base,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: colors.border,
    marginBottom: 8,
    gap: 12,
  },
  contactAvatar: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: colors.primary,
    alignItems: "center",
    justifyContent: "center",
  },
  contactAvatarText: { color: "#FFF", fontSize: 14, fontWeight: "800" },
  contactItemName: {
    fontSize: 14,
    fontWeight: "700",
    color: colors.textPrimary,
  },
  contactItemPhone: { fontSize: 12, color: colors.textSecondary, marginTop: 2 },
});
