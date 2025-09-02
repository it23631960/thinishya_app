import { Cicero } from '@/constants/Colors';
import { useAuth } from '@/contexts/AuthContext';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { router } from 'expo-router';
import React, { useEffect, useState } from 'react';
import { ActivityIndicator, SafeAreaView, ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';

// Sample breakout room data
const BREAKOUT_ROOMS = [
  { id: 'room1', name: 'Interview Practice', participants: 3, topic: 'Job interview skills', category: 'Professional' },
  { id: 'room2', name: 'Presentation Skills', participants: 2, topic: 'Public speaking techniques', category: 'Academic' },
  { id: 'room3', name: 'Impromptu Speaking', participants: 1, topic: 'Thinking on your feet', category: 'Social' },
  { id: 'room4', name: 'Debate Practice', participants: 4, topic: 'Structured argumentation', category: 'Academic' },
  { id: 'room5', name: 'Sales Pitch', participants: 2, topic: 'Convincing potential clients', category: 'Professional' },
  { id: 'room6', name: 'Team Meeting', participants: 5, topic: 'Leading effective meetings', category: 'Professional' },
];

export default function Room() {
  const { token, user } = useAuth();
  const [activeBreakoutRoom, setActiveBreakoutRoom] = useState<any>(null);
  const [videoEnabled, setVideoEnabled] = useState(true);
  const [audioEnabled, setAudioEnabled] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [connecting, setConnecting] = useState(false);
  const [filteredRooms, setFilteredRooms] = useState(BREAKOUT_ROOMS);
  
  // Filter rooms based on search query
  useEffect(() => {
    if (!searchQuery.trim()) {
      setFilteredRooms(BREAKOUT_ROOMS);
      return;
    }
    
    const query = searchQuery.toLowerCase();
    const filtered = BREAKOUT_ROOMS.filter(room => 
      room.name.toLowerCase().includes(query) || 
      room.topic.toLowerCase().includes(query) ||
      room.category.toLowerCase().includes(query)
    );
    
    setFilteredRooms(filtered);
  }, [searchQuery]);

  const joinBreakoutRoom = (room: any) => {
    setActiveBreakoutRoom(room);
    setConnecting(true);
    
    // Simulate connection delay
    setTimeout(() => {
      setConnecting(false);
    }, 1500);
  };

  const leaveBreakoutRoom = () => {
    setActiveBreakoutRoom(null);
  };

  const toggleVideo = () => {
    setVideoEnabled(!videoEnabled);
  };

  const toggleAudio = () => {
    setAudioEnabled(!audioEnabled);
  };

  // Render video chat room interface
  const renderVideoChat = () => {
    if (connecting) {
      return (
        <View style={styles.loadingContainer}>
          <ActivityIndicator size="large" color={Cicero.primary} />
          <Text style={styles.loadingText}>Connecting to {activeBreakoutRoom.name}...</Text>
        </View>
      );
    }
    
    return (
      <View style={styles.videoChatContainer}>
        <View style={styles.videoHeader}>
          <TouchableOpacity onPress={leaveBreakoutRoom} style={styles.leaveButton}>
            <MaterialCommunityIcons name="arrow-left" size={24} color="#fff" />
            <Text style={styles.leaveButtonText}>Back to Rooms</Text>
          </TouchableOpacity>
          <Text style={styles.videoRoomName}>{activeBreakoutRoom.name}</Text>
        </View>
        
        <View style={styles.videoGridContainer}>
          {/* Main participant (you) */}
          <View style={[styles.videoParticipant, styles.mainParticipant]}>
            <View style={styles.videoPlaceholder}>
              {videoEnabled ? (
                <LinearGradient
                  colors={[Cicero.primary, '#7E78FF']}
                  style={styles.videoAvatar}
                  start={{ x: 0, y: 0 }}
                  end={{ x: 1, y: 1 }}
                >
                  <Text style={styles.videoAvatarText}>
                    {(user?.name?.charAt(0) || 'Y').toUpperCase()}
                  </Text>
                </LinearGradient>
              ) : (
                <View style={styles.videoDisabled}>
                  <MaterialCommunityIcons name="video-off" size={32} color="#fff" />
                  <Text style={styles.videoDisabledText}>Camera Off</Text>
                </View>
              )}
            </View>
            <View style={styles.videoNameTag}>
              <Text style={styles.videoNameText}>You (Speaking)</Text>
            </View>
          </View>

          {/* Other participants */}
          <ScrollView horizontal style={styles.otherParticipants}>
            {Array(activeBreakoutRoom.participants).fill(0).map((_, index) => (
              <View key={index} style={styles.videoParticipant}>
                <View style={styles.videoPlaceholder}>
                  <LinearGradient
                    colors={[getUserColor(`Participant ${index + 1}`), shadeColor(getUserColor(`Participant ${index + 1}`), 20)]}
                    style={styles.videoAvatar}
                    start={{ x: 0, y: 0 }}
                    end={{ x: 1, y: 1 }}
                  >
                    <Text style={styles.videoAvatarText}>P{index + 1}</Text>
                  </LinearGradient>
                </View>
                <View style={styles.videoNameTag}>
                  <Text style={styles.videoNameText}>Participant {index + 1}</Text>
                </View>
              </View>
            ))}
          </ScrollView>
        </View>
        
        <View style={styles.videoControls}>
          <TouchableOpacity 
            style={[styles.videoControlButton, !audioEnabled && styles.controlDisabled]} 
            onPress={toggleAudio}
          >
            <MaterialCommunityIcons 
              name={audioEnabled ? "microphone" : "microphone-off"} 
              size={24} 
              color="#fff" 
            />
          </TouchableOpacity>
          
          <TouchableOpacity 
            style={[styles.videoControlButton, !videoEnabled && styles.controlDisabled]} 
            onPress={toggleVideo}
          >
            <MaterialCommunityIcons 
              name={videoEnabled ? "video" : "video-off"} 
              size={24} 
              color="#fff" 
            />
          </TouchableOpacity>
          
          <TouchableOpacity style={styles.endCallButton} onPress={leaveBreakoutRoom}>
            <MaterialCommunityIcons name="phone-hangup" size={24} color="#fff" />
          </TouchableOpacity>
        </View>

        <View style={styles.speechTopicContainer}>
          <View style={styles.topicHeader}>
            <MaterialCommunityIcons name="lightbulb-on" size={18} color="#FFD700" />
            <Text style={styles.topicTitle}>Practice Topic</Text>
          </View>
          <Text style={styles.topicText}>{activeBreakoutRoom.topic}</Text>
          <Text style={styles.topicInstructions}>
            Take turns practicing for 1-2 minutes while others provide feedback
          </Text>
        </View>
      </View>
    );
  };

  // Get a consistent color for each user or category
  const getUserColor = (name: string) => {
    const colors = ['#4A90E2', '#FF8C42', '#8A65FF', '#50C878', '#FF6B6B'];
    let hash = 0;
    for (let i = 0; i < name.length; i++) {
      hash = name.charCodeAt(i) + ((hash << 5) - hash);
    }
    return colors[Math.abs(hash) % colors.length];
  };

  // If in a breakout room, show video chat interface
  if (activeBreakoutRoom) {
    return (
      <SafeAreaView style={styles.container}>
        {renderVideoChat()}
      </SafeAreaView>
    );
  }

  // Otherwise show the room selection screen
  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.headerContainer}>
        <LinearGradient
          colors={['rgba(89, 86, 233, 0.15)', 'rgba(89, 86, 233, 0.05)']}
          style={styles.headerGradient}
        >
          <TouchableOpacity 
            style={styles.backButton} 
            onPress={() => router.back()}
          >
            <MaterialCommunityIcons name="arrow-left" size={24} color={Cicero.textPrimary} />
          </TouchableOpacity>
          
          <View style={styles.headerContent}>
            <View style={styles.headerTitleContainer}>
              <MaterialCommunityIcons name="account-group" size={24} color={Cicero.primary} />
              <Text style={styles.header}>Practice Rooms</Text>
            </View>
            <Text style={styles.headerSubtitle}>Join a room to practice speaking with peers</Text>
          </View>
        </LinearGradient>
      </View>
      
      {/* Search bar */}
      <View style={styles.searchContainer}>
        <View style={styles.searchBar}>
          <MaterialCommunityIcons name="magnify" size={22} color={Cicero.textSecondary} />
          <TextInput
            placeholder="Search rooms by name or topic..."
            value={searchQuery}
            onChangeText={setSearchQuery}
            style={styles.searchInput}
            clearButtonMode="while-editing"
          />
          {searchQuery.length > 0 && (
            <TouchableOpacity onPress={() => setSearchQuery('')}>
              <MaterialCommunityIcons name="close-circle" size={18} color={Cicero.textSecondary} />
            </TouchableOpacity>
          )}
        </View>
      </View>
      
      {/* Room categories */}
      <View style={styles.categoriesContainer}>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.categoriesScroll}>
          <TouchableOpacity 
            style={[styles.categoryChip, !searchQuery && styles.categorySelected]} 
            onPress={() => setSearchQuery('')}
          >
            <Text style={[styles.categoryText, !searchQuery && styles.categorySelectedText]}>All</Text>
          </TouchableOpacity>
          
          <TouchableOpacity 
            style={[styles.categoryChip, searchQuery === 'professional' && styles.categorySelected]} 
            onPress={() => setSearchQuery('professional')}
          >
            <Text style={[styles.categoryText, searchQuery === 'professional' && styles.categorySelectedText]}>Professional</Text>
          </TouchableOpacity>
          
          <TouchableOpacity 
            style={[styles.categoryChip, searchQuery === 'academic' && styles.categorySelected]} 
            onPress={() => setSearchQuery('academic')}
          >
            <Text style={[styles.categoryText, searchQuery === 'academic' && styles.categorySelectedText]}>Academic</Text>
          </TouchableOpacity>
          
          <TouchableOpacity 
            style={[styles.categoryChip, searchQuery === 'social' && styles.categorySelected]} 
            onPress={() => setSearchQuery('social')}
          >
            <Text style={[styles.categoryText, searchQuery === 'social' && styles.categorySelectedText]}>Social</Text>
          </TouchableOpacity>
        </ScrollView>
      </View>
      
      {/* Room cards */}
      <ScrollView style={styles.roomsContainer} showsVerticalScrollIndicator={false}>
        {filteredRooms.length > 0 ? (
          <View style={styles.roomsGrid}>
            {filteredRooms.map((room) => (
              <TouchableOpacity 
                key={room.id} 
                style={styles.roomCard}
                onPress={() => joinBreakoutRoom(room)}
              >
                <View style={styles.roomCardHeader}>
                  <View style={[styles.categoryBadge, { backgroundColor: `${getUserColor(room.category)}20` }]}>
                    <Text style={[styles.categoryBadgeText, { color: getUserColor(room.category) }]}>
                      {room.category}
                    </Text>
                  </View>
                  <View style={styles.participantsBadge}>
                    <MaterialCommunityIcons name="account-multiple" size={12} color={Cicero.textSecondary} />
                    <Text style={styles.participantsBadgeText}>{room.participants}</Text>
                  </View>
                </View>
                
                <View style={styles.roomIconContainer}>
                  <MaterialCommunityIcons name="video" size={24} color={Cicero.primary} />
                </View>
                
                <Text style={styles.roomName}>{room.name}</Text>
                <Text style={styles.roomTopic}>{room.topic}</Text>
                
                <View style={styles.joinButtonContainer}>
                  <LinearGradient
                    colors={[Cicero.primary, '#7E78FF']}
                    style={styles.joinButton}
                    start={{ x: 0, y: 0 }}
                    end={{ x: 1, y: 1 }}
                  >
                    <Text style={styles.joinButtonText}>Join Room</Text>
                  </LinearGradient>
                </View>
              </TouchableOpacity>
            ))}
          </View>
        ) : (
          <View style={styles.emptySearchContainer}>
            <MaterialCommunityIcons name="magnify" size={60} color="#DDD" />
            <Text style={styles.emptySearchTitle}>No rooms found</Text>
            <Text style={styles.emptySearchSubtitle}>
              Try a different search term or category
            </Text>
          </View>
        )}
        
        {/* Create room button */}
        <TouchableOpacity style={styles.createRoomButton}>
          <MaterialCommunityIcons name="plus" size={20} color={Cicero.primary} />
          <Text style={styles.createRoomText}>Create a new practice room</Text>
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
}

