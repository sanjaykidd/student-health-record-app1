import React from 'react';
import { View, Text, ScrollView, StyleSheet, Image } from 'react-native';
import { Colors } from '../theme';
import { Activity, Target, Shield, Users } from 'lucide-react-native';

const Section = ({ title, content, icon: Icon }) => (
    <View style={styles.section}>
        <View style={styles.sectionHeader}>
            <View style={styles.iconBox}><Icon color={Colors.primary} size={20} /></View>
            <Text style={styles.sectionTitle}>{title}</Text>
        </View>
        <Text style={styles.sectionText}>{content}</Text>
    </View>
);

export default function AboutScreen() {
    return (
        <ScrollView style={{ backgroundColor: Colors.white }}>
            <View style={styles.header}>
                <View style={styles.brandBadge}>
                    <Activity color="white" size={32} />
                </View>
                <Text style={styles.title}>About HealthTrack</Text>
                <Text style={styles.subtitle}>Transforming student health management through innovative technology and comprehensive care solutions.</Text>
            </View>

            <View style={styles.content}>
                <Section
                    icon={Target}
                    title="Our Mission"
                    content="HealthTrack is dedicated to revolutionizing student health record management in educational institutions. We provide a comprehensive, secure, and user-friendly platform that enables healthcare administrators, medical staff, and students to efficiently manage and access vital health information."
                />

                <Section
                    icon={Shield}
                    title="Data Security"
                    content="We prioritize the privacy and security of sensitive medical data. Our platform uses enterprise-grade encryption and follows strict compliance standards to ensure that personal health information remains confidential and protected at all times."
                />

                <Section
                    icon={Users}
                    title="For Everyone"
                    content="Whether you are a student tracking your vaccinations, a doctor managing checkups, or an admin overseeing the entire system, HealthTrack provides tailored tools to make your workflow seamless and efficient."
                />
            </View>

            <View style={styles.footer}>
                <Text style={styles.footerText}>© 2026 HealthTrack. All rights reserved.</Text>
                <Text style={styles.footerSubText}>Version 1.0.0 (Stable)</Text>
            </View>
        </ScrollView>
    );
}

const styles = StyleSheet.create({
    header: { alignItems: 'center', padding: 40, backgroundColor: Colors.lightBg, borderBottomLeftRadius: 30, borderBottomRightRadius: 30 },
    brandBadge: { backgroundColor: Colors.primary, padding: 15, borderRadius: 20, marginBottom: 20, elevation: 5 },
    title: { fontSize: 26, fontWeight: '800', color: Colors.dark, marginBottom: 12 },
    subtitle: { fontSize: 15, color: Colors.textGray, textAlign: 'center', lineHeight: 22, paddingHorizontal: 10 },
    content: { padding: 20 },
    section: { marginBottom: 25, backgroundColor: '#F8FAFC', padding: 20, borderRadius: 18, borderWidth: 1, borderColor: '#EDF2F7' },
    sectionHeader: { flexDirection: 'row', alignItems: 'center', marginBottom: 12 },
    iconBox: { backgroundColor: 'rgba(37, 99, 235, 0.1)', padding: 8, borderRadius: 8, marginRight: 12 },
    sectionTitle: { fontSize: 18, fontWeight: '700', color: Colors.dark },
    sectionText: { fontSize: 14, color: Colors.textGray, lineHeight: 22 },
    footer: { padding: 40, alignItems: 'center' },
    footerText: { fontSize: 12, color: Colors.textGray, fontWeight: '600' },
    footerSubText: { fontSize: 10, color: '#A0AEC0', marginTop: 4 }
});
