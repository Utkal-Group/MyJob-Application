import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  ActivityIndicator,
  TouchableOpacity,
  Alert,
  Linking,
} from "react-native";
import axios from "axios";
import apiConfig from "../../context/config";

type Application = {
  id: string;
  resume_url: string;
  applied_at: string;
  applicant: {
    fullName: string;
    phone: string;
    email: string;
  };
  job?: {
    degName: string;
    jobLocation: string;
  };
};

const ApplicationsScreen: React.FC<{ companyId: string }> = ({ companyId }) => {
  const [applications, setApplications] = useState<Application[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchCompanyApplications = async () => {
      try {
        setLoading(true);
        console.log("📦 Fetching all applications for this company...");

        const res = await axios.get(
          `${apiConfig.apiUrl}/applications/company/${companyId}`
        );
        setApplications(res.data.applications || []);
        console.log(
          `✅ ${res.data.applications?.length || 0} applications fetched`
        );
      } catch (error: any) {
        console.error("🚨 Error fetching applications:", error.message);
        Alert.alert("Error", "Failed to fetch applications for this company");
      } finally {
        setLoading(false);
      }
    };

    fetchCompanyApplications();
  }, [companyId]);

  const openResume = async (url: string) => {
    try {
      const supported = await Linking.canOpenURL(url);
      if (supported) {
        await Linking.openURL(url);
      } else {
        Alert.alert("Error", "Cannot open this resume link");
      }
    } catch (error) {
      Alert.alert("Error", "Something went wrong while opening resume");
    }
  };

  const renderItem = ({ item }: { item: Application }) => (
    <View style={styles.card}>
      <Text style={styles.title}>
        👤 {item.applicant?.fullName || "No Name"}
      </Text>
      <Text style={styles.text}>📧 {item.applicant?.email}</Text>
      <Text style={styles.text}>📞 {item.applicant?.phone}</Text>
      <Text style={styles.text}>💼 {item.job?.degName || "N/A"}</Text>
      <Text style={styles.text}>
        📍 {item.job?.jobLocation || "Location N/A"}
      </Text>
      <Text style={styles.text}>
        ⏰ Applied At: {new Date(item.applied_at).toLocaleString()}
      </Text>

      <TouchableOpacity
        style={styles.button}
        onPress={() => openResume(item.resume_url)}
      >
        <Text style={styles.buttonText}>📄 View Resume</Text>
      </TouchableOpacity>
    </View>
  );

  if (loading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" color="#007bff" />
        <Text>Loading applications...</Text>
      </View>
    );
  }

  return (
    <FlatList
      data={applications}
      renderItem={renderItem}
      keyExtractor={(item) => item.id.toString()}
      contentContainerStyle={styles.container}
      ListEmptyComponent={
        <Text style={styles.empty}>No applications found 🚫</Text>
      }
    />
  );
};

export default ApplicationsScreen;

const styles = StyleSheet.create({
  container: {
    padding: 12,
  },
  card: {
    backgroundColor: "#fff",
    padding: 14,
    borderRadius: 10,
    marginBottom: 12,
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  title: {
    fontSize: 16,
    fontWeight: "bold",
    marginBottom: 6,
  },
  text: {
    fontSize: 14,
    marginBottom: 3,
  },
  button: {
    marginTop: 10,
    backgroundColor: "#007bff",
    padding: 10,
    borderRadius: 8,
    alignItems: "center",
  },
  buttonText: {
    color: "#fff",
    fontWeight: "bold",
  },
  empty: {
    textAlign: "center",
    marginTop: 40,
    fontSize: 16,
    color: "#555",
  },
  center: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
});
