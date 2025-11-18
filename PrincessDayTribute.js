import React, { useState, useEffect, useRef } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Animated, Easing, Dimensions, ScrollView } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Heart, Sparkles, Crown, Star, Flower2, Gift } from 'lucide-react-native';

const { width, height } = Dimensions.get('window');

export default function PrincessDayTribute() {
  const [hearts, setHearts] = useState([]);
  const [sparkles, setSparkles] = useState([]);
  const [showMessage, setShowMessage] = useState(false);
  const [currentReasonIndex, setCurrentReasonIndex] = useState(0);

  const reasons = [
    { title: "Your Smile", text: "Your smile lights up my entire world like the morning sun", icon: "✨" },
    { title: "Your Beauty", text: "Your beauty is beyond words - inside and out, you're absolutely stunning", icon: "🌹" },
    { title: "Your Kindness", text: "Your kind heart makes everyone around you feel special and loved", icon: "💝" },
    { title: "Your Laughter", text: "Your laughter is the most beautiful melody I've ever heard", icon: "😊" },
    { title: "Your Grace", text: "You carry yourself with such elegance and grace, like a true princess", icon: "👑" },
    { title: "Your Love", text: "The way you love makes me the luckiest person in the world", icon: "💕" }
  ];

  // Animation refs
  const slideDownAnim = useRef(new Animated.Value(0)).current;
  const slideUpAnim = useRef(new Animated.Value(0)).current;
  const zoomInAnim = useRef(new Animated.Value(0)).current;
  const crownRotate = useRef(new Animated.Value(0)).current;
  const heartBeat = useRef(new Animated.Value(1)).current;
  const floatAnim1 = useRef(new Animated.Value(0)).current;
  const floatAnim2 = useRef(new Animated.Value(0)).current;
  const floatAnim3 = useRef(new Animated.Value(0)).current;
  const floatAnim4 = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    // Floating hearts
    const heartInterval = setInterval(() => {
      const id = Date.now() + Math.random();
      const left = Math.random() * (width - 40);
      const size = 20 + Math.random() * 20;
      const duration = 4000 + Math.random() * 2000;
      const animation = new Animated.Value(0);

      setHearts(prev => [...prev, { id, left, size, animation }]);

      Animated.timing(animation, {
        toValue: 1,
        duration: duration,
        easing: Easing.linear,
        useNativeDriver: true,
      }).start(() => {
        setHearts(prev => prev.filter(h => h.id !== id));
      });
    }, 500);

    // Sparkles
    const sparkleInterval = setInterval(() => {
      const id = Date.now() + Math.random();
      const left = Math.random() * (width - 40);
      const top = Math.random() * (height - 40);
      const animation = new Animated.Value(0);

      setSparkles(prev => [...prev, { id, left, top, animation }]);

      Animated.sequence([
        Animated.timing(animation, {
          toValue: 1,
          duration: 1000,
          easing: Easing.ease,
          useNativeDriver: true,
        }),
        Animated.timing(animation, {
          toValue: 0,
          duration: 1000,
          easing: Easing.ease,
          useNativeDriver: true,
        }),
      ]).start(() => {
        setSparkles(prev => prev.filter(s => s.id !== id));
      });
    }, 800);

    return () => {
      clearInterval(heartInterval);
      clearInterval(sparkleInterval);
    };
  }, []);

  useEffect(() => {
    // Initial animations
    Animated.parallel([
      Animated.timing(slideDownAnim, {
        toValue: 1,
        duration: 1000,
        easing: Easing.out(Easing.ease),
        useNativeDriver: true,
      }),
      Animated.timing(slideUpAnim, {
        toValue: 1,
        duration: 1000,
        delay: 300,
        easing: Easing.out(Easing.ease),
        useNativeDriver: true,
      }),
    ]).start();

    // Crown rotation
    Animated.loop(
      Animated.timing(crownRotate, {
        toValue: 1,
        duration: 4000,
        easing: Easing.linear,
        useNativeDriver: true,
      })
    ).start();

    // Heartbeat
    Animated.loop(
      Animated.sequence([
        Animated.timing(heartBeat, {
          toValue: 1.2,
          duration: 300,
          easing: Easing.ease,
          useNativeDriver: true,
        }),
        Animated.timing(heartBeat, {
          toValue: 1,
          duration: 300,
          easing: Easing.ease,
          useNativeDriver: true,
        }),
        Animated.delay(1000),
      ])
    ).start();

    // Floating decorative icons
    [floatAnim1, floatAnim2, floatAnim3, floatAnim4].forEach((anim, index) => {
      Animated.loop(
        Animated.sequence([
          Animated.timing(anim, {
            toValue: 1,
            duration: 2000 + index * 500,
            easing: Easing.inOut(Easing.ease),
            useNativeDriver: true,
          }),
          Animated.timing(anim, {
            toValue: 0,
            duration: 2000 + index * 500,
            easing: Easing.inOut(Easing.ease),
            useNativeDriver: true,
          }),
        ])
      ).start();
    });
  }, []);

  useEffect(() => {
    if (showMessage) {
      zoomInAnim.setValue(0);
      Animated.spring(zoomInAnim, {
        toValue: 1,
        friction: 6,
        tension: 40,
        useNativeDriver: true,
      }).start();
    }
  }, [showMessage, currentReasonIndex]);

  const handleRevealMessage = () => {
    setShowMessage(true);
  };

  const handleNextReason = () => {
    setCurrentReasonIndex((prev) => (prev + 1) % reasons.length);
  };

  const headerTranslateY = slideDownAnim.interpolate({
    inputRange: [0, 1],
    outputRange: [-100, 0],
  });

  const mainCardTranslateY = slideUpAnim.interpolate({
    inputRange: [0, 1],
    outputRange: [100, 0],
  });

  const crownRotation = crownRotate.interpolate({
    inputRange: [0, 1],
    outputRange: ['0deg', '360deg'],
  });

  const float1TranslateY = floatAnim1.interpolate({
    inputRange: [0, 1],
    outputRange: [0, -20],
  });

  const float2TranslateY = floatAnim2.interpolate({
    inputRange: [0, 1],
    outputRange: [0, -15],
  });

  const float3TranslateY = floatAnim3.interpolate({
    inputRange: [0, 1],
    outputRange: [0, -18],
  });

  const float4TranslateY = floatAnim4.interpolate({
    inputRange: [0, 1],
    outputRange: [0, -22],
  });

  return (
    <View style={styles.container}>
      <LinearGradient
        colors={['#fbcfe8', '#e9d5ff', '#fecdd3']}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={StyleSheet.absoluteFill}
      />

      {/* Floating hearts */}
      {hearts.map(heart => (
        <Animated.View
          key={heart.id}
          style={[
            styles.floatingHeart,
            {
              left: heart.left,
              opacity: heart.animation.interpolate({
                inputRange: [0, 0.2, 1],
                outputRange: [0, 0.7, 0],
              }),
              transform: [
                {
                  translateY: heart.animation.interpolate({
                    inputRange: [0, 1],
                    outputRange: [height, -heart.size * 2],
                  }),
                },
                {
                  rotate: heart.animation.interpolate({
                    inputRange: [0, 1],
                    outputRange: ['0deg', '360deg'],
                  }),
                },
              ],
            },
          ]}
        >
          <Heart color="#ec4899" fill="#ec4899" size={heart.size} />
        </Animated.View>
      ))}

      {/* Sparkles */}
      {sparkles.map(sparkle => (
        <Animated.View
          key={sparkle.id}
          style={[
            styles.sparkle,
            {
              left: sparkle.left,
              top: sparkle.top,
              opacity: sparkle.animation,
              transform: [
                {
                  scale: sparkle.animation.interpolate({
                    inputRange: [0, 0.5, 1],
                    outputRange: [0, 1.2, 0],
                  }),
                },
                {
                  rotate: sparkle.animation.interpolate({
                    inputRange: [0, 1],
                    outputRange: ['0deg', '180deg'],
                  }),
                },
              ],
            },
          ]}
        >
          <Sparkles color="#fde047" size={25} />
        </Animated.View>
      ))}

      {/* Decorative icons */}
      <Animated.View style={[styles.decorativeIconTopLeft, { transform: [{ translateY: float1TranslateY }, { rotate: crownRotation }] }]}>
        <Crown color="#facc15" size={50} />
      </Animated.View>

      <Animated.View style={[styles.decorativeIconTopRight, { transform: [{ translateY: float2TranslateY }] }]}>
        <Star color="#f472b6" size={40} />
      </Animated.View>

      <Animated.View style={[styles.decorativeIconBottomLeft, { transform: [{ translateY: float3TranslateY }] }]}>
        <Flower2 color="#fb7185" size={45} />
      </Animated.View>

      <Animated.View style={[styles.decorativeIconBottomRight, { transform: [{ translateY: float4TranslateY }] }]}>
        <Gift color="#a78bfa" size={40} />
      </Animated.View>

      <ScrollView 
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Header */}
        <Animated.View style={[styles.header, { opacity: slideDownAnim, transform: [{ translateY: headerTranslateY }] }]}>
          <View style={styles.headerTitleRow}>
            <Animated.View style={{ transform: [{ scale: heartBeat }] }}>
              <Crown color="#facc15" size={45} />
            </Animated.View>
            <LinearGradient
              colors={['#db2777', '#a855f7', '#f43f5e']}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 0 }}
              style={styles.titleGradient}
            >
              <Text style={styles.headerTitle}>Happy Princess Day</Text>
            </LinearGradient>
            <Animated.View style={{ transform: [{ scale: heartBeat }] }}>
              <Crown color="#facc15" size={45} />
            </Animated.View>
          </View>
          <Text style={styles.headerSubtitle}>Shweta Yadav</Text>
          <Text style={styles.headerMessage}>My Beautiful Princess ❤️</Text>
        </Animated.View>

        {/* Main card */}
        <Animated.View
          style={[
            styles.mainCard,
            {
              opacity: slideUpAnim,
              transform: [{ translateY: mainCardTranslateY }],
            },
          ]}
        >
          <LinearGradient
            colors={['#f472b6', '#a855f7', '#fb7185']}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={styles.crownCircle}
          >
            <Animated.View style={{ transform: [{ rotate: crownRotation }] }}>
              <Crown color="white" size={50} />
            </Animated.View>
          </LinearGradient>

          <Text style={styles.cardTitle}>To My Queen 👑</Text>
          <Text style={styles.cardText}>
            Every day with you feels like a fairytale. You are not just beautiful on the outside,
            but your inner beauty shines even brighter. Your presence in my life is the greatest
            gift I could ever ask for. Today, on Princess Day, I want to celebrate YOU -
            the most amazing, stunning, and wonderful person in my world.
          </Text>

          {!showMessage ? (
            <TouchableOpacity onPress={handleRevealMessage} activeOpacity={0.8}>
              <LinearGradient
                colors={['#ec4899', '#a855f7', '#fb7185']}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 0 }}
                style={styles.revealButton}
              >
                <Text style={styles.revealButtonText}>Click to See Why I Love You ❤️</Text>
                <Animated.View style={{ transform: [{ scale: heartBeat }] }}>
                  <Heart color="white" fill="white" size={24} />
                </Animated.View>
              </LinearGradient>
            </TouchableOpacity>
          ) : (
            <Animated.View
              style={[
                styles.messageContainer,
                {
                  opacity: zoomInAnim,
                  transform: [{ scale: zoomInAnim }],
                },
              ]}
            >
              <LinearGradient
                colors={['#fce7f3', '#f3e8ff', '#fbe7f3']}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 0 }}
                style={styles.reasonCard}
              >
                <Text style={styles.reasonIcon}>{reasons[currentReasonIndex].icon}</Text>
                <Text style={styles.reasonTitle}>{reasons[currentReasonIndex].title}</Text>
                <Text style={styles.reasonText}>{reasons[currentReasonIndex].text}</Text>
              </LinearGradient>

              <TouchableOpacity onPress={handleNextReason} activeOpacity={0.8}>
                <LinearGradient
                  colors={['#a78bfa', '#ec4899', '#fb7185']}
                  start={{ x: 0, y: 0 }}
                  end={{ x: 1, y: 0 }}
                  style={styles.nextReasonButton}
                >
                  <Text style={styles.nextReasonButtonText}>Show Me More Reasons 💕</Text>
                  <Sparkles color="white" size={20} />
                </LinearGradient>
              </TouchableOpacity>
            </Animated.View>
          )}
        </Animated.View>

        {/* Bottom message */}
        <Animated.View
          style={[
            styles.bottomMessageCard,
            {
              opacity: slideUpAnim,
              transform: [{ translateY: mainCardTranslateY }],
            },
          ]}
        >
          <LinearGradient
            colors={['#db2777', '#a855f7', '#f43f5e']}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 0 }}
            style={styles.bottomTitleGradient}
          >
            <Text style={styles.bottomMessageTitle}>You Make Every Day Special</Text>
          </LinearGradient>
          <Text style={styles.bottomMessageText}>I love you more than words can express, Shweta ❤️</Text>
          <View style={styles.bottomHeartsContainer}>
            <Animated.View style={{ transform: [{ scale: heartBeat }] }}>
              <Heart color="#ec4899" fill="#ec4899" size={28} />
            </Animated.View>
            <Animated.View style={{ transform: [{ scale: heartBeat }] }}>
              <Heart color="#a78bfa" fill="#a78bfa" size={28} />
            </Animated.View>
            <Animated.View style={{ transform: [{ scale: heartBeat }] }}>
              <Heart color="#fb7185" fill="#fb7185" size={28} />
            </Animated.View>
          </View>
        </Animated.View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  scrollContent: {
    paddingHorizontal: 20,
    paddingVertical: 40,
    alignItems: 'center',
  },
  floatingHeart: {
    position: 'absolute',
    bottom: 0,
  },
  sparkle: {
    position: 'absolute',
  },
  decorativeIconTopLeft: {
    position: 'absolute',
    top: 50,
    left: 20,
    zIndex: 1,
  },
  decorativeIconTopRight: {
    position: 'absolute',
    top: 120,
    right: 30,
    zIndex: 1,
  },
  decorativeIconBottomLeft: {
    position: 'absolute',
    bottom: 150,
    left: 30,
    zIndex: 1,
  },
  decorativeIconBottomRight: {
    position: 'absolute',
    bottom: 100,
    right: 40,
    zIndex: 1,
  },
  header: {
    alignItems: 'center',
    marginBottom: 30,
  },
  headerTitleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    marginBottom: 12,
  },
  titleGradient: {
    paddingHorizontal: 15,
    paddingVertical: 8,
    borderRadius: 15,
  },
  headerTitle: {
    fontSize: 32,
    fontWeight: 'bold',
    color: 'white',
    textAlign: 'center',
  },
  headerSubtitle: {
    fontSize: 36,
    fontWeight: 'bold',
    color: '#8b5cf6',
    marginTop: 8,
    textShadowColor: 'rgba(168, 85, 247, 0.3)',
    textShadowOffset: { width: 0, height: 2 },
    textShadowRadius: 8,
  },
  headerMessage: {
    fontSize: 22,
    color: '#db2777',
    marginTop: 8,
    fontStyle: 'italic',
  },
  mainCard: {
    width: '100%',
    maxWidth: 500,
    backgroundColor: 'rgba(255, 255, 255, 0.95)',
    borderRadius: 30,
    padding: 25,
    marginBottom: 25,
    borderColor: '#f9a8d4',
    borderWidth: 3,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.25,
    shadowRadius: 20,
    elevation: 15,
  },
  crownCircle: {
    width: 100,
    height: 100,
    borderRadius: 50,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 20,
    shadowColor: '#a855f7',
    shadowOffset: { width: 0, height: 5 },
    shadowOpacity: 0.4,
    shadowRadius: 10,
    elevation: 10,
  },
  cardTitle: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#8b5cf6',
    marginBottom: 15,
    textAlign: 'center',
  },
  cardText: {
    fontSize: 16,
    color: '#4b5563',
    lineHeight: 24,
    textAlign: 'center',
    marginBottom: 25,
  },
  revealButton: {
    width: '100%',
    paddingVertical: 18,
    paddingHorizontal: 20,
    borderRadius: 50,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 10,
    shadowColor: '#ec4899',
    shadowOffset: { width: 0, height: 5 },
    shadowOpacity: 0.4,
    shadowRadius: 15,
    elevation: 10,
  },
  revealButtonText: {
    color: 'white',
    fontWeight: 'bold',
    fontSize: 18,
  },
  messageContainer: {
    width: '100%',
  },
  reasonCard: {
    borderRadius: 20,
    padding: 25,
    marginBottom: 15,
    alignItems: 'center',
    borderColor: '#fbcfe8',
    borderWidth: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 5,
  },
  reasonIcon: {
    fontSize: 60,
    marginBottom: 12,
  },
  reasonTitle: {
    fontSize: 26,
    fontWeight: 'bold',
    color: '#8b5cf6',
    marginBottom: 10,
    textAlign: 'center',
  },
  reasonText: {
    fontSize: 16,
    color: '#4b5563',
    textAlign: 'center',
    lineHeight: 22,
  },
  nextReasonButton: {
    width: '100%',
    paddingVertical: 16,
    paddingHorizontal: 20,
    borderRadius: 50,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 10,
    shadowColor: '#a78bfa',
    shadowOffset: { width: 0, height: 5 },
    shadowOpacity: 0.4,
    shadowRadius: 15,
    elevation: 10,
  },
  nextReasonButtonText: {
    color: 'white',
    fontWeight: 'bold',
    fontSize: 17,
  },
  bottomMessageCard: {
    width: '100%',
    maxWidth: 500,
    backgroundColor: 'rgba(255, 255, 255, 0.9)',
    borderRadius: 25,
    padding: 25,
    alignItems: 'center',
    borderColor: '#d8b4fe',
    borderWidth: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.2,
    shadowRadius: 15,
    elevation: 12,
  },
  bottomTitleGradient: {
    paddingHorizontal: 15,
    paddingVertical: 8,
    borderRadius: 12,
    marginBottom: 12,
  },
  bottomMessageTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: 'white',
    textAlign: 'center',
  },
  bottomMessageText: {
    fontSize: 17,
    color: '#4b5563',
    textAlign: 'center',
    marginBottom: 15,
  },
  bottomHeartsContainer: {
    flexDirection: 'row',
    gap: 12,
    marginTop: 8,
  },
});