import React, { useState } from "react";
import { View, Text, StyleSheet, Image, TouchableOpacity } from "react-native";
import { useNavigation } from "@react-navigation/native";
import { RootStackParamList } from "../../../types/navigation";
import { StackNavigationProp } from "@react-navigation/stack";

type SpecializationNavProp = StackNavigationProp<RootStackParamList, "JobList">;

const specializations = [
  { id: 1, title: "HR", subtitle: "People & Recruitment", icon: require("../../../assets/icons/graphics.png"), jobType: "HR" },
  { id: 2, title: "Development", subtitle: "Frontend & Backend", icon: require("../../../assets/icons/connections.png"), jobType: "Development" },
  { id: 3, title: "Facilities", subtitle: "Operations & Maintenance", icon: require("../../../assets/icons/graphics.png"), jobType: "Facilities" },
  { id: 4, title: "Security", subtitle: "Network & Data Protection", icon: require("../../../assets/icons/graphics.png"), jobType: "Security" },
  { id: 5, title: "UI/UX", subtitle: "Design based jobs", icon: require("../../../assets/icons/graphics.png"), jobType: "UI/UX" },
  { id: 6, title: "Software", subtitle: "Engineering & Testing", icon: require("../../../assets/icons/graphics.png"), jobType: "Software" },
  { id: 7, title: "Finance", subtitle: "Accounting & Auditing", icon: require("../../../assets/icons/graphics.png"), jobType: "Finance" },
  { id: 8, title: "Marketing", subtitle: "SEO & Social Media", icon: require("../../../assets/icons/graphics.png"), jobType: "Marketing" },
];

const SpecializationsScreen = () => {
  const navigation = useNavigation<SpecializationNavProp>();
  const [showAll, setShowAll] = useState(false);

  const displayedSpecializations = showAll ? specializations : specializations.slice(0, 4);

  const handlePress = (jobType: string) => {
    // Pass the exact key to match allJobs
    navigation.navigate("JobList", { jobType });
  };

  return (
    <View style={styles.container}>
      <View style={styles.headerRow}>
        <Text style={styles.sectionTitle}>Specializations</Text>
        <TouchableOpacity onPress={() => setShowAll(!showAll)}>
          <Text style={styles.viewAll}>{showAll ? "Show Less" : "View All"}</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.cardRow}>
        {displayedSpecializations.map((item) => (
          <TouchableOpacity
            key={item.id}
            style={styles.blueCard}
            onPress={() => handlePress(item.jobType)}
          >
            <Image source={item.icon} style={styles.cardIcon} />
            <Text style={styles.cardTitle}>{item.title}</Text>
            <Text style={styles.cardSubtitle}>{item.subtitle}</Text>
          </TouchableOpacity>
        ))}
      </View>
    </View>
  );
};

export default SpecializationsScreen;

const styles = StyleSheet.create({
  container: { paddingHorizontal: 20 },
  headerRow: { flexDirection: "row", justifyContent: "space-between", alignItems: "center", marginBottom: 12 },
  sectionTitle: { fontSize: 18, fontWeight: "bold" },
  viewAll: { fontSize: 14, color: "#1976D2", fontWeight: "600", paddingRight: 10 },
  cardRow: { flexDirection: "row", flexWrap: "wrap", justifyContent: "space-between" },
  blueCard: { backgroundColor: "#E3F2FD", padding: 16, borderRadius: 12, width: "48%", alignItems: "center", marginBottom: 12 },
  cardIcon: { width: 40, height: 40, marginBottom: 8, resizeMode: "contain" },
  cardTitle: { fontSize: 16, fontWeight: "bold" },
  cardSubtitle: { fontSize: 12, color: "#555", textAlign: "center" },
});