// Helper function to darken or lighten a color
function shadeColor(color: string, percent: number) {
  let R = parseInt(color.substring(1, 3), 16);
  let G = parseInt(color.substring(3, 5), 16);
  let B = parseInt(color.substring(5, 7), 16);

  R = Math.floor(R * (100 + percent) / 100);
  G = Math.floor(G * (100 + percent) / 100);
  B = Math.floor(B * (100 + percent) / 100);

  R = R < 255 ? R : 255;
  G = G < 255 ? G : 255;
  B = B < 255 ? B : 255;

  R = R.toString(16).length === 1 ? '0' + R.toString(16) : R.toString(16);
  G = G.toString(16).length === 1 ? '0' + G.toString(16) : G.toString(16);
  B = B.toString(16).length === 1 ? '0' + B.toString(16) : B.toString(16);

  return `#${R}${G}${B}`;
}

const styles = StyleSheet.create({
  container: { 
    flex: 1, 
    backgroundColor: Cicero.background,
  },
  headerContainer: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
    zIndex: 10,
  },
  headerGradient: {
    paddingTop: 16,
    paddingHorizontal: 20,
    paddingBottom: 16,
    borderBottomLeftRadius: 16,
    borderBottomRightRadius: 16,
  },
  backButton: {
    marginBottom: 8,
  },
  headerContent: {
    paddingHorizontal: 4,
  },
  headerTitleContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  header: { 
    fontSize: 22, 
    fontWeight: '700', 
    color: Cicero.textPrimary,
  },
  headerSubtitle: {
    marginTop: 4,
    fontSize: 14,
    color: Cicero.textSecondary,
    marginLeft: 32,
  },
  
  // Search bar styles
  searchContainer: {
    paddingHorizontal: 16,
    paddingTop: 16,
    paddingBottom: 8,
  },
  searchBar: {
    backgroundColor: 'white',
    borderRadius: 12,
    paddingHorizontal: 12,
    paddingVertical: 10,
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#E9ECEF',
  },
  searchInput: {
    flex: 1,
    marginLeft: 8,
    fontSize: 16,
    color: Cicero.textPrimary,
  },
  
  // Categories styles
  categoriesContainer: {
    paddingHorizontal: 16,
    paddingBottom: 12,
  },
  categoriesScroll: {
    flexDirection: 'row',
  },
  categoryChip: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    backgroundColor: 'white',
    marginRight: 8,
    borderWidth: 1,
    borderColor: '#E9ECEF',
  },
  categorySelected: {
    backgroundColor: Cicero.primary,
    borderColor: Cicero.primary,
  },
  categoryText: {
    fontSize: 14,
    color: Cicero.textSecondary,
    fontWeight: '500',
  },
  categorySelectedText: {
    color: 'white',
  },
  
  // Room card styles
  roomsContainer: {
    flex: 1,
    paddingHorizontal: 16,
  },
  roomsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  roomCard: {
    width: '48%',
    backgroundColor: 'white',
    borderRadius: 16,
    padding: 16,
    marginBottom: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  roomCardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  categoryBadge: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
  },
  categoryBadgeText: {
    fontSize: 10,
    fontWeight: '600',
  },
  participantsBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F5F5F5',
    paddingHorizontal: 6,
    paddingVertical: 3,
    borderRadius: 10,
  },
  participantsBadgeText: {
    fontSize: 10,
    color: Cicero.textSecondary,
    marginLeft: 2,
  },
  roomIconContainer: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: 'rgba(89, 86, 233, 0.1)',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 12,
  },
  roomName: {
    fontSize: 16,
    fontWeight: '600',
    color: Cicero.textPrimary,
    marginBottom: 4,
  },
  roomTopic: {
    fontSize: 12,
    color: Cicero.textSecondary,
    marginBottom: 16,
    height: 32, // Limit to 2 lines
  },
  joinButtonContainer: {
    overflow: 'hidden',
    borderRadius: 10,
  },
  joinButton: {
    paddingVertical: 8,
    alignItems: 'center',
    justifyContent: 'center',
  },
  joinButtonText: {
    color: 'white',
    fontWeight: '600',
    fontSize: 14,
  },
  
  // Empty search state
  emptySearchContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    padding: 40,
    marginTop: 40,
  },
  emptySearchTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: Cicero.textPrimary,
    marginTop: 16,
    marginBottom: 8,
  },
  emptySearchSubtitle: {
    fontSize: 14,
    color: Cicero.textSecondary,
    textAlign: 'center',
  },
  
  // Create room button
  createRoomButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 14,
    borderWidth: 1,
    borderColor: Cicero.primary,
    borderRadius: 12,
    marginTop: 10,
    marginBottom: 30,
  },
  createRoomText: {
    marginLeft: 8,
    fontSize: 16,
    color: Cicero.primary,
    fontWeight: '600',
  },
  
  // Loading state
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  loadingText: {
    marginTop: 12,
    fontSize: 16,
    color: Cicero.textSecondary,
  },
  
  // Video chat styles
  videoChatContainer: {
    flex: 1,
    backgroundColor: '#111',
  },
  videoHeader: {
    padding: 16,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(0,0,0,0.5)',
  },
  leaveButton: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  leaveButtonText: {
    color: '#fff',
    marginLeft: 8,
    fontSize: 16,
  },
  videoRoomName: {
    color: '#fff',
    fontSize: 18,
    fontWeight: '600',
    marginLeft: 'auto',
  },
  videoGridContainer: {
    flex: 1,
    padding: 16,
  },
  mainParticipant: {
    height: 240,
    marginBottom: 16,
  },
  videoParticipant: {
    position: 'relative',
    borderRadius: 14,
    overflow: 'hidden',
    backgroundColor: '#2A2A2A',
    marginRight: 12,
    width: 180,
    height: 120,
  },
  videoPlaceholder: {
    width: '100%',
    height: '100%',
    alignItems: 'center',
    justifyContent: 'center',
  },
  videoAvatar: {
    width: 70,
    height: 70,
    borderRadius: 35,
    alignItems: 'center',
    justifyContent: 'center',
  },
  videoAvatarText: {
    color: 'white',
    fontSize: 28,
    fontWeight: '700',
  },
  videoDisabled: {
    alignItems: 'center',
  },
  videoDisabledText: {
    color: '#fff',
    marginTop: 8,
    fontSize: 12,
  },
  videoNameTag: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: 'rgba(0,0,0,0.6)',
    padding: 8,
  },
  videoNameText: {
    color: '#fff',
    fontSize: 12,
  },
  otherParticipants: {
    height: 120,
  },
  videoControls: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
    backgroundColor: 'rgba(0,0,0,0.8)',
    gap: 24,
  },
  videoControlButton: {
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: Cicero.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  controlDisabled: {
    backgroundColor: '#555',
  },
  endCallButton: {
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: '#E53935',
    alignItems: 'center',
    justifyContent: 'center',
  },
  speechTopicContainer: {
    backgroundColor: 'rgba(0,0,0,0.7)',
    padding: 16,
  },
  topicHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  topicTitle: {
    color: '#FFD700',
    fontSize: 16,
    fontWeight: '600',
    marginLeft: 8,
  },
  topicText: {
    color: '#fff',
    fontSize: 16,
    marginBottom: 8,
  },
  topicInstructions: {
    color: 'rgba(255,255,255,0.7)',
    fontSize: 14,
    fontStyle: 'italic',
  },
});
