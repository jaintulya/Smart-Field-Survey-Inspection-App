import { useRef, useState } from "react";
import { View, Text, Image, TouchableOpacity, StyleSheet } from "react-native";
import { CameraView, useCameraPermissions } from "expo-camera";
import { useRouter, useLocalSearchParams } from "expo-router";
import { LinearGradient } from "expo-linear-gradient";
import { Ionicons } from "@expo/vector-icons";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useNavigation } from "@react-navigation/native";
import {
  colors,
  spacing,
  radius,
  typography,
  gradients,
} from "@/constants/theme";
import { useSurvey } from "@/store/SurveyContext";
import { PrimaryButton } from "@/components/PrimaryButton";

export default function CameraScreen() {
  const cameraRef = useRef(null);
  const router = useRouter();
  const navigation = useNavigation();
  const insets = useSafeAreaInsets();
  const { source } = useLocalSearchParams();
  const { setDraftAttachment } = useSurvey();
  const [permission, requestPermission] = useCameraPermissions();
  const [photo, setPhoto] = useState(null);
  const [time, setTime] = useState("");

  async function takePhoto() {
    if (!cameraRef.current) return;
    const result = await cameraRef.current.takePictureAsync();
    setPhoto(result.uri);
    setTime(
      new Date().toLocaleString("en-IN", {
        hour: "2-digit",
        minute: "2-digit",
        day: "numeric",
        month: "short",
      }),
    );
  }

  function handleUseForSurvey() {
    if (!photo) return;
    setDraftAttachment("photo", photo);
    if (source === "dashboard") router.replace("/drawer/new-survey");
    else router.back();
  }

  // Loading state
  if (!permission)
    return (
      <View style={styles.center}>
        <Text style={styles.centerText}>Loading camera...</Text>
      </View>
    );

  // Permission denied
  if (!permission.granted)
    return (
      <View style={styles.center}>
        <LinearGradient
          colors={[colors.violetGlow, colors.violetBg]}
          style={styles.permIcon}
        >
          <Ionicons name="camera-outline" size={40} color={colors.violet} />
        </LinearGradient>
        <Text style={styles.permTitle}>Camera Access Required</Text>
        <Text style={styles.permSub}>
          Allow camera access to capture site photos
        </Text>
        <View style={{ marginTop: 24, width: "80%" }}>
          <PrimaryButton title="Allow Camera" onPress={requestPermission} />
        </View>
      </View>
    );

  // Preview
  if (photo)
    return (
      <View style={styles.previewPage}>
        <Image
          source={{ uri: photo }}
          style={styles.previewImage}
          resizeMode="contain"
        />

        {/* Close button */}
        <TouchableOpacity
          style={[styles.closeBtn, { top: insets.top + 16 }]}
          onPress={() => setPhoto(null)}
        >
          <Ionicons name="close" size={22} color="#FFF" />
        </TouchableOpacity>

        {/* Bottom overlay */}
        <LinearGradient
          colors={["transparent", "rgba(22,32,50,0.92)"]}
          style={styles.previewOverlay}
        >
          <View style={styles.captureTimePill}>
            <Ionicons
              name="time-outline"
              size={13}
              color="rgba(255,255,255,0.7)"
            />
            <Text style={styles.captureTime}>{time}</Text>
          </View>
          <Text style={styles.previewTitle}>Photo Preview</Text>
          <View style={styles.previewActions}>
            <TouchableOpacity
              style={styles.previewAction}
              onPress={() => setPhoto(null)}
            >
              <View
                style={[
                  styles.previewActionIcon,
                  { backgroundColor: "rgba(255,255,255,0.12)" },
                ]}
              >
                <Ionicons name="refresh-outline" size={22} color="#FFF" />
              </View>
              <Text style={styles.previewActionLabel}>Retake</Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={styles.previewAction}
              onPress={() => setPhoto(null)}
            >
              <View
                style={[
                  styles.previewActionIcon,
                  { backgroundColor: colors.dangerBg },
                ]}
              >
                <Ionicons
                  name="trash-outline"
                  size={22}
                  color={colors.danger}
                />
              </View>
              <Text
                style={[styles.previewActionLabel, { color: colors.danger }]}
              >
                Delete
              </Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={styles.previewAction}
              onPress={handleUseForSurvey}
            >
              <View
                style={[
                  styles.previewActionIcon,
                  {
                    backgroundColor: colors.primary,
                  },
                ]}
              >
                <Ionicons name="checkmark-outline" size={22} color="#FFFFFF" />
              </View>
              <Text style={[styles.previewActionLabel, { color: "#FFFFFF" }]}>
                Use Photo
              </Text>
            </TouchableOpacity>
          </View>
        </LinearGradient>
      </View>
    );

  // Camera live
  return (
    <View style={styles.page}>
      <CameraView ref={cameraRef} style={styles.camera} facing="back" />

      {/* Top bar */}
      <View style={[styles.topBar, { paddingTop: insets.top + 12 }]}>
        <TouchableOpacity
          onPress={() => navigation.openDrawer()}
          activeOpacity={0.7}
        >
          <View
            style={{
              width: 48,
              height: 48,
              borderRadius: 14,
              backgroundColor: colors.violetBg,
              borderWidth: 1,
              borderColor: colors.violetBg,
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <Ionicons name="camera-outline" size={24} color={colors.violet} />
          </View>
        </TouchableOpacity>
        <View style={{ width: 40 }} />
      </View>

      {/* Bottom bar */}
      <LinearGradient
        colors={["transparent", "rgba(22,32,50,0.95)"]}
        style={[styles.bottomBar, { paddingBottom: insets.bottom + 24 }]}
      >
        <Text style={styles.captureHint}>Tap to capture</Text>
        <TouchableOpacity
          style={styles.captureBtn}
          onPress={takePhoto}
          activeOpacity={0.85}
        >
          <View style={styles.captureOuter}>
            <View style={styles.captureInner} />
          </View>
        </TouchableOpacity>
      </LinearGradient>
    </View>
  );
}

const styles = StyleSheet.create({
  page: { flex: 1, backgroundColor: "#1E293B" },
  camera: { flex: 1 },
  center: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: colors.canvas,
    gap: 12,
    padding: spacing.lg,
  },
  centerText: { fontSize: 15, color: colors.textSecondary },
  permIcon: {
    width: 90,
    height: 90,
    borderRadius: 45,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 20,
    borderWidth: 1,
    borderColor: colors.violetBg,
  },
  permTitle: {
    fontSize: 22,
    fontWeight: "800",
    color: colors.textPrimary,
    letterSpacing: -0.5,
  },
  permSub: {
    fontSize: 14,
    color: colors.textMuted,
    textAlign: "center",
    lineHeight: 22,
    marginTop: 6,
  },

  topBar: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 20,
    paddingBottom: 16,
  },
  closeBtn: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: "rgba(22,32,50,0.9)",
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.1)",
  },
  moduleLabel: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    backgroundColor: "rgba(22,32,50,0.9)",
    paddingHorizontal: 12,
    paddingVertical: 7,
    borderRadius: radius.full,
    borderWidth: 1,
    borderColor: colors.violetBg,
  },
  moduleLabelText: { fontSize: 13, fontWeight: "700", color: colors.violet },

  bottomBar: {
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
    alignItems: "center",
    paddingTop: 40,
    gap: 12,
  },
  captureHint: {
    fontSize: 12,
    fontWeight: "500",
    color: "rgba(255,255,255,0.4)",
    letterSpacing: 0.3,
  },
  captureBtn: { marginBottom: 8 },
  captureOuter: {
    width: 80,
    height: 80,
    borderRadius: 40,
    borderWidth: 3.5,
    borderColor: "rgba(255,255,255,0.85)",
    alignItems: "center",
    justifyContent: "center",
  },
  captureInner: {
    width: 62,
    height: 62,
    borderRadius: 31,
    backgroundColor: "#FFFFFF",
  },

  // Preview
  previewPage: { flex: 1, backgroundColor: "#1E293B" },
  previewImage: { flex: 1 },
  previewOverlay: {
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
    paddingTop: 60,
    paddingHorizontal: spacing.lg,
    paddingBottom: 48,
    alignItems: "center",
  },
  captureTimePill: {
    flexDirection: "row",
    alignItems: "center",
    gap: 5,
    backgroundColor: "rgba(255,255,255,0.12)",
    paddingHorizontal: 12,
    paddingVertical: 5,
    borderRadius: radius.full,
    marginBottom: 12,
  },
  captureTime: {
    fontSize: 12,
    fontWeight: "600",
    color: "rgba(255,255,255,0.7)",
  },
  previewTitle: {
    fontSize: 20,
    fontWeight: "800",
    color: "#FFF",
    marginBottom: 24,
    letterSpacing: -0.4,
  },
  previewActions: { flexDirection: "row", gap: 20 },
  previewAction: { alignItems: "center", gap: 8 },
  previewActionIcon: {
    width: 58,
    height: 58,
    borderRadius: 18,
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.1)",
  },
  previewActionLabel: { fontSize: 12, fontWeight: "700", color: "#FFF" },
});
