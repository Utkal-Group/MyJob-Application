import React from "react";
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  Alert,
  Image,
} from "react-native";
import { RouteProp, useRoute } from "@react-navigation/native";

type JobDetailsRouteParams = {
  JobDetails: {
    title: string;
    organization: string;
    location: string;
    jobType: string;
    workPlaceType: string;
    experience: number;
    skills: string[];
    description: string;
    applied_at: string;
    salary?: string;
    companyLogo?: string;
  };
};

const JobDetailsScreen = () => {
  const route = useRoute<RouteProp<JobDetailsRouteParams, "JobDetails">>();
  const job = route.params;

  const handleApply = () => {
    Alert.alert("Application Sent", `You have applied for ${job.title}`);
  };

  return (
    <View style={styles.container}>
      <ScrollView contentContainerStyle={styles.scroll}>
        {/* Company Banner */}
        <View style={styles.bannerContainer}>
          <Image
            source={{
              uri:
                job.companyLogo ||
                "https://via.placeholder.com/200/007bff/ffffff?text=Company",
            }}
            style={styles.companyLogo}
          />
          <View style={styles.bannerText}>
            <Text style={styles.title}>{job.title}</Text>
            <Text style={styles.organization}>{job.organization}</Text>
          </View>
        </View>

        {/* Job Info (separate cards) */}
        <View style={styles.infoCard}>
          <Text style={styles.cardTitle}>📍 Location</Text>
          <Text style={styles.cardText}>{job.location}</Text>
        </View>

        <View style={styles.infoCard}>
          <Text style={styles.cardTitle}>💼 Job Type</Text>
          <Text style={styles.cardText}>
            {job.jobType} ({job.workPlaceType})
          </Text>
        </View>

        <View style={styles.infoCard}>
          <Text style={styles.cardTitle}>⭐ Experience</Text>
          <Text style={styles.cardText}>{job.experience}+ years</Text>
        </View>

        <View style={styles.infoCard}>
          <Text style={styles.cardTitle}>💰 Salary</Text>
          <Text style={styles.cardText}>{job.salary || "Not Disclosed"}</Text>
        </View>

        {/* Skills */}
        <Text style={styles.sectionTitle}>Required Skills</Text>
        <View style={styles.skillsContainer}>
          {job.skills?.map((skill, index) => (
            <View key={index} style={styles.skillBadge}>
              <Text style={styles.skillText}>{skill}</Text>
            </View>
          ))}
        </View>

        {/* Description */}
        <Text style={styles.sectionTitle}>Job Description</Text>
        <Text style={styles.text}>{job.description}</Text>

        {/* Applied Date */}
        <Text style={styles.appliedDate}>
          📅 Applied On: {new Date(job.applied_at).toLocaleDateString()}
        </Text>
      </ScrollView>

      {/* Sticky Apply Button */}
      <View style={styles.footer}>
        <TouchableOpacity style={styles.applyButton} onPress={handleApply}>
          <Text style={styles.applyText}>Apply Now</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

export default JobDetailsScreen;

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#f8f9fa" },
  scroll: { paddingBottom: 80 },
  bannerContainer: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#fff",
    padding: 18,
    borderBottomWidth: 1,
    borderColor: "#eee",
  },
  companyLogo: {
    width: 100, 
    height: 100,
    borderRadius: 12,
    marginRight: 16,
    backgroundColor: "#eee",
  },
  bannerText: { flex: 1 },
  title: { fontSize: 24, fontWeight: "bold", color: "#222" },
  organization: { fontSize: 16, color: "#555", marginTop: 6 },

  infoCard: {
    backgroundColor: "#fff",
    padding: 16,
    marginHorizontal: 16,
    marginTop: 12,
    borderRadius: 10,
    elevation: 2,
    shadowColor: "#000",
    shadowOpacity: 0.08,
    shadowRadius: 4,
  },
  cardTitle: {
    fontSize: 16,
    fontWeight: "600",
    color: "#333",
    marginBottom: 6,
  },
  cardText: { fontSize: 15, color: "#555" },

  sectionTitle: {
    fontSize: 18,
    fontWeight: "bold",
    marginHorizontal: 16,
    marginTop: 16,
    marginBottom: 8,
    color: "#222",
  },
  skillsContainer: {
    flexDirection: "row",
    flexWrap: "wrap",
    marginHorizontal: 16,
    marginBottom: 16,
  },
  skillBadge: {
    backgroundColor: "#007bff20",
    paddingVertical: 6,
    paddingHorizontal: 12,
    borderRadius: 20,
    margin: 4,
  },
  skillText: { fontSize: 14, color: "#007bff", fontWeight: "600" },
  text: {
    fontSize: 15,
    color: "#444",
    lineHeight: 22,
    marginHorizontal: 16,
    marginBottom: 16,
  },
  appliedDate: {
    fontSize: 14,
    color: "#888",
    marginHorizontal: 16,
    marginBottom: 20,
    fontStyle: "italic",
  },
  footer: {
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
    padding: 12,
    borderTopWidth: 1,
    borderColor: "#ddd",
    backgroundColor: "#fff",
  },
  applyButton: {
    backgroundColor: "#007bff",
    padding: 14,
    borderRadius: 10,
    alignItems: "center",
  },
  applyText: { color: "#fff", fontSize: 16, fontWeight: "bold" },
});
