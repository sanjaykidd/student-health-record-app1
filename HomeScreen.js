import React from 'react';
import { View, Text, ScrollView, TouchableOpacity, StyleSheet, Dimensions } from 'react-native';
import { Shield, Activity, FileText, Lock, RefreshCw, Users, ArrowRight } from 'lucide-react-native';
import { Colors } from '../theme';

const { width } = Dimensions.get('window');

const FeatureCard = ({ icon: Icon, title, desc }) => (
    <View style={styles.card}>
        <View style={styles.iconContainer}><Icon color={Colors.primary} size={24} /></View>
        <Text style={styles.cardTitle}>{title}</Text>
        <Text style={styles.cardDesc}>{desc}</Text>
    </View>
);

export default function HomeScreen() {
    return (
        <ScrollView style={{ backgroundColor: Colors.lightBg }}>
            {/* Hero Section */}
            <View style={styles.hero}>
                <Text style={styles.heroTitle}>Student Health Record Management System</Text>
                <Text style={styles.heroSub}>A comprehensive solution for managing student health records efficiently and securely.</Text>
                <TouchableOpacity style={styles.heroBtn}>
                    <Text style={styles.heroBtnText}>Get Started</Text>
                    <ArrowRight color={Colors.primary} size={18} style={{ marginLeft: 8 }} />
                </TouchableOpacity>

                <View style={styles.heroStats}>
                    <View style={styles.statItem}>
                        <Text style={styles.statNumber}>10k+</Text>
                        <Text style={styles.statLabel}>Students</Text>
                    </View>
                    <View style={styles.statDivider} />
                    <View style={styles.statItem}>
                        <Text style={styles.statNumber}>500+</Text>
                        <Text style={styles.statLabel}>Institutes</Text>
                    </View>
                </View>
            </View>

            {/* Features Grid */}
            <View style={styles.section}>
                <Text style={styles.sectionTitle}>Key Features</Text>
                <Text style={styles.sectionSub}>Powerful tools designed to simplify health record management</Text>
                <View style={styles.grid}>
                    <FeatureCard icon={Users} title="User Management" desc="Role-based access control for administrators, medical staff, and students." />
                    <FeatureCard icon={Activity} title="Health Records" desc="Store and manage complete medical histories, allergies, and checkups." />
                    <FeatureCard icon={FileText} title="Report Generation" desc="Generate comprehensive health reports with PDF export functionality." />
                    <FeatureCard icon={Lock} title="Data Encryption" desc="Advanced encryption protocols to protect sensitive medical information." />
                    <FeatureCard icon={RefreshCw} title="Real-time Updates" desc="Instant access to updated health records and medical info across platforms." />
                    <FeatureCard icon={Shield} title="Secure & Compliant" desc="Ensuring data privacy and security through strict authorization protocols." />
                </View>
            </View>

            {/* CTA Section */}
            <View style={styles.ctaSection}>
                <Text style={styles.ctaTitle}>Ready to Get Started?</Text>
                <TouchableOpacity style={styles.ctaBtn}>
                    <Text style={styles.ctaBtnText}>Access Dashboard</Text>
                </TouchableOpacity>
            </View>
        </ScrollView>
    );
}

const styles = StyleSheet.create({
    hero: { backgroundColor: Colors.primary, padding: 30, paddingTop: 50, alignItems: 'center', borderBottomLeftRadius: 40, borderBottomRightRadius: 40 },
    heroTitle: { color: 'white', fontSize: 28, fontWeight: '800', textAlign: 'center', lineHeight: 36 },
    heroSub: { color: '#DBEAFE', textAlign: 'center', marginTop: 15, fontSize: 15, opacity: 0.9, paddingHorizontal: 10 },
    heroBtn: { backgroundColor: 'white', paddingVertical: 14, paddingHorizontal: 28, borderRadius: 12, marginTop: 25, flexDirection: 'row', alignItems: 'center', elevation: 4 },
    heroBtnText: { color: Colors.primary, fontWeight: '700', fontSize: 16 },
    heroStats: { flexDirection: 'row', marginTop: 30, backgroundColor: 'rgba(255,255,255,0.1)', borderRadius: 15, padding: 15 },
    statItem: { alignItems: 'center', paddingHorizontal: 20 },
    statNumber: { color: 'white', fontSize: 18, fontWeight: 'bold' },
    statLabel: { color: '#DBEAFE', fontSize: 12 },
    statDivider: { width: 1, height: '100%', backgroundColor: 'rgba(255,255,255,0.2)' },
    section: { padding: 20, marginTop: 10 },
    sectionTitle: { fontSize: 24, fontWeight: '800', textAlign: 'center', color: Colors.dark },
    sectionSub: { fontSize: 14, color: Colors.textGray, textAlign: 'center', marginTop: 5, marginBottom: 25 },
    grid: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between' },
    card: { backgroundColor: 'white', width: '48%', padding: 18, borderRadius: 16, marginBottom: 15, elevation: 3, shadowColor: '#000', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.05, shadowRadius: 8 },
    iconContainer: { backgroundColor: Colors.primaryLight, padding: 12, borderRadius: 10, alignSelf: 'flex-start', marginBottom: 12 },
    cardTitle: { fontWeight: '700', fontSize: 14, color: Colors.dark },
    cardDesc: { fontSize: 11, color: Colors.textGray, marginTop: 6, lineHeight: 16 },
    ctaSection: { margin: 20, padding: 30, backgroundColor: Colors.dark, borderRadius: 24, alignItems: 'center' },
    ctaTitle: { color: 'white', fontSize: 22, fontWeight: 'bold', marginBottom: 20 },
    ctaBtn: { backgroundColor: 'white', paddingVertical: 12, paddingHorizontal: 24, borderRadius: 10 },
    ctaBtnText: { color: Colors.dark, fontWeight: 'bold' }
});
