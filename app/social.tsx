import Card from '@/components/ui/Card';
import { Cicero } from '@/constants/Colors';
import { useAuth } from '@/contexts/AuthContext';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { Image } from 'expo-image';
import { LinearGradient } from 'expo-linear-gradient';
import { router } from 'expo-router';
import React, { useState, useRef, useEffect } from 'react';
import { 
  SafeAreaView, 
  ScrollView, 
  StyleSheet, 
  Text, 
  TextInput, 
  TouchableOpacity, 
  View,
  Animated,
  Easing,
  Pressable
} from 'react-native';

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
  
  // Animation values
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const slideAnim = useRef(new Animated.Value(20)).current;
  const tabIndicatorAnim = useRef(new Animated.Value(0)).current;
  
  // Animation for tab indicator
  useEffect(() => {
    Animated.timing(tabIndicatorAnim, {
      toValue: activeTab === 'feed' ? 0 : 1,
      duration: 250,
      useNativeDriver: false,
      easing: Easing.out(Easing.cubic)
    }).start();
    
    // Animate content when tab changes
    fadeAnim.setValue(0);
    slideAnim.setValue(20);
    Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 400,
        useNativeDriver: true,
        easing: Easing.out(Easing.cubic)
      }),
      Animated.timing(slideAnim, {
        toValue: 0,
        duration: 400,
        useNativeDriver: true,
        easing: Easing.out(Easing.cubic)
      })
    ]).start();
  }, [activeTab]);
  
  // Initial animation
  useEffect(() => {
    Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 600,
        useNativeDriver: true,
        easing: Easing.out(Easing.cubic)
      }),
      Animated.timing(slideAnim, {
        toValue: 0,
        duration: 600,
        useNativeDriver: true,
        easing: Easing.out(Easing.cubic)
      })
    ]).start();
  }, []);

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

  const renderPostItem = (post, index) => {
    // Calculate staggered animation delay
    const delay = 100 + (index * 50);
    
    return (
      <AnimatedPostCard key={post.id} post={post} delay={delay} />
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <View style={styles.headerLeft}>
          <TouchableOpacity 
            style={styles.backButton} 
            onPress={() => router.back()}
            activeOpacity={0.7}
          >
            <MaterialCommunityIcons name="arrow-left" size={24} color={Cicero.textPrimary} />
          </TouchableOpacity>
          <Text style={styles.title}>Speaking Community</Text>
        </View>
        <TouchableOpacity 
          style={styles.notificationButton}
          activeOpacity={0.7}
        >
          <MaterialCommunityIcons name="bell-outline" size={22} color={Cicero.textPrimary} />
          <View style={styles.notificationBadge} />
        </TouchableOpacity>
      </View>

      <View style={styles.tabContainer}>
        <View style={styles.tabButtonsContainer}>
          <TouchableOpacity 
            style={[styles.tabButton]} 
            onPress={() => setActiveTab('feed')}
            activeOpacity={0.7}
          >
            <Text 
              style={[styles.tabText, activeTab === 'feed' && styles.activeTabText]}
            >
              Feed
            </Text>
          </TouchableOpacity>
          <TouchableOpacity 
            style={[styles.tabButton]} 
            onPress={() => setActiveTab('leaderboard')}
            activeOpacity={0.7}
          >
            <Text 
              style={[styles.tabText, activeTab === 'leaderboard' && styles.activeTabText]}
            >
              Leaderboard
            </Text>
          </TouchableOpacity>
          
          {/* Animated tab indicator */}
          <Animated.View 
            style={[
              styles.tabIndicator,
              {
                left: tabIndicatorAnim.interpolate({
                  inputRange: [0, 1],
                  outputRange: ['0%', '50%']
                })
              }
            ]} 
          />
        </View>
      </View>

      {activeTab === 'feed' ? (
        <Animated.ScrollView 
          style={[
            styles.feedContainer,
            { opacity: fadeAnim, transform: [{ translateY: slideAnim }] }
          ]} 
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.feedContent}
        >
          <Card style={styles.postInputCard}>
            <LinearGradient
              colors={['rgba(255,255,255,0.9)', 'rgba(250,250,255,0.95)']}
              style={styles.postInputGradient}
            >
              <View style={styles.postInputHeader}>
                <View style={styles.userAvatarContainer}>
                  <LinearGradient
                    colors={[Cicero.primary, '#7E78FF']}
                    style={styles.userAvatar}
                    start={{ x: 0, y: 0 }}
                    end={{ x: 1, y: 1 }}
                  >
                    <Text style={styles.userAvatarText}>
                      {user?.name?.[0] || 'U'}
                    </Text>
                  </LinearGradient>
                </View>
                <View style={styles.inputContainer}>
                  <TextInput
                    style={styles.postInput}
                    placeholder="Share a speaking tip or achievement..."
                    placeholderTextColor={Cicero.textTertiary}
                    multiline
                    value={postText}
                    onChangeText={setPostText}
                  />
                </View>
              </View>
              <View style={styles.postInputActions}>
                <TouchableOpacity 
                  style={styles.postInputAction}
                  activeOpacity={0.7}
                >
                  <MaterialCommunityIcons name="image-outline" size={22} color={Cicero.textSecondary} />
                  <Text style={styles.postInputActionText}>Photo</Text>
                </TouchableOpacity>
                <TouchableOpacity 
                  style={styles.postInputAction}
                  activeOpacity={0.7}
                >
                  <MaterialCommunityIcons name="video-outline" size={22} color={Cicero.textSecondary} />
                  <Text style={styles.postInputActionText}>Video</Text>
                </TouchableOpacity>
                <TouchableOpacity 
                  style={[
                    styles.postButton, 
                    !postText.trim() && styles.postButtonDisabled
                  ]}
                  disabled={!postText.trim()}
                  activeOpacity={0.9}
                >
                  <LinearGradient
                    colors={postText.trim() ? [Cicero.primary, '#7E78FF'] : ['#B4B2E5', '#C5C3F0']}
                    style={styles.postButtonGradient}
                    start={{ x: 0, y: 0 }}
                    end={{ x: 1, y: 0 }}
                  >
                    <Text style={styles.postButtonText}>Post</Text>
                  </LinearGradient>
                </TouchableOpacity>
              </View>
            </LinearGradient>
          </Card>

          {SOCIAL_FEED.map(renderPostItem)}
        </Animated.ScrollView>
      ) : (
        <Animated.ScrollView 
          style={[
            styles.leaderboardContainer,
            { opacity: fadeAnim, transform: [{ translateY: slideAnim }] }
          ]} 
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.leaderboardContent}
        >
          <Card style={styles.leaderboardCard}>
            <LinearGradient
              colors={['rgba(89, 86, 233, 0.12)', 'rgba(89, 86, 233, 0.03)']}
              style={styles.leaderboardGradient}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 1 }}
            >
              <View style={styles.leaderboardHeader}>
                <MaterialCommunityIcons name="trophy" size={24} color="#FFD700" />
                <Text style={styles.leaderboardTitle}>Weekly Leaders</Text>
                <Text style={styles.leaderboardSubtitle}>Updated 2 hours ago</Text>
              </View>
              
              <View style={styles.topUsers}>
                <View style={styles.secondPlace}>
                  <View style={[styles.topUserAvatar, styles.silverCircle]}>
                    <Text style={styles.topUserAvatarText}>MC</Text>
                    <View style={styles.topUserRank}>
                      <Text style={styles.topUserRankText}>2</Text>
                    </View>
                  </View>
                  <Text style={styles.topUserName}>Michael C.</Text>
                  <Text style={styles.topUserXP}>245 XP</Text>
                </View>
                
                <View style={styles.firstPlace}>
                  <View style={styles.crownIcon}>
                    <MaterialCommunityIcons name="crown" size={24} color="#FFD700" />
                  </View>
                  <View style={[styles.topUserAvatar, styles.goldCircle]}>
                    <Text style={styles.topUserAvatarText}>JT</Text>
                    <View style={[styles.topUserRank, styles.firstRank]}>
                      <Text style={styles.topUserRankText}>1</Text>
                    </View>
                  </View>
                  <Text style={styles.topUserName}>Jamie T.</Text>
                  <Text style={styles.topUserXP}>310 XP</Text>
                </View>
                
                <View style={styles.thirdPlace}>
                  <View style={[styles.topUserAvatar, styles.bronzeCircle]}>
                    <Text style={styles.topUserAvatarText}>AR</Text>
                    <View style={styles.topUserRank}>
                      <Text style={styles.topUserRankText}>3</Text>
                    </View>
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
                  <Pressable 
                    key={index} 
                    style={({pressed}) => [
                      styles.leaderboardItem,
                      pressed && styles.leaderboardItemPressed
                    ]}
                  >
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
                  </Pressable>
                ))}
                
                <View style={styles.leaderboardDivider} />
                
                <View style={styles.yourPosition}>
                  <Text style={styles.yourPositionLabel}>Your Position</Text>
                  <Pressable 
                    style={({pressed}) => [
                      styles.leaderboardItem,
                      styles.yourPositionItem,
                      pressed && styles.leaderboardItemPressed
                    ]}
                  >
                    <Text style={styles.leaderboardPosition}>14</Text>
                    <LinearGradient
                      colors={['#5956E9', '#A5A3FF']}
                      style={styles.leaderboardAvatar}
                      start={{ x: 0, y: 0 }}
                      end={{ x: 1, y: 1 }}
                    >
                      <Text style={styles.leaderboardAvatarText}>{user?.name?.[0] || 'Y'}</Text>
                    </LinearGradient>
                    <Text style={styles.leaderboardName}>You</Text>
                    <View style={styles.improveRankContainer}>
                      <Text style={styles.leaderboardXP}>{user?.xp || 85} XP</Text>
                      <TouchableOpacity style={styles.improveRank}>
                        <Text style={styles.improveRankText}>Improve Rank</Text>
                        <MaterialCommunityIcons name="chevron-right" size={16} color={Cicero.primary} />
                      </TouchableOpacity>
                    </View>
                  </Pressable>
                </View>
              </View>
            </LinearGradient>
          </Card>
        </Animated.ScrollView>
      )}
    </SafeAreaView>
  );
}

