import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView, Linking } from 'react-native';
import { Mail, Phone, MapPin, Globe, Linkedin, Twitter, Facebook } from 'lucide-react-native';
import { Colors } from '../theme';

const ContactItem = ({ icon: Icon, label, value }) => (
    <TouchableOpacity style={styles.contactCard} onPress={() => { }}>
        <View style={styles.iconContainer}><Icon color={Colors.primary} size={20} /></View>
        <View>
            <Text style={styles.contactLabel}>{label}</Text>
            <Text style={styles.contactValue}>{value}</Text>
        </View>
    </TouchableOpacity>
);

export default function ContactScreen() {
    return (
        <ScrollView style={{ backgroundColor: Colors.lightBg }}>
            <View style={styles.header}>
                <Text style={styles.title}>Get In Touch</Text>
                <Text style={styles.subtitle}>Have questions? Our team is here to help you 24/7.</Text>
            </View>

            <View style={styles.content}>
                <ContactItem icon={Mail} label="Email Us" value="info@healthtrack.edu" />
                <ContactItem icon={Phone} label="Call Us" value="+1 (555) 123-4567" />
                <ContactItem icon={MapPin} label="Visit Us" value="123 University Ave, Campus, ST 12345" />
                <ContactItem icon={Globe} label="Website" value="www.healthtrack.edu" />

                <Text style={styles.socialTitle}>Follow Us</Text>
                <View style={styles.socialRow}>
                    <TouchableOpacity style={styles.socialBtn}><Facebook color="white" size={20} /></TouchableOpacity>
                    <TouchableOpacity style={styles.socialBtn}><Twitter color="white" size={20} /></TouchableOpacity>
                    <TouchableOpacity style={styles.socialBtn}><Linkedin color="white" size={20} /></TouchableOpacity>
                </View>

                <TouchableOpacity style={styles.formBtn}>
                    <Text style={styles.formBtnText}>Send Message</Text>
                </TouchableOpacity>
            </View>
        </ScrollView>
    );
}

const styles = StyleSheet.create({
    header: { padding: 40, alignItems: 'center', backgroundColor: Colors.dark, borderBottomLeftRadius: 30, borderBottomRightRadius: 30 },
    title: { fontSize: 28, fontWeight: 'bold', color: 'white', marginBottom: 10 },
    subtitle: { fontSize: 14, color: '#94A3B8', textAlign: 'center' },
    content: { padding: 20 },
    contactCard: { flexDirection: 'row', alignItems: 'center', backgroundColor: 'white', padding: 15, borderRadius: 16, marginBottom: 15, elevation: 3, shadowColor: '#000', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.05, shadowRadius: 8 },
    iconContainer: { backgroundColor: Colors.primaryLight, padding: 12, borderRadius: 12, marginRight: 15 },
    contactLabel: { fontSize: 12, color: Colors.textGray, fontWeight: '600', marginBottom: 2 },
    contactValue: { fontSize: 15, fontWeight: '700', color: Colors.dark },
    socialTitle: { textAlign: 'center', marginTop: 20, fontSize: 16, fontWeight: 'bold', color: Colors.dark, marginBottom: 15 },
    socialRow: { flexDirection: 'row', justifyContent: 'center', marginBottom: 30 },
    socialBtn: { backgroundColor: Colors.primary, padding: 12, borderRadius: 12, marginHorizontal: 10, elevation: 3 },
    formBtn: { backgroundColor: Colors.dark, padding: 18, borderRadius: 12, alignItems: 'center' },
    formBtnText: { color: 'white', fontWeight: 'bold', fontSize: 16 }
});
