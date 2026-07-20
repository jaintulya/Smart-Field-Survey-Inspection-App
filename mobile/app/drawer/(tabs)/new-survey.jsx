import * as ImagePicker from "expo-image-picker";
import { useState } from "react";
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  Image,
  Platform,
} from "react-native";
import { useFocusEffect, useRouter } from "expo-router";
import { Ionicons } from "@expo/vector-icons";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { colors, spacing, radius, typography } from "@/constants/theme";
import { useSurvey } from "@/store/SurveyContext";
import { Input } from "@/components/Input";
import { PrimaryButton } from "@/components/PrimaryButton";
import { Card } from "@/components/Card";
import DateTimePicker from "@react-native-community/datetimepicker";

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

const STEPS = ["Details", "Priority & Media"];

export default function CreateSurvey() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const {
    draftAttachments,
    addSurvey,
    setDraftAttachment,
    clearDraftAttachments,
  } = useSurvey();
  const [site, setSite] = useState("");
  const [client, setClient] = useState("");
  const [description, setDescription] = useState("");
  const [priority, setPriority] = useState("Medium");
  const [errors, setErrors] = useState({});
  const [photo, setPhoto] = useState(draftAttachments.photo || "");
  const [location, setLocation] = useState(draftAttachments.location || null);
  const [contact, setContact] = useState(draftAttachments.contact || "");
  const [contactName, setContactName] = useState(
    draftAttachments.contactName || "",
  );
  const [step, setStep] = useState(0);
  const [showPreview, setShowPreview] = useState(false);
  const [surveyDate, setSurveyDate] = useState(new Date());
  const [showDatePicker, setShowDatePicker] = useState(false);

  function formatDate(d) {
    return d.toLocaleDateString("en-IN", {
      day: "numeric",
      month: "long",
      year: "numeric",
    });
  }

  useFocusEffect(() => {
    setShowPreview(false);
    if (draftAttachments.photo) setPhoto(draftAttachments.photo);
    if (draftAttachments.location) setLocation(draftAttachments.location);
    if (draftAttachments.contact) {
      setContact(draftAttachments.contact);
      setContactName(draftAttachments.contactName || "");
    }
  });

  async function pickFromGallery() {
    const perm = await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (!perm.granted) return;
    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ["images"],
      quality: 0.8,
    });
    if (!result.canceled) {
      setPhoto(result.assets[0].uri);
      setDraftAttachment("photo", result.assets[0].uri);
    }
  }

  function validate() {
    const e = {};
    if (!site) e.site = "Required";
    if (!client) e.client = "Required";
    if (!description) e.description = "Required";
    setErrors(e);
    return !Object.keys(e).length;
  }

  function saveAndSubmit() {
    if (!validate()) {
      setStep(0);
      return;
    }
    addSurvey({
      site,
      client,
      description,
      priority,
      date: surveyDate.toLocaleString("en-IN", {
        day: "numeric",
        month: "short",
        year: "numeric",
        hour: "2-digit",
        minute: "2-digit",
      }),
      photo: photo || "",
      contact: contact || "",
      contactName: contactName || "",
      location,
      notes: "",
      submitted: true,
    });
    setSite("");
    setClient("");
    setDescription("");
    setPriority("Medium");
    setErrors({});
    setPhoto("");
    setLocation(null);
    setContact("");
    setContactName("");
    setSurveyDate(new Date());
    setStep(0);
    setShowPreview(false);
    clearDraftAttachments();
    router.replace("/drawer/(tabs)/history");
  }

  function saveDraft() {
    if (!validate()) {
      setStep(0);
      return;
    }
    addSurvey({
      site,
      client,
      description,
      priority,
      date: surveyDate.toLocaleString("en-IN", {
        day: "numeric",
        month: "short",
        year: "numeric",
        hour: "2-digit",
        minute: "2-digit",
      }),
      photo: photo || "",
      contact: contact || "",
      contactName: contactName || "",
      location,
      notes: "",
    });
    setSite("");
    setClient("");
    setDescription("");
    setPriority("Medium");
    setErrors({});
    setPhoto("");
    setLocation(null);
    setContact("");
    setContactName("");
    setSurveyDate(new Date());
    setStep(0);
    setShowPreview(false);
    clearDraftAttachments();
    router.replace("/drawer/(tabs)/history");
  }

  return (
    <View style={styles.page}>
      {/* Header */}
      <View style={[styles.header, { paddingTop: insets.top + 16 }]}>
        <View style={styles.headerTop}>
          <Text style={styles.headerTitle}>New Survey</Text>
          <Text style={styles.headerSub}>
            {showPreview ? "Review your survey" : "Fill in the details below"}
          </Text>
        </View>
        {!showPreview && (
          <View style={styles.stepRow}>
            {STEPS.map((s, i) => {
              const done = step > i;
              const active = step === i;
              return (
                <TouchableOpacity
                  key={i}
                  style={styles.stepItem}
                  onPress={() => setStep(i)}
                >
                  <View
                    style={[
                      styles.stepDot,
                      active && styles.stepDotActive,
                      done && styles.stepDotDone,
                    ]}
                  >
                    {done ? (
                      <Ionicons name="checkmark" size={12} color="#FFF" />
                    ) : (
                      <Text
                        style={[
                          styles.stepNum,
                          (active || done) && { color: "#FFF" },
                        ]}
                      >
                        {i + 1}
                      </Text>
                    )}
                  </View>
                  <Text
                    style={[
                      styles.stepLabel,
                      (active || done) && { color: colors.primary },
                    ]}
                  >
                    {s}
                  </Text>
                  {i < STEPS.length - 1 && (
                    <View
                      style={[styles.stepLine, done && styles.stepLineDone]}
                    />
                  )}
                </TouchableOpacity>
              );
            })}
          </View>
        )}
      </View>

      <ScrollView
        style={styles.body}
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        {/* Preview */}
        {showPreview ? (
          <View style={styles.previewContainer}>
            <Card style={styles.previewCard}>
              <Text style={styles.previewLabel}>SITE NAME</Text>
              <Text style={styles.previewValue}>{site}</Text>
            </Card>
            <Card style={styles.previewCard}>
              <Text style={styles.previewLabel}>CLIENT NAME</Text>
              <Text style={styles.previewValue}>{client}</Text>
            </Card>
            <Card style={styles.previewCard}>
              <Text style={styles.previewLabel}>DESCRIPTION</Text>
              <Text style={styles.previewValue}>{description}</Text>
            </Card>
            <Card style={styles.previewCard}>
              <Text style={styles.previewLabel}>PRIORITY</Text>
              <View style={styles.previewPriorityRow}>
                <View
                  style={[
                    styles.previewPrioDot,
                    {
                      backgroundColor: priorities.find(
                        (p) => p.key === priority,
                      ).color,
                    },
                  ]}
                />
                <Text
                  style={[
                    styles.previewValue,
                    { color: priorities.find((p) => p.key === priority).color },
                  ]}
                >
                  {priority}
                </Text>
              </View>
            </Card>
            <Card style={styles.previewCard}>
              <Text style={styles.previewLabel}>SURVEY DATE</Text>
              <Text style={styles.previewValue}>{formatDate(surveyDate)}</Text>
            </Card>
            <Card style={styles.previewCard}>
              <Text style={styles.previewLabel}>PHOTO</Text>
              {photo ? (
                <Image
                  source={{ uri: photo }}
                  style={styles.previewPhoto}
                  resizeMode="cover"
                />
              ) : (
                <Text style={styles.previewEmpty}>No photo</Text>
              )}
            </Card>
            <Card style={styles.previewCard}>
              <Text style={styles.previewLabel}>LOCATION</Text>
              {location ? (
                <Text style={styles.previewValue}>
                  {location.lat.toFixed(4)}, {location.lng.toFixed(4)}
                </Text>
              ) : (
                <Text style={styles.previewEmpty}>Not set</Text>
              )}
            </Card>
            <Card style={styles.previewCard}>
              <Text style={styles.previewLabel}>CONTACT</Text>
              {contact ? (
                <Text style={styles.previewValue}>
                  {contactName ? `${contactName} · ${contact}` : contact}
                </Text>
              ) : (
                <Text style={styles.previewEmpty}>Not set</Text>
              )}
            </Card>
          </View>
        ) : (
          <>
            {/* Step 0: Details */}
            {step === 0 && (
              <>
                <Input
                  label="Site Name *"
                  value={site}
                  onChangeText={(t) => {
                    setSite(t);
                    setErrors((p) => {
                      const n = { ...p };
                      delete n.site;
                      return n;
                    });
                  }}
                  placeholder="Enter site name"
                  error={errors.site}
                />
                <Input
                  label="Client Name *"
                  value={client}
                  onChangeText={(t) => {
                    setClient(t);
                    setErrors((p) => {
                      const n = { ...p };
                      delete n.client;
                      return n;
                    });
                  }}
                  placeholder="Enter client name"
                  error={errors.client}
                />
                <Input
                  label="Description *"
                  value={description}
                  onChangeText={(t) => {
                    setDescription(t);
                    setErrors((p) => {
                      const n = { ...p };
                      delete n.description;
                      return n;
                    });
                  }}
                  placeholder="Describe the survey site and purpose"
                  multiline
                  error={errors.description}
                />
              </>
            )}

            {/* Step 1: Priority + Media */}
            {step === 1 && (
              <>
                <Text style={styles.fieldLabel}>SELECT PRIORITY</Text>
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
                          size={22}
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
                        <View
                          style={[
                            styles.prioCheck,
                            { backgroundColor: p.color },
                          ]}
                        >
                          <Ionicons name="checkmark" size={11} color="#FFF" />
                        </View>
                      )}
                    </TouchableOpacity>
                  ))}
                </View>
                <TouchableOpacity
                  onPress={() => setShowDatePicker(true)}
                  activeOpacity={0.7}
                >
                  <Card style={styles.dateCard}>
                    <View style={styles.dateRow}>
                      <View style={styles.dateIconWrap}>
                        <Ionicons
                          name="calendar-outline"
                          size={20}
                          color={colors.primary}
                        />
                      </View>
                      <View style={{ flex: 1 }}>
                        <Text style={styles.fieldLabelSmall}>SURVEY DATE</Text>
                        <Text style={styles.dateValue}>
                          {formatDate(surveyDate)}
                        </Text>
                      </View>
                      <Ionicons
                        name="chevron-down"
                        size={16}
                        color={colors.textMuted}
                      />
                    </View>
                  </Card>
                </TouchableOpacity>
                {showDatePicker && (
                  <DateTimePicker
                    value={surveyDate}
                    mode="date"
                    display={Platform.OS === "ios" ? "spinner" : "default"}
                    onChange={(event, selectedDate) => {
                      setShowDatePicker(Platform.OS === "ios");
                      if (selectedDate) setSurveyDate(selectedDate);
                    }}
                  />
                )}
                {Platform.OS === "ios" && showDatePicker && (
                  <TouchableOpacity
                    onPress={() => setShowDatePicker(false)}
                    style={{ alignItems: "center", paddingVertical: 8 }}
                  >
                    <Text
                      style={{
                        fontSize: 14,
                        fontWeight: "600",
                        color: colors.primary,
                      }}
                    >
                      Done
                    </Text>
                  </TouchableOpacity>
                )}

                {/* Optional Attachments */}
                <Text style={[styles.fieldLabel, { marginTop: 20 }]}>
                  OPTIONAL MEDIA
                </Text>

                {/* Photo */}
                <Card style={styles.attachCard}>
                  <View style={styles.attachCardHeader}>
                    <View
                      style={[
                        styles.attachIconWrap,
                        { backgroundColor: colors.violetBg },
                      ]}
                    >
                      <Ionicons
                        name="camera-outline"
                        size={18}
                        color={colors.violet}
                      />
                    </View>
                    <Text style={styles.attachCardTitle}>Photo</Text>
                  </View>
                  {photo ? (
                    <View style={styles.photoPreviewWrap}>
                      <Image
                        source={{ uri: photo }}
                        style={styles.photoPreview}
                      />
                      <TouchableOpacity
                        style={styles.photoRemoveBtn}
                        onPress={() => {
                          setPhoto("");
                          setDraftAttachment("photo", null);
                        }}
                      >
                        <Ionicons
                          name="close-circle"
                          size={24}
                          color={colors.danger}
                        />
                      </TouchableOpacity>
                    </View>
                  ) : null}
                  <View style={styles.attachBtns}>
                    <TouchableOpacity
                      style={styles.attachBtn}
                      onPress={() => router.push("/drawer/camera")}
                    >
                      <Ionicons
                        name="camera-outline"
                        size={16}
                        color={colors.violet}
                      />
                      <Text
                        style={[styles.attachBtnText, { color: colors.violet }]}
                      >
                        Camera
                      </Text>
                    </TouchableOpacity>
                    <TouchableOpacity
                      style={styles.attachBtn}
                      onPress={pickFromGallery}
                    >
                      <Ionicons
                        name="image-outline"
                        size={16}
                        color={colors.sky}
                      />
                      <Text
                        style={[styles.attachBtnText, { color: colors.sky }]}
                      >
                        Gallery
                      </Text>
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
                    <Text style={styles.attachCardTitle}>Location</Text>
                  </View>
                  {location ? (
                    <View style={styles.attachedItem}>
                      <Ionicons
                        name="location-outline"
                        size={16}
                        color={colors.amber}
                      />
                      <Text
                        style={[styles.attachedText, { color: colors.amber }]}
                      >
                        {location.lat.toFixed(4)}, {location.lng.toFixed(4)}
                      </Text>
                      <TouchableOpacity
                        onPress={() => {
                          setLocation(null);
                          setDraftAttachment("location", null);
                        }}
                      >
                        <Ionicons
                          name="close-circle-outline"
                          size={18}
                          color={colors.danger}
                        />
                      </TouchableOpacity>
                    </View>
                  ) : (
                    <TouchableOpacity
                      style={styles.attachBtn}
                      onPress={() => router.push("/drawer/location")}
                    >
                      <Ionicons
                        name="navigate-outline"
                        size={16}
                        color={colors.amber}
                      />
                      <Text
                        style={[styles.attachBtnText, { color: colors.amber }]}
                      >
                        Get Current Location
                      </Text>
                    </TouchableOpacity>
                  )}
                </Card>

                {/* Contact */}
                <Card style={styles.attachCard}>
                  <View style={styles.attachCardHeader}>
                    <View
                      style={[
                        styles.attachIconWrap,
                        { backgroundColor: colors.skyBg },
                      ]}
                    >
                      <Ionicons
                        name="people-outline"
                        size={18}
                        color={colors.sky}
                      />
                    </View>
                    <Text style={styles.attachCardTitle}>Contact</Text>
                  </View>
                  {contact ? (
                    <View style={styles.attachedItem}>
                      <Ionicons
                        name="person-outline"
                        size={16}
                        color={colors.sky}
                      />
                      <Text
                        style={[styles.attachedText, { color: colors.sky }]}
                      >
                        {contactName ? `${contactName} · ` : ""}
                        {contact}
                      </Text>
                      <TouchableOpacity
                        onPress={() => {
                          setContact("");
                          setContactName("");
                          setDraftAttachment("contact", null);
                          setDraftAttachment("contactName", "");
                        }}
                      >
                        <Ionicons
                          name="close-circle-outline"
                          size={18}
                          color={colors.danger}
                        />
                      </TouchableOpacity>
                    </View>
                  ) : (
                    <TouchableOpacity
                      style={styles.attachBtn}
                      onPress={() => router.push("/drawer/contacts")}
                    >
                      <Ionicons
                        name="people-outline"
                        size={16}
                        color={colors.sky}
                      />
                      <Text
                        style={[styles.attachBtnText, { color: colors.sky }]}
                      >
                        Pick from Contacts
                      </Text>
                    </TouchableOpacity>
                  )}
                </Card>
              </>
            )}
          </>
        )}
      </ScrollView>

      {/* Footer */}
      <View style={[styles.footer, { paddingBottom: insets.bottom + 80 }]}>
        <View style={styles.footerBg} />
        <View style={styles.footerBtns}>
          {showPreview ? (
            <>
              <View style={{ flexDirection: "row", gap: 12 }}>
                <PrimaryButton
                  title="Edit"
                  onPress={() => setShowPreview(false)}
                  variant="outline"
                  style={{ flex: 1 }}
                  icon={
                    <Ionicons
                      name="create-outline"
                      size={16}
                      color={colors.primary}
                    />
                  }
                />
                <PrimaryButton
                  title="Save Draft"
                  onPress={saveDraft}
                  style={{ flex: 1 }}
                  variant="outline"
                  icon={
                    <Ionicons
                      name="bookmark-outline"
                      size={16}
                      color={colors.primary}
                    />
                  }
                />
              </View>
              <PrimaryButton
                title="Submit"
                onPress={saveAndSubmit}
                icon={
                  <Ionicons
                    name="checkmark-circle-outline"
                    size={16}
                    color="#FFF"
                  />
                }
              />
            </>
          ) : step === 0 ? (
            <View style={{ alignItems: "center" }}>
              <TouchableOpacity
                style={styles.nextBtn}
                onPress={() => {
                  if (validate()) setStep(step + 1);
                }}
                activeOpacity={0.8}
              >
                <Text style={styles.nextBtnText}>Next</Text>
                <Ionicons name="arrow-forward" size={16} color="#FFF" />
              </TouchableOpacity>
            </View>
          ) : (
            <View style={{ flexDirection: "row", gap: 12 }}>
              <View style={{ flex: 1 }}>
                <PrimaryButton
                  title="Back"
                  onPress={() => setStep(step - 1)}
                  variant="outline"
                  icon={
                    <Ionicons
                      name="chevron-back"
                      size={16}
                      color={colors.primary}
                    />
                  }
                />
              </View>
              <View style={{ flex: 1 }}>
                <PrimaryButton
                  title="Submit"
                  onPress={() => {
                    if (validate()) setShowPreview(true);
                  }}
                  icon={
                    <Ionicons
                      name="checkmark-circle-outline"
                      size={16}
                      color="#FFF"
                    />
                  }
                />
              </View>
            </View>
          )}
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  page: { flex: 1, backgroundColor: colors.canvas },

  header: {
    backgroundColor: colors.canvas,
    paddingHorizontal: spacing.lg,
    paddingBottom: 20,
    borderBottomWidth: 1,
    borderBottomColor: colors.divider,
  },
  headerTop: { marginBottom: 20 },
  headerTitle: {
    fontSize: 28,
    fontWeight: "800",
    color: colors.textPrimary,
    letterSpacing: -0.8,
  },
  headerSub: { fontSize: 13, color: colors.textMuted, marginTop: 4 },

  stepRow: { flexDirection: "row", alignItems: "center", gap: 0 },
  stepItem: { flexDirection: "row", alignItems: "center", gap: 8 },
  stepDot: {
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: colors.surface,
    borderWidth: 1.5,
    borderColor: colors.border,
    alignItems: "center",
    justifyContent: "center",
  },
  stepDotActive: {
    backgroundColor: colors.primary,
    borderColor: colors.primary,
  },
  stepDotDone: {
    backgroundColor: colors.primaryDark,
    borderColor: colors.primaryDark,
  },
  stepNum: { fontSize: 12, fontWeight: "700", color: colors.textMuted },
  stepLabel: { fontSize: 12, fontWeight: "600", color: colors.textMuted },
  stepLine: {
    width: 24,
    height: 1.5,
    backgroundColor: colors.border,
    marginHorizontal: 4,
  },
  stepLineDone: { backgroundColor: colors.primary },

  body: { flex: 1 },
  content: { padding: spacing.lg, paddingBottom: 220, gap: 0 },

  fieldLabel: {
    fontSize: 11,
    fontWeight: "700",
    color: colors.textMuted,
    letterSpacing: 1,
    textTransform: "uppercase",
    marginBottom: 14,
  },
  fieldLabelSmall: {
    fontSize: 10,
    fontWeight: "700",
    color: colors.textMuted,
    letterSpacing: 0.8,
    textTransform: "uppercase",
  },

  priorityCards: { gap: 10, marginBottom: 16 },
  priorityCard: {
    flexDirection: "row",
    alignItems: "center",
    gap: 14,
    padding: 16,
    borderRadius: 16,
    backgroundColor: colors.base,
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.15)",
    position: "relative",
  },
  prioIconWrap: {
    width: 44,
    height: 44,
    borderRadius: 12,
    alignItems: "center",
    justifyContent: "center",
  },
  prioKey: {
    fontSize: 16,
    fontWeight: "700",
    color: colors.textPrimary,
    flex: 1,
  },
  prioDesc: { fontSize: 12, color: colors.textMuted },
  prioCheck: {
    width: 22,
    height: 22,
    borderRadius: 11,
    alignItems: "center",
    justifyContent: "center",
    marginLeft: "auto",
    alignSelf: "center",
  },

  dateCard: { marginBottom: 0 },
  dateRow: { flexDirection: "row", alignItems: "center", gap: 14 },
  dateIconWrap: {
    width: 44,
    height: 44,
    borderRadius: 12,
    backgroundColor: colors.primaryBg,
    alignItems: "center",
    justifyContent: "center",
  },
  dateValue: {
    fontSize: 16,
    fontWeight: "600",
    color: colors.textPrimary,
    marginTop: 2,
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
  attachedItem: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    padding: 12,
    borderRadius: 10,
    backgroundColor: colors.elevated,
  },
  attachedText: { flex: 1, fontSize: 13, fontWeight: "600" },

  footer: {
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
    paddingHorizontal: spacing.lg,
    paddingTop: 16,
  },
  footerBg: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: colors.canvas,
    borderTopWidth: 1,
    borderTopColor: colors.divider,
  },
  footerBtns: { flexDirection: "column", gap: 12 },

  previewContainer: { gap: 12 },
  previewCard: {
    backgroundColor: colors.base,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 16,
    padding: 16,
    gap: 6,
  },
  previewLabel: {
    fontSize: 10,
    fontWeight: "700",
    color: colors.textMuted,
    letterSpacing: 0.8,
    textTransform: "uppercase",
  },
  previewValue: {
    fontSize: 15,
    fontWeight: "600",
    color: colors.textPrimary,
  },
  previewPriorityRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },
  previewPrioDot: {
    width: 10,
    height: 10,
    borderRadius: 5,
  },
  previewPhoto: {
    width: "100%",
    height: 180,
    borderRadius: 12,
    backgroundColor: colors.surface,
    marginTop: 4,
  },
  previewEmpty: {
    fontSize: 13,
    color: colors.textMuted,
    fontStyle: "italic",
  },
  nextBtn: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    paddingHorizontal: 48,
    height: 50,
    borderRadius: 14,
    backgroundColor: colors.primary,
  },
  nextBtnText: {
    fontSize: 15,
    fontWeight: "700",
    color: "#FFF",
    letterSpacing: 0.2,
  },
});