// Animated Post Card Component
function AnimatedPostCard({ post, delay = 0 }) {
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const slideAnim = useRef(new Animated.Value(20)).current;
  
  useEffect(() => {
    Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 500,
        delay,
        useNativeDriver: true,
        easing: Easing.out(Easing.cubic)
      }),
      Animated.timing(slideAnim, {
        toValue: 0,
        duration: 500,
        delay,
        useNativeDriver: true,
        easing: Easing.out(Easing.cubic)
      })
    ]).start();
  }, []);

  // Get icon for post type
  const getPostTypeIcon = (type) => {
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
  const getPostTypeColor = (type) => {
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
    <Animated.View 
      style={[
        { opacity: fadeAnim, transform: [{ translateY: slideAnim }] }
      ]}
    >
      <Card style={styles.postCard}>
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
                  transition={300}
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
                      transition={300}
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
                      transition={300}
                    />
                  ))}
                </View>
              )}
            </View>
          )}
          {post.achievement && (
            <View style={styles.achievementContainer}>
              <MaterialCommunityIcons name="star" size={16} color="#FFD700" />
              <Text style={styles.postAchievement}>{post.achievement}</Text>
            </View>
          )}
        </View>

        <View style={styles.postActions}>
          <TouchableOpacity 
            style={styles.postAction}
            activeOpacity={0.7}
          >
            <MaterialCommunityIcons name="heart-outline" size={22} color={Cicero.textSecondary} />
            <Text style={styles.postActionText}>{post.likes}</Text>
          </TouchableOpacity>
          <TouchableOpacity 
            style={styles.postAction}
            activeOpacity={0.7}
          >
            <MaterialCommunityIcons name="comment-outline" size={22} color={Cicero.textSecondary} />
            <Text style={styles.postActionText}>{post.comments}</Text>
          </TouchableOpacity>
          <TouchableOpacity 
            style={styles.postAction}
            activeOpacity={0.7}
          >
            <MaterialCommunityIcons name="share-outline" size={22} color={Cicero.textSecondary} />
          </TouchableOpacity>
        </View>
      </Card>
    </Animated.View>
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
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(0,0,0,0.03)',
  },
  headerLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  title: {
    fontSize: 22,
    fontWeight: '700',
    color: Cicero.textPrimary,
    letterSpacing: -0.5,
  },
  backButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'rgba(0,0,0,0.03)',
  },
  notificationButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: 'rgba(0,0,0,0.03)',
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
    paddingHorizontal: 20,
    marginBottom: 16,
    marginTop: 8,
  },
  tabButtonsContainer: {
    flexDirection: 'row',
    position: 'relative',
    height: 44,
    backgroundColor: 'rgba(0,0,0,0.03)',
    borderRadius: 22,
    padding: 4,
  },
  tabButton: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 1,
  },
  tabIndicator: {
    position: 'absolute',
    height: '100%',
    width: '50%',
    backgroundColor: 'white',
    borderRadius: 18,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2,
    zIndex: 0,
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
  },
  feedContent: {
    padding: 20,
    paddingBottom: 40,
  },
  postInputCard: {
    borderRadius: 20,
    overflow: 'hidden',
    shadowColor: Cicero.primary,
    shadowOpacity: 0.08,
    shadowOffset: { width: 0, height: 3 },
    shadowRadius: 10,
    elevation: 3,
    marginBottom: 20,
  },
  postInputGradient: {
    borderRadius: 20,
  },
  postInputHeader: {
    flexDirection: 'row',
    padding: 16,
    gap: 12,
  },
  userAvatarContainer: {
    shadowColor: Cicero.primary,
    shadowOpacity: 0.3,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 6,
    elevation: 3,
    borderRadius: 20,
  },
  userAvatar: {
    width: 44,
    height: 44,
    borderRadius: 22,
    alignItems: 'center',
    justifyContent: 'center',
  },
  userAvatarText: {
    color: 'white',
    fontWeight: '700',
    fontSize: 18,
  },
  inputContainer: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.02)',
    borderRadius: 16,
    padding: 12,
  },
  postInput: {
    flex: 1,
    minHeight: 40,
    maxHeight: 80,
    fontSize: 15,
    color: Cicero.textPrimary,
    padding: 0,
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
    paddingVertical: 8,
    backgroundColor: 'rgba(0,0,0,0.02)',
    borderRadius: 16,
    marginRight: 8,
  },
  postInputActionText: {
    marginLeft: 6,
    color: Cicero.textSecondary,
    fontSize: 14,
    fontWeight: '500',
  },
  postButton: {
    marginLeft: 'auto',
    borderRadius: 16,
    overflow: 'hidden',
  },
  postButtonGradient: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    alignItems: 'center',
    justifyContent: 'center',
  },
  postButtonDisabled: {
    opacity: 0.8,
  },
  postButtonText: {
    color: 'white',
    fontWeight: '600',
    fontSize: 14,
  },
  postCard: {
    borderRadius: 20,
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOpacity: 0.06,
    shadowOffset: { width: 0, height: 3 },
    shadowRadius: 8,
    elevation: 3,
    marginBottom: 20,
    padding: 18,
    backgroundColor: 'white',
  },
  postHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 14,
  },
  postUser: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  postAvatar: {
    width: 48,
    height: 48,
    borderRadius: 24,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOpacity: 0.15,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 4,
    elevation: 2,
  },
  postAvatarText: {
    color: 'white',
    fontWeight: '700',
    fontSize: 18,
  },
  postUserName: {
    fontSize: 16,
    fontWeight: '700',
    color: Cicero.textPrimary,
    marginBottom: 2,
    letterSpacing: -0.3,
  },
  postUserLevel: {
    fontSize: 13,
    color: Cicero.textSecondary,
    fontWeight: '500',
  },
  postTime: {
    fontSize: 13,
    color: Cicero.textTertiary,
    fontWeight: '500',
  },
  postContent: {
    marginBottom: 16,
  },
  postTypeTag: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 14,
    alignSelf: 'flex-start',
    marginBottom: 10,
  },
  postTypeText: {
    fontSize: 13,
    fontWeight: '700',
    marginLeft: 6,
  },
  postText: {
    fontSize: 15,
    color: Cicero.textPrimary,
    lineHeight: 22,
    marginBottom: 10,
    letterSpacing: -0.2,
  },
  achievementContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 6,
    backgroundColor: 'rgba(255, 215, 0, 0.1)',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 12,
    alignSelf: 'flex-start',
  },
  postAchievement: {
    fontSize: 14,
    color: Cicero.textPrimary,
    fontWeight: '600',
    marginLeft: 6,
  },
  postActions: {
    flexDirection: 'row',
    borderTopWidth: 1,
    borderTopColor: 'rgba(0,0,0,0.05)',
    paddingTop: 14,
    justifyContent: 'space-around',
  },
  postAction: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 8,
  },
  postActionText: {
    marginLeft: 6,
    color: Cicero.textSecondary,
    fontSize: 14,
    fontWeight: '500',
  },
  
  // Images in posts
  imagesContainer: {
    marginVertical: 10,
    gap: 8,
  },
  postImage: {
    width: '100%',
    aspectRatio: 16 / 9,
    borderRadius: 16,
    backgroundColor: '#E9ECEF',
  },
  imageRow: {
    flexDirection: 'row',
    gap: 8,
  },
  postImageHalf: {
    flex: 1,
    height: 160,
    borderRadius: 16,
    backgroundColor: '#E9ECEF',
  },
  imageGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  postImageGrid: {
    width: '48%',
    aspectRatio: 1,
    borderRadius: 16,
    backgroundColor: '#E9ECEF',
  },
  
  // Leaderboard styles
  leaderboardContainer: {
    flex: 1,
  },
  leaderboardContent: {
    padding: 20,
    paddingBottom: 40,
  },
  leaderboardCard: {
    borderRadius: 24,
    overflow: 'hidden',
    shadowColor: Cicero.primary,
    shadowOpacity: 0.14,
    shadowOffset: { width: 0, height: 6 },
    shadowRadius: 14,
    elevation: 6,
  },
  leaderboardGradient: {
    padding: 24,
  },
  leaderboardHeader: {
    marginBottom: 24,
  },
  leaderboardTitle: {
    fontSize: 20,
    fontWeight: '800',
    color: Cicero.textPrimary,
    marginTop: 6,
    marginBottom: 2,
    letterSpacing: -0.5,
  },
  leaderboardSubtitle: {
    fontSize: 13,
    color: Cicero.textTertiary,
    fontWeight: '500',
  },
  topUsers: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'flex-end',
    marginBottom: 30,
    height: 180,
  },
  firstPlace: {
    alignItems: 'center',
    zIndex: 3,
  },
  secondPlace: {
    alignItems: 'center',
    marginRight: -10,
    marginBottom: 25,
    zIndex: 2,
  },
  thirdPlace: {
    alignItems: 'center',
    marginLeft: -10,
    marginBottom: 30,
    zIndex: 1,
  },
  crownIcon: {
    position: 'absolute',
    top: -20,
    zIndex: 10,
    shadowColor: '#000',
    shadowOpacity: 0.3,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 4,
  },
  topUserAvatar: {
    width: 60,
    height: 60,
    borderRadius: 30,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 10,
    position: 'relative',
    shadowColor: '#000',
    shadowOpacity: 0.2,
    shadowOffset: { width: 0, height: 3 },
    shadowRadius: 6,
    elevation: 4,
  },
  topUserRank: {
    position: 'absolute',
    bottom: -6,
    right: -6,
    width: 22,
    height: 22,
    borderRadius: 11,
    backgroundColor: 'white',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 2,
    borderColor: '#C0C0C0',
  },
  firstRank: {
    borderColor: '#FFD700',
  },
  topUserRankText: {
    fontSize: 12,
    fontWeight: '800',
    color: Cicero.textPrimary,
  },
  goldCircle: {
    backgroundColor: '#FFD700',
    width: 80,
    height: 80,
    borderRadius: 40,
    borderWidth: 4,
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
    fontWeight: '800',
    fontSize: 22,
  },
  topUserName: {
    fontSize: 15,
    fontWeight: '700',
    color: Cicero.textPrimary,
    marginBottom: 2,
  },
  topUserXP: {
    fontSize: 13,
    color: Cicero.primary,
    fontWeight: '600',
  },
  leaderboardDivider: {
    height: 1,
    backgroundColor: 'rgba(0,0,0,0.05)',
    marginVertical: 20,
  },
  leaderboardList: {
    gap: 14,
  },
  leaderboardItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 8,
    paddingHorizontal: 12,
    borderRadius: 16,
  },
  leaderboardItemPressed: {
    backgroundColor: 'rgba(0,0,0,0.02)',
  },
  leaderboardPosition: {
    width: 30,
    fontSize: 16,
    fontWeight: '800',
    color: Cicero.textSecondary,
  },
  leaderboardAvatar: {
    width: 38,
    height: 38,
    borderRadius: 19,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
    shadowColor: '#000',
    shadowOpacity: 0.15,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 4,
    elevation: 2,
  },
  leaderboardAvatarText: {
    color: 'white',
    fontWeight: '700',
    fontSize: 15,
  },
  leaderboardName: {
    flex: 1,
    fontSize: 15,
    fontWeight: '600',
    color: Cicero.textPrimary,
    letterSpacing: -0.3,
  },
  leaderboardXP: {
    fontSize: 15,
    fontWeight: '700',
    color: Cicero.primary,
  },
  yourPosition: {
    backgroundColor: 'rgba(89, 86, 233, 0.06)',
    padding: 14,
    borderRadius: 18,
    shadowColor: Cicero.primary,
    shadowOpacity: 0.08,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 8,
    elevation: 1,
  },
  yourPositionLabel: {
    fontSize: 13,
    color: Cicero.textSecondary,
    marginBottom: 10,
    fontWeight: '600',
  },
  yourPositionItem: {
    paddingHorizontal: 0,
    backgroundColor: 'transparent',
  },
  improveRankContainer: {
    alignItems: 'flex-end',
  },
  improveRank: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 4,
    paddingVertical: 4,
  },
  improveRankText: {
    fontSize: 13,
    color: Cicero.primary,
    fontWeight: '600',
  },
});
