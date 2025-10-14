// src/screens/JobSeeker/ApplyJobScreen.tsx
import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Alert,
} from "react-native";
import DocumentPicker from "react-native-document-picker";

type ApplyJobProps = {
  route: {
    params: {
      jobId: string;
      jobTitle: string;
    };
  };
};

const ApplyJobScreen = ({ route }: ApplyJobProps) => {
  const { jobId, jobTitle } = route.params;
  const [resume, setResume] = useState<string | null>(
    "https://example.com/my-existing-resume.pdf" // demo resume URL
  );
  const [newResume, setNewResume] = useState<any>(null);

  const handlePickResume = async () => {
    try {
      const file = await DocumentPicker.pick({
        type: [DocumentPicker.types.pdf],
      });
      setNewResume(file[0]);
    } catch (err) {
      if (!DocumentPicker.isCancel(err)) {
        Alert.alert("Error", "Failed to pick a resume");
      }
    }
  };

  const handleSubmit = () => {
    Alert.alert(
      "Application Submitted",
      `You applied for ${jobTitle} with ${
        newResume ? "new resume" : "existing resume"
      }.`
    );
  };

  return (
    <View style={styles.container}>
      <Text style={styles.heading}>Apply for {jobTitle}</Text>

      {/* Existing Resume */}
      <View style={styles.card}>
        <Text style={styles.cardTitle}>📄 Existing Resume</Text>
        {resume ? (
          <TouchableOpacity
            onPress={() => Alert.alert("Resume", "Preview existing resume")}
          >
            <Text style={styles.link}>View Resume</Text>
          </TouchableOpacity>
        ) : (
          <Text style={styles.noResume}>No resume uploaded yet</Text>
        )}
      </View>

      {/* Upload New Resume */}
      <View style={styles.card}>
        <Text style={styles.cardTitle}>📤 Upload New Resume</Text>
        <TouchableOpacity style={styles.uploadButton} onPress={handlePickResume}>
          <Text style={styles.uploadText}>
            {newResume ? "Change Resume" : "Upload Resume"}
          </Text>
        </TouchableOpacity>
        {newResume && (
          <Text style={styles.selectedFile}>✅ {newResume.name}</Text>
        )}
      </View>

      {/* Submit Button */}
      <TouchableOpacity style={styles.submitButton} onPress={handleSubmit}>
        <Text style={styles.submitText}>Submit Application</Text>
      </TouchableOpacity>
    </View>
  );
};

export default ApplyJobScreen;

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#f8f9fa", padding: 16 },
  heading: { fontSize: 20, fontWeight: "bold", marginBottom: 20 },
  card: {
    backgroundColor: "#fff",
    padding: 16,
    borderRadius: 10,
    marginBottom: 20,
    elevation: 2,
  },
  cardTitle: { fontSize: 16, fontWeight: "600", marginBottom: 8 },
  link: { color: "#007bff", fontSize: 15 },
  noResume: { color: "#888", fontSize: 14 },
  uploadButton: {
    backgroundColor: "#007bff20",
    padding: 12,
    borderRadius: 8,
    alignItems: "center",
  },
  uploadText: { color: "#007bff", fontWeight: "600" },
  selectedFile: { marginTop: 10, fontSize: 14, color: "#333" },
  submitButton: {
    backgroundColor: "#007bff",
    padding: 14,
    borderRadius: 10,
    alignItems: "center",
    marginTop: "auto",
  },
  submitText: { color: "#fff", fontSize: 16, fontWeight: "bold" },
});
