import Card from '@/components/ui/Card';
import { Cicero } from '@/constants/Colors';
import { useAuth } from '@/contexts/AuthContext';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { Image } from 'expo-image';
import { LinearGradient } from 'expo-linear-gradient';
import { router } from 'expo-router';
import React, { useState } from 'react';
import { SafeAreaView, ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';

// Sample social feed data
const SOCIAL_FEED = [
  {
    id: '1',
    user: {
      name: 'Sarah Johnson',
      avatar: 'SJ',
      level: 5,
    },
    type: 'challenge',
    content: 'Just completed the "Executive Pitch" challenge!',
    achievement: 'Earned 25 XP',
    timeAgo: '10 min ago',
    likes: 12,
    comments: 3,
    images: [
      require('../assets/images/react-logo.png'),
    ],
  },
  {
    id: '2',
    user: {
      name: 'Michael Chen',
      avatar: 'MC',
      level: 7,
    },
    type: 'badge',
    content: 'Earned the "10-Day Streak" badge by practicing consistently',
    timeAgo: '2 hours ago',
    likes: 24,
    comments: 5,
    images: [
      require('../assets/images/partial-react-logo.png'),
  require('../assets/images/react-logo.png'),
    ],
  },
  {
    id: '3',
    user: {
      name: 'Alex Rivera',
      avatar: 'AR',
      level: 3,
    },
    type: 'tip',
    content: 'Tip: Try recording yourself and listening back to identify filler words. It\'s helped me reduce "um" and "uh" by 70%!',
    timeAgo: '4 hours ago',
    likes: 32,
    comments: 8,
  },
  {
    id: '4',
    user: {
      name: 'Jamie Taylor',
      avatar: 'JT',
      level: 9,
    },
    type: 'level',
    content: 'Just reached Level 9! Excited to unlock advanced impromptu speaking challenges.',
    timeAgo: '1 day ago',
    likes: 45,
    comments: 12,
    images: [
      require('../assets/images/splash-icon.png'),
      require('../assets/images/icon.png'),
      require('../assets/images/adaptive-icon.png'),
    ],
  },
  {
    id: '5',
    user: {
      name: 'Priya Patel',
      avatar: 'PP',
      level: 6,
    },
    type: 'video',
    content: 'Practiced my TEDx talk in the "Presentation Skills" room. Got great feedback on my intro!',
    timeAgo: '1 day ago',
    likes: 18,
    comments: 7,
  },
];

export default function Social() {
  const { user } = useAuth();
  const [activeTab, setActiveTab] = useState<'feed' | 'leaderboard'>('feed');
  const [postText, setPostText] = useState('');

  // Get icon for post type
  const getPostTypeIcon = (type: string) => {
    switch (type) {
      case 'challenge': return 'trophy-award';
      case 'badge': return 'medal';
      case 'tip': return 'lightbulb-on';
      case 'level': return 'arrow-up-circle';
      case 'video': return 'video';
      default: return 'post';
    }
  };

  // Get color for post type
  const getPostTypeColor = (type: string) => {
    switch (type) {
      case 'challenge': return '#4A90E2';
      case 'badge': return '#FFD700';
      case 'tip': return '#50C878';
      case 'level': return '#8A65FF';
      case 'video': return '#FF6B6B';
      default: return Cicero.primary;
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <View style={styles.headerLeft}>
          <TouchableOpacity style={styles.backButton} onPress={() => router.back()}>
            <MaterialCommunityIcons name="arrow-left" size={24} color={Cicero.textPrimary} />
          </TouchableOpacity>
          <Text style={styles.title}>Speaking Community</Text>
        </View>
        <TouchableOpacity style={styles.notificationButton}>
          <MaterialCommunityIcons name="bell-outline" size={24} color={Cicero.textPrimary} />
          <View style={styles.notificationBadge} />
        </TouchableOpacity>
      </View>

      <View style={styles.tabContainer}>
        <TouchableOpacity 
          style={[styles.tabButton, activeTab === 'feed' && styles.activeTabButton]} 
          onPress={() => setActiveTab('feed')}
        >
          <Text 
            style={[styles.tabText, activeTab === 'feed' && styles.activeTabText]}
          >
            Feed
          </Text>
        </TouchableOpacity>
        <TouchableOpacity 
          style={[styles.tabButton, activeTab === 'leaderboard' && styles.activeTabButton]} 
          onPress={() => setActiveTab('leaderboard')}
        >
          <Text 
            style={[styles.tabText, activeTab === 'leaderboard' && styles.activeTabText]}
          >
            Leaderboard
          </Text>
        </TouchableOpacity>
      </View>

      {activeTab === 'feed' ? (
        <ScrollView style={styles.feedContainer} showsVerticalScrollIndicator={false}>
          <Card style={styles.postInputCard}>
            <View style={styles.postInputHeader}>
              <View style={styles.userAvatar}>
                <Text style={styles.userAvatarText}>
                  {user?.name?.[0] || 'U'}
                </Text>
              </View>
              <TextInput
                style={styles.postInput}
                placeholder="Share a speaking tip or achievement..."
                multiline
                value={postText}
                onChangeText={setPostText}
              />
            </View>
            <View style={styles.postInputActions}>
              <TouchableOpacity style={styles.postInputAction}>
                <MaterialCommunityIcons name="image-outline" size={22} color={Cicero.textSecondary} />
                <Text style={styles.postInputActionText}>Photo</Text>
              </TouchableOpacity>
              <TouchableOpacity style={styles.postInputAction}>
                <MaterialCommunityIcons name="video-outline" size={22} color={Cicero.textSecondary} />
                <Text style={styles.postInputActionText}>Video</Text>
              </TouchableOpacity>
              <TouchableOpacity 
                style={[styles.postButton, !postText && styles.postButtonDisabled]}
                disabled={!postText}
              >
                <Text style={styles.postButtonText}>Post</Text>
              </TouchableOpacity>
            </View>
          </Card>

          {SOCIAL_FEED.map(post => (
            <Card key={post.id} style={styles.postCard}>
              <View style={styles.postHeader}>
                <View style={styles.postUser}>
                  <LinearGradient
                    colors={[Cicero.primary, '#7E78FF']}
                    style={styles.postAvatar}
                    start={{ x: 0, y: 0 }}
                    end={{ x: 1, y: 1 }}
                  >
                    <Text style={styles.postAvatarText}>{post.user.avatar}</Text>
                  </LinearGradient>
                  <View>
                    <Text style={styles.postUserName}>{post.user.name}</Text>
                    <Text style={styles.postUserLevel}>Level {post.user.level}</Text>
                  </View>
                </View>
                <Text style={styles.postTime}>{post.timeAgo}</Text>
              </View>

              <View style={styles.postContent}>
                <View style={[styles.postTypeTag, { backgroundColor: `${getPostTypeColor(post.type)}20` }]}>
                  <MaterialCommunityIcons 
                    name={getPostTypeIcon(post.type)} 
                    size={16} 
                    color={getPostTypeColor(post.type)} 
                  />
                  <Text style={[styles.postTypeText, { color: getPostTypeColor(post.type) }]}>
                    {post.type.charAt(0).toUpperCase() + post.type.slice(1)}
                  </Text>
                </View>
                <Text style={styles.postText}>{post.content}</Text>
                {Array.isArray(post.images) && post.images.length > 0 && (
                  <View style={styles.imagesContainer}>
                    {post.images.length === 1 && (
                      <Image
                        source={post.images[0]}
                        style={styles.postImage}
                        contentFit="cover"
                        transition={150}
                      />
                    )}
                    {post.images.length === 2 && (
                      <View style={styles.imageRow}>
                        {post.images.map((img: any, idx: number) => (
                          <Image
                            key={idx}
                            source={img}
                            style={styles.postImageHalf}
                            contentFit="cover"
                            transition={150}
                          />
                        ))}
                      </View>
                    )}
                    {post.images.length >= 3 && (
                      <View style={styles.imageGrid}>
                        {post.images.slice(0, 4).map((img: any, idx: number) => (
                          <Image
                            key={idx}
                            source={img}
                            style={styles.postImageGrid}
                            contentFit="cover"
                            transition={150}
                          />
                        ))}
                      </View>
                    )}
                  </View>
                )}
                {post.achievement && (
                  <Text style={styles.postAchievement}>{post.achievement}</Text>
                )}
              </View>

              <View style={styles.postActions}>
                <TouchableOpacity style={styles.postAction}>
                  <MaterialCommunityIcons name="heart-outline" size={22} color={Cicero.textSecondary} />
                  <Text style={styles.postActionText}>{post.likes}</Text>
                </TouchableOpacity>
                <TouchableOpacity style={styles.postAction}>
                  <MaterialCommunityIcons name="comment-outline" size={22} color={Cicero.textSecondary} />
                  <Text style={styles.postActionText}>{post.comments}</Text>
                </TouchableOpacity>
                <TouchableOpacity style={styles.postAction}>
                  <MaterialCommunityIcons name="share-outline" size={22} color={Cicero.textSecondary} />
                </TouchableOpacity>
              </View>
            </Card>
          ))}
        </ScrollView>
      ) : (
        <ScrollView style={styles.leaderboardContainer} showsVerticalScrollIndicator={false}>
          <Card style={styles.leaderboardCard}>
            <LinearGradient
              colors={['rgba(89, 86, 233, 0.1)', 'rgba(89, 86, 233, 0.03)']}
              style={styles.leaderboardGradient}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 1 }}
            >
              <View style={styles.leaderboardHeader}>
                <MaterialCommunityIcons name="trophy" size={24} color="#FFD700" />
                <Text style={styles.leaderboardTitle}>Weekly Leaders</Text>
              </View>
              
              <View style={styles.topUsers}>
                <View style={styles.secondPlace}>
                  <View style={[styles.topUserAvatar, styles.silverCircle]}>
                    <Text style={styles.topUserAvatarText}>MC</Text>
                  </View>
                  <Text style={styles.topUserName}>Michael C.</Text>
                  <Text style={styles.topUserXP}>245 XP</Text>
                </View>
                
                <View style={styles.firstPlace}>
                  <View style={styles.crownIcon}>
                    <MaterialCommunityIcons name="crown" size={20} color="#FFD700" />
                  </View>
                  <View style={[styles.topUserAvatar, styles.goldCircle]}>
                    <Text style={styles.topUserAvatarText}>JT</Text>
                  </View>
                  <Text style={styles.topUserName}>Jamie T.</Text>
                  <Text style={styles.topUserXP}>310 XP</Text>
                </View>
                
                <View style={styles.thirdPlace}>
                  <View style={[styles.topUserAvatar, styles.bronzeCircle]}>
                    <Text style={styles.topUserAvatarText}>AR</Text>
                  </View>
                  <Text style={styles.topUserName}>Alex R.</Text>
                  <Text style={styles.topUserXP}>192 XP</Text>
                </View>
              </View>
              
              <View style={styles.leaderboardDivider} />
              
              <View style={styles.leaderboardList}>
                {[
                  { name: 'Priya P.', xp: 175, avatar: 'PP', position: 4 },
                  { name: 'Sarah J.', xp: 158, avatar: 'SJ', position: 5 },
                  { name: 'David M.', xp: 142, avatar: 'DM', position: 6 },
                  { name: 'Lisa K.', xp: 130, avatar: 'LK', position: 7 },
                ].map((user, index) => (
                  <View key={index} style={styles.leaderboardItem}>
                    <Text style={styles.leaderboardPosition}>{user.position}</Text>
                    <LinearGradient
                      colors={[Cicero.primary, '#7E78FF']}
                      style={styles.leaderboardAvatar}
                      start={{ x: 0, y: 0 }}
                      end={{ x: 1, y: 1 }}
                    >
                      <Text style={styles.leaderboardAvatarText}>{user.avatar}</Text>
                    </LinearGradient>
                    <Text style={styles.leaderboardName}>{user.name}</Text>
                    <Text style={styles.leaderboardXP}>{user.xp} XP</Text>
                  </View>
                ))}
                
                <View style={styles.leaderboardDivider} />
                
                <View style={styles.yourPosition}>
                  <Text style={styles.yourPositionLabel}>Your Position</Text>
                  <View style={styles.leaderboardItem}>
                    <Text style={styles.leaderboardPosition}>14</Text>
                    <View style={[styles.leaderboardAvatar, styles.yourAvatar]}>
                      <Text style={styles.leaderboardAvatarText}>{user?.name?.[0] || 'Y'}</Text>
                    </View>
                    <Text style={styles.leaderboardName}>You</Text>
                    <Text style={styles.leaderboardXP}>{user?.xp || 85} XP</Text>
                  </View>
                </View>
              </View>
            </LinearGradient>
          </Card>
        </ScrollView>
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Cicero.background,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingTop: 16,
    paddingBottom: 12,
  },
  headerLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  title: {
    fontSize: 22,
    fontWeight: '700',
    color: Cicero.textPrimary,
  },
  backButton: {
    width: 36,
    height: 36,
    borderRadius: 18,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'rgba(255, 255, 255, 0.8)',
  },
  notificationButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: 'rgba(255, 255, 255, 0.8)',
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
  },
  notificationBadge: {
    position: 'absolute',
    top: 10,
    right: 10,
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: Cicero.primary,
  },
  tabContainer: {
    flexDirection: 'row',
    paddingHorizontal: 20,
    marginBottom: 16,
  },
  tabButton: {
    paddingVertical: 8,
    paddingHorizontal: 16,
    marginRight: 8,
    borderRadius: 20,
  },
  activeTabButton: {
    backgroundColor: 'rgba(89, 86, 233, 0.1)',
  },
  tabText: {
    fontSize: 15,
    fontWeight: '600',
    color: Cicero.textSecondary,
  },
  activeTabText: {
    color: Cicero.primary,
  },
  feedContainer: {
    flex: 1,
    paddingHorizontal: 20,
  },
  postInputCard: {
    borderRadius: 18,
    overflow: 'hidden',
    shadowColor: Cicero.primary,
    shadowOpacity: 0.08,
    shadowOffset: { width: 0, height: 3 },
    shadowRadius: 8,
    elevation: 3,
    marginBottom: 16,
  },
  postInputHeader: {
    flexDirection: 'row',
    padding: 16,
    gap: 12,
  },
  userAvatar: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: Cicero.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  userAvatarText: {
    color: 'white',
    fontWeight: '600',
    fontSize: 16,
  },
  postInput: {
    flex: 1,
    minHeight: 40,
    maxHeight: 80,
    fontSize: 15,
    color: Cicero.textPrimary,
  },
  postInputActions: {
    flexDirection: 'row',
    borderTopWidth: 1,
    borderTopColor: 'rgba(0,0,0,0.05)',
    padding: 12,
  },
  postInputAction: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 12,
    paddingVertical: 6,
  },
  postInputActionText: {
    marginLeft: 6,
    color: Cicero.textSecondary,
    fontSize: 14,
  },
  postButton: {
    marginLeft: 'auto',
    backgroundColor: Cicero.primary,
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 16,
  },
  postButtonDisabled: {
    backgroundColor: 'rgba(89, 86, 233, 0.4)',
  },
  postButtonText: {
    color: 'white',
    fontWeight: '600',
    fontSize: 14,
  },
  postCard: {
    borderRadius: 18,
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 6,
    elevation: 2,
    marginBottom: 16,
    padding: 16,
  },
  postHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  postUser: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  postAvatar: {
    width: 44,
    height: 44,
    borderRadius: 22,
    alignItems: 'center',
    justifyContent: 'center',
  },
  postAvatarText: {
    color: 'white',
    fontWeight: '600',
    fontSize: 16,
  },
  postUserName: {
    fontSize: 16,
    fontWeight: '600',
    color: Cicero.textPrimary,
  },
  postUserLevel: {
    fontSize: 12,
    color: Cicero.textSecondary,
  },
  postTime: {
    fontSize: 12,
    color: Cicero.textSecondary,
  },
  postContent: {
    marginBottom: 12,
  },
  postTypeTag: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
    alignSelf: 'flex-start',
    marginBottom: 8,
  },
  postTypeText: {
    fontSize: 12,
    fontWeight: '600',
    marginLeft: 4,
  },
  postText: {
    fontSize: 15,
    color: Cicero.textPrimary,
    lineHeight: 22,
    marginBottom: 4,
  },
  postAchievement: {
    fontSize: 14,
    color: Cicero.primary,
    fontWeight: '600',
    marginTop: 4,
  },
  postActions: {
    flexDirection: 'row',
    borderTopWidth: 1,
    borderTopColor: 'rgba(0,0,0,0.05)',
    paddingTop: 12,
  },
  postAction: {
    flexDirection: 'row',
    alignItems: 'center',
    marginRight: 20,
  },
  postActionText: {
    marginLeft: 6,
    color: Cicero.textSecondary,
    fontSize: 14,
  },
  
  // Leaderboard styles
  leaderboardContainer: {
    flex: 1,
    paddingHorizontal: 20,
  },
  leaderboardCard: {
    borderRadius: 18,
    overflow: 'hidden',
    shadowColor: Cicero.primary,
    shadowOpacity: 0.12,
    shadowOffset: { width: 0, height: 4 },
    shadowRadius: 10,
    elevation: 5,
    marginBottom: 20,
  },
  leaderboardGradient: {
    padding: 20,
  },
  leaderboardHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 20,
  },
  leaderboardTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: Cicero.textPrimary,
    marginLeft: 10,
  },
  topUsers: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'flex-end',
    marginBottom: 20,
    height: 160,
  },
  firstPlace: {
    alignItems: 'center',
    zIndex: 3,
  },
  secondPlace: {
    alignItems: 'center',
    marginRight: -10,
    marginBottom: 20,
    zIndex: 2,
  },
  thirdPlace: {
    alignItems: 'center',
    marginLeft: -10,
    marginBottom: 25,
    zIndex: 1,
  },
  crownIcon: {
    position: 'absolute',
    top: -15,
    zIndex: 10,
  },
  topUserAvatar: {
    width: 60,
    height: 60,
    borderRadius: 30,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 8,
  },
  goldCircle: {
    backgroundColor: '#FFD700',
    width: 70,
    height: 70,
    borderRadius: 35,
    borderWidth: 3,
    borderColor: 'white',
  },
  silverCircle: {
    backgroundColor: '#C0C0C0',
  },
  bronzeCircle: {
    backgroundColor: '#CD7F32',
  },
  topUserAvatarText: {
    color: 'white',
    fontWeight: '700',
    fontSize: 20,
  },
  topUserName: {
    fontSize: 14,
    fontWeight: '600',
    color: Cicero.textPrimary,
  },
  topUserXP: {
    fontSize: 12,
    color: Cicero.textSecondary,
  },
  leaderboardDivider: {
    height: 1,
    backgroundColor: 'rgba(0,0,0,0.05)',
    marginVertical: 16,
  },
  leaderboardList: {
    gap: 12,
  },
  leaderboardItem: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  leaderboardPosition: {
    width: 30,
    fontSize: 16,
    fontWeight: '700',
    color: Cicero.textSecondary,
  },
  leaderboardAvatar: {
    width: 36,
    height: 36,
    borderRadius: 18,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 10,
  },
  leaderboardAvatarText: {
    color: 'white',
    fontWeight: '600',
    fontSize: 14,
  },
  leaderboardName: {
    flex: 1,
    fontSize: 15,
    fontWeight: '500',
    color: Cicero.textPrimary,
  },
  leaderboardXP: {
    fontSize: 15,
    fontWeight: '600',
    color: Cicero.primary,
  },
  yourPosition: {
    backgroundColor: 'rgba(89, 86, 233, 0.05)',
    padding: 12,
    borderRadius: 12,
  },
  yourPositionLabel: {
    fontSize: 12,
    color: Cicero.textSecondary,
    marginBottom: 8,
  },
  yourAvatar: {
    backgroundColor: Cicero.primary,
  },
  // Images in posts
  imagesContainer: {
    marginTop: 8,
    gap: 6,
  },
  postImage: {
    width: '100%',
    aspectRatio: 16 / 9,
    borderRadius: 12,
    backgroundColor: '#E9ECEF',
  },
  imageRow: {
    flexDirection: 'row',
    gap: 6,
  },
  postImageHalf: {
    flex: 1,
    height: 160,
    borderRadius: 12,
    backgroundColor: '#E9ECEF',
  },
  imageGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 6,
  },
  postImageGrid: {
    width: '48.5%',
    aspectRatio: 1,
    borderRadius: 12,
    backgroundColor: '#E9ECEF',
  },
});
