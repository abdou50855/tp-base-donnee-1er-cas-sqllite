import React, { useEffect, useState } from 'react';
import { 
  View, 
  Text, 
  TextInput, 
  TouchableOpacity, 
  FlatList, 
  StyleSheet,
  SafeAreaView,
  Alert
} from 'react-native';
import { initDB, getNotes, addNote, deleteNote } from './database';

export default function App() {
  const [notes, setNotes] = useState([]);
  const [text, setText] = useState('');

  useEffect(() => {
    (async () => {
      await initDB();
      const data = await getNotes();
      setNotes(data);
    })();
  }, []);

  const handleAdd = async () => {
    if (text.length > 0) {
      await addNote(text);
      const data = await getNotes();
      setNotes(data);
      setText('');
    } else {
      Alert.alert('Attention', 'Écrivez une note avant d\'ajouter !');
    }
  };

  const handleDelete = async (id) => {
    Alert.alert(
      'Supprimer la note',
      'Voulez-vous vraiment supprimer cette note ?',
      [
        { text: 'Annuler', style: 'cancel' },
        { 
          text: 'Supprimer', 
          style: 'destructive',
          onPress: async () => {
            await deleteNote(id);
            const data = await getNotes();
            setNotes(data);
          }
        }
      ]
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      {/* En-tête personnalisé */}
      <View style={styles.header}>
        <Text style={styles.title}>📓 Mon Carnet de Notes</Text>
        <Text style={styles.subtitle}>Gardez vos idées en sécurité</Text>
      </View>

      {/* Zone d'ajout personnalisée */}
      <View style={styles.inputContainer}>
        <TextInput
          placeholder="Écrivez votre note ici..."
          value={text}
          onChangeText={setText}
          style={styles.input}
          placeholderTextColor="#888"
          multiline
        />
        <TouchableOpacity 
          style={[
            styles.addButton,
            text.length === 0 && styles.addButtonDisabled
          ]}
          onPress={handleAdd}
          disabled={text.length === 0}
        >
          <Text style={styles.addButtonText}>AJOUTER</Text>
        </TouchableOpacity>
      </View>

      {/* Statistiques */}
      <View style={styles.stats}>
        <Text style={styles.statsText}>
          {notes.length} note{notes.length > 1 ? 's' : ''}
        </Text>
      </View>

      {/* Liste des notes personnalisée */}
      <FlatList
        data={notes}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => (
          <TouchableOpacity 
            style={styles.noteItem}
            onPress={() => handleDelete(item.id)}
            activeOpacity={0.7}
          >
            <Text style={styles.noteText}>• {item.text}</Text>
            <Text style={styles.deleteHint}>👆 Appuyer pour supprimer</Text>
          </TouchableOpacity>
        )}
        contentContainerStyle={styles.listContainer}
        ListEmptyComponent={
          <View style={styles.emptyContainer}>
            <Text style={styles.emptyIcon}>📝</Text>
            <Text style={styles.emptyText}>Aucune note pour le moment</Text>
            <Text style={styles.emptySubtext}>
              Commencez par ajouter votre première note !
            </Text>
          </View>
        }
      />

      {/* Pied de page personnalisé */}
      <View style={styles.footer}>
        <Text style={styles.footerText}>
          Application Notes • Données locales • {new Date().getFullYear()}
        </Text>
      </View>
    </SafeAreaView>
  );
}

// Styles personnalisés pour une identité visuelle unique
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8F9FA',
  },
  header: {
    backgroundColor: '#4A6FA5',
    padding: 25,
    borderBottomLeftRadius: 25,
    borderBottomRightRadius: 25,
    alignItems: 'center',
    marginBottom: 20,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#FFFFFF',
    marginBottom: 5,
  },
  subtitle: {
    fontSize: 14,
    color: '#E8F4FF',
    opacity: 0.9,
  },
  inputContainer: {
    flexDirection: 'row',
    marginHorizontal: 20,
    marginBottom: 15,
    alignItems: 'flex-start',
  },
  input: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    padding: 15,
    borderRadius: 12,
    borderWidth: 2,
    borderColor: '#4A6FA5',
    fontSize: 16,
    color: '#333',
    minHeight: 60,
    maxHeight: 120,
    textAlignVertical: 'top',
    elevation: 3,
    shadowColor: '#4A6FA5',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  addButton: {
    backgroundColor: '#4A6FA5',
    paddingHorizontal: 20,
    paddingVertical: 18,
    borderRadius: 12,
    marginLeft: 10,
    justifyContent: 'center',
    elevation: 3,
    shadowColor: '#4A6FA5',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
  },
  addButtonDisabled: {
    backgroundColor: '#CCD5E0',
  },
  addButtonText: {
    color: '#FFFFFF',
    fontWeight: 'bold',
    fontSize: 14,
  },
  stats: {
    backgroundColor: '#FFFFFF',
    marginHorizontal: 20,
    padding: 10,
    borderRadius: 10,
    marginBottom: 15,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#E9ECEF',
  },
  statsText: {
    fontSize: 16,
    color: '#4A6FA5',
    fontWeight: '600',
  },
  listContainer: {
    paddingHorizontal: 20,
    paddingBottom: 80,
  },
  noteItem: {
    backgroundColor: '#FFFFFF',
    padding: 20,
    borderRadius: 12,
    marginBottom: 12,
    borderLeftWidth: 5,
    borderLeftColor: '#4A6FA5',
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 3,
  },
  noteText: {
    fontSize: 16,
    color: '#333',
    lineHeight: 22,
    marginBottom: 10,
  },
  deleteHint: {
    fontSize: 12,
    color: '#FF6B6B',
    fontStyle: 'italic',
    textAlign: 'right',
  },
  emptyContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 50,
    paddingHorizontal: 30,
    backgroundColor: '#FFFFFF',
    borderRadius: 15,
    marginTop: 20,
    borderWidth: 2,
    borderColor: '#E9ECEF',
    borderStyle: 'dashed',
  },
  emptyIcon: {
    fontSize: 50,
    marginBottom: 15,
  },
  emptyText: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#6C757D',
    marginBottom: 8,
  },
  emptySubtext: {
    fontSize: 14,
    color: '#ADB5BD',
    textAlign: 'center',
  },
  footer: {
    backgroundColor: '#4A6FA5',
    padding: 15,
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
  },
  footerText: {
    color: '#FFFFFF',
    fontSize: 12,
    textAlign: 'center',
    opacity: 0.8,
  },
});