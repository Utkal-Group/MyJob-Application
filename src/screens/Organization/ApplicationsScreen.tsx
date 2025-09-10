import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  ActivityIndicator,
  TouchableOpacity,
  Alert,
} from 'react-native';
import axios from 'axios';
import apiConfig from '../../context/config';
import { useRoute } from '@react-navigation/native';

type Job = {
  id: string;
  degName: string;
  jobLocation: string;
  createdAt: string;
  yearsOfExperience: number;
};

type Application = {
  id: string;
  job_id: string;
  resume_url: string;
  user: {
    username: string;
    phone_number: string;
    email: string;
  };
};

const ApplicationsScreen = () => {
  const route = useRoute();
  const [applications, setApplications] = useState<Application[]>([]);
  const [loading, setLoading] = useState(true);
  const jobIdFromParams = (route.params as any)?.jobId;

  useEffect(() => {
    const fetchApplications = async () => {
      try {
        setLoading(true);
        console.log('📦 Fetching applications...');
        console.log('🆔 jobIdFromParams:', jobIdFromParams);

        if (jobIdFromParams) {
          // 🔍 Fetch applications for a specific job
          console.log(`🔍 Fetching applications for job ID: ${jobIdFromParams}`);
          const res = await axios.get(`${apiConfig.apiUrl}/job-applications/${jobIdFromParams}`);
          console.log('✅ Applications fetched:', res.data);
          setApplications(res.data);
        } else {
          // 📋 No jobId passed — fetch all jobs posted by this organization
          console.log('📋 No jobId in route — fetching all posted jobs...');
          const jobsRes = await axios.get(`${apiConfig.apiUrl}/posted-jobs`);
          console.log('✅ Jobs fetched:', jobsRes.data);
          const jobs: Job[] = jobsRes.data.data.map((job: any) => ({
            id: job.id || job._id, // fallback for Mongo/Sequelize
            degName: job.degName,
            jobLocation: job.jobLocation,
            createdAt: job.createdAt,
            yearsOfExperience: job.yearsOfExperience,
          }));

          const allApplications: Application[] = [];

          for (const job of jobs) {
            try {
              console.log(`📨 Fetching applications for job ${job.id}`);
              const appsRes = await axios.get(`${apiConfig.apiUrl}/job-applications/${job.id}`);
              console.log(`✅ Applications for job ${job.id}:`, appsRes.data);
              allApplications.push(...appsRes.data);
            } catch (error: any) {
              console.warn(`❌ Failed to fetch applications for job ${job.id}:`, error?.response?.data?.message || error.message);
            }
          }

          setApplications(allApplications);
        }

        setLoading(false);
      } catch (error: any) {
        setLoading(false);
        console.error('🚨 Error fetching applications:', error?.response?.data || error.message);
        Alert.alert('Error', error?.response?.data?.message || 'Failed to fetch applications');
      }
    };

    fetchApplications();
  }, [jobIdFromParams]);

  const renderItem = ({ item }: { item: Application }) => (
    <View style={styles.card}>
      <Text style={styles.title}>👤 {item.user?.username || 'No Name'}</Text>
      <Text style={styles.text}>📧 {item.user?.email}</Text>
      <Text style={styles.text}>📞 {item.user?.phone_number}</Text>
      <TouchableOpacity
        onPress={() => {
          console.log('📄 Resume URL pressed:', item.resume_url);
          Alert.alert('Resume Link', item.resume_url);
        }}
        style={styles.resumeBtn}
      >
        <Text style={styles.resumeBtnText}>📄 View Resume</Text>
      </TouchableOpacity>
    </View>
  );

  if (loading) {
    return (
      <View style={styles.loaderContainer}>
        <ActivityIndicator size="large" color="#007BFF" />
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Text style={styles.header}>Job Applications</Text>
      {applications.length === 0 ? (
        <Text style={styles.emptyText}>No applications found.</Text>
      ) : (
        <FlatList
          data={applications}
          keyExtractor={(item) => item.id}
          renderItem={renderItem}
          contentContainerStyle={{ paddingBottom: 20 }}
        />
      )}
    </View>
  );
};

export default ApplicationsScreen;

// 🖌️ Styles
const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
    backgroundColor: '#FAFAFA',
  },
  header: {
    fontSize: 22,
    fontWeight: 'bold',
    marginBottom: 16,
    color: '#222',
  },
  card: {
    backgroundColor: '#fff',
    borderRadius: 10,
    padding: 16,
    marginBottom: 12,
    elevation: 2,
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 4,
  },
  title: {
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 6,
  },
  text: {
    fontSize: 14,
    marginBottom: 4,
    color: '#333',
  },
  resumeBtn: {
    marginTop: 10,
    backgroundColor: '#007BFF',
    padding: 10,
    borderRadius: 6,
    alignItems: 'center',
  },
  resumeBtnText: {
    color: '#fff',
    fontSize: 14,
  },
  loaderContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  emptyText: {
    textAlign: 'center',
    marginTop: 40,
    fontSize: 16,
    color: '#777',
  },
});
