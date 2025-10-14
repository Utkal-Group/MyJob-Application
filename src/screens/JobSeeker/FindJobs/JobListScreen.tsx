import React from "react";
import { View, Text, StyleSheet, FlatList } from "react-native";
import { RouteProp, useRoute } from "@react-navigation/native";
import { RootStackParamList } from "../../../types/navigation";

type JobListRouteProp = RouteProp<RootStackParamList, "JobList">;

const JobListScreen = () => {
  const route = useRoute<JobListRouteProp>();
  const { jobType } = route.params;

  // 🔹 Demo jobs data
  const jobs = [
    { id: "1", title: "Remote React Developer", type: "Remote" },
    { id: "2", title: "Full-Time Backend Engineer", type: "Full Time" },
    { id: "3", title: "Part-Time Graphic Designer", type: "Part Time" },
    { id: "4", title: "Software Engineering Intern", type: "Internship" },
    { id: "5", title: "Remote UI/UX Designer", type: "Remote" },
    { id: "6", title: "Full-Time Data Scientist", type: "Full Time" },
  ];

  // 🔹 Filter jobs by selected type
  const filteredJobs = jobs.filter((job) => job.type === jobType);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>{jobType} Jobs</Text>
      <Text style={styles.subtitle}>
        Showing jobs filtered by: <Text style={styles.highlight}>{jobType}</Text>
      </Text>

      {filteredJobs.length > 0 ? (
        <FlatList
          data={filteredJobs}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => (
            <View style={styles.jobCard}>
              <Text style={styles.jobTitle}>{item.title}</Text>
              <Text style={styles.jobType}>{item.type}</Text>
            </View>
          )}
        />
      ) : (
        <Text style={styles.noJobs}>No jobs found for {jobType}</Text>
      )}
    </View>
  );
};

export default JobListScreen;

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: "#F9FAFB" },
  title: { fontSize: 24, fontWeight: "bold", marginBottom: 10, color: "#111827" },
  subtitle: { fontSize: 16, marginBottom: 20, color: "#374151" },
  highlight: { fontWeight: "bold", color: "#2563EB" },
  jobCard: {
    backgroundColor: "#fff",
    padding: 15,
    borderRadius: 10,
    marginBottom: 12,
    elevation: 2,
  },
  jobTitle: { fontSize: 18, fontWeight: "600", color: "#111827" },
  jobType: { fontSize: 14, color: "#6B7280", marginTop: 4 },
  noJobs: { fontSize: 16, color: "red", marginTop: 20, textAlign: "center" },
});
