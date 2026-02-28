import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { useActor } from './useActor';
import type { Progress, Quote, Mantra, Story, Guidance } from '../backend';

export function useProgress() {
  const { actor, isFetching } = useActor();
  const queryClient = useQueryClient();

  const progressQuery = useQuery<Progress | null>({
    queryKey: ['progress'],
    queryFn: async () => {
      if (!actor) return null;
      try {
        return await actor.getProgress();
      } catch (error) {
        return null;
      }
    },
    enabled: !!actor && !isFetching,
  });

  const incrementMutation = useMutation({
    mutationFn: async () => {
      if (!actor) throw new Error('Actor not initialized');
      await actor.incrementStreak();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['progress'] });
    },
  });

  const resetMutation = useMutation({
    mutationFn: async () => {
      if (!actor) throw new Error('Actor not initialized');
      await actor.resetStreak();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['progress'] });
    },
  });

  return {
    progress: progressQuery.data,
    isLoading: progressQuery.isLoading,
    isError: progressQuery.isError,
    incrementStreak: incrementMutation.mutate,
    isIncrementing: incrementMutation.isPending,
    resetStreak: resetMutation.mutate,
    isResetting: resetMutation.isPending,
  };
}

export function useQuotes() {
  const { actor, isFetching } = useActor();

  const randomQuoteQuery = useQuery<Quote | null>({
    queryKey: ['randomQuote'],
    queryFn: async () => {
      if (!actor) return null;
      return await actor.getRandomQuote();
    },
    enabled: !!actor && !isFetching,
    refetchOnWindowFocus: false,
  });

  const allQuotesQuery = useQuery<Quote[]>({
    queryKey: ['allQuotes'],
    queryFn: async () => {
      if (!actor) return [];
      return await actor.getAllQuotes();
    },
    enabled: !!actor && !isFetching,
  });

  return {
    randomQuote: randomQuoteQuery.data,
    allQuotes: allQuotesQuery.data || [],
    isLoading: randomQuoteQuery.isLoading,
    refetchRandomQuote: randomQuoteQuery.refetch,
  };
}

export function useMantras() {
  const { actor, isFetching } = useActor();

  const randomMantraQuery = useQuery<Mantra | null>({
    queryKey: ['randomMantra'],
    queryFn: async () => {
      if (!actor) return null;
      return await actor.getRandomMantra();
    },
    enabled: !!actor && !isFetching,
    refetchOnWindowFocus: false,
  });

  const allMantrasQuery = useQuery<Mantra[]>({
    queryKey: ['allMantras'],
    queryFn: async () => {
      if (!actor) return [];
      return await actor.getAllMantras();
    },
    enabled: !!actor && !isFetching,
  });

  return {
    randomMantra: randomMantraQuery.data,
    allMantras: allMantrasQuery.data || [],
    isLoading: randomMantraQuery.isLoading,
    refetchRandomMantra: randomMantraQuery.refetch,
  };
}

export function useStories() {
  const { actor, isFetching } = useActor();

  const randomStoryQuery = useQuery<Story | null>({
    queryKey: ['randomStory'],
    queryFn: async () => {
      if (!actor) return null;
      return await actor.getRandomStory();
    },
    enabled: !!actor && !isFetching,
    refetchOnWindowFocus: false,
  });

  const allStoriesQuery = useQuery<Story[]>({
    queryKey: ['allStories'],
    queryFn: async () => {
      if (!actor) return [];
      return await actor.getAllStories();
    },
    enabled: !!actor && !isFetching,
  });

  return {
    randomStory: randomStoryQuery.data,
    allStories: allStoriesQuery.data || [],
    isLoading: randomStoryQuery.isLoading,
    refetchRandomStory: randomStoryQuery.refetch,
  };
}

export interface ConversationMessage {
  role: 'user' | 'guru';
  content: string;
}

export interface EnrichedGuidance extends Guidance {
  enrichedMessage: string;
}

export function useSpiritualGuidance() {
  const { actor } = useActor();

  const guidanceMutation = useMutation<EnrichedGuidance, Error, { userInput: string; history: ConversationMessage[] }>({
    mutationFn: async ({ userInput, history }) => {
      if (!actor) throw new Error('Actor not initialized');
      const baseGuidance = await actor.getSpiritualGuidance(userInput);
      const enrichedMessage = generateContextualResponse(userInput, history, baseGuidance.recommendations);
      return {
        ...baseGuidance,
        enrichedMessage,
      };
    },
  });

  return {
    getGuidance: guidanceMutation.mutate,
    guidance: guidanceMutation.data,
    isLoading: guidanceMutation.isPending,
    isError: guidanceMutation.isError,
    error: guidanceMutation.error,
  };
}

// ─── Client-side conversational AI engine ────────────────────────────────────

type TopicKey =
  | 'urge'
  | 'relapse'
  | 'meditation'
  | 'motivation'
  | 'streak'
  | 'anxiety'
  | 'loneliness'
  | 'anger'
  | 'sleep'
  | 'focus'
  | 'mantra'
  | 'diet'
  | 'exercise'
  | 'purpose'
  | 'gratitude'
  | 'fear'
  | 'discipline'
  | 'brahmacharya'
  | 'greeting'
  | 'general';

interface TopicResponse {
  openers: string[];
  body: string[];
  closers: string[];
}

const topicResponses: Record<TopicKey, TopicResponse> = {
  greeting: {
    openers: [
      'Namaste, dear seeker 🙏',
      'Welcome, dear one 🙏',
      'Blessings to you, seeker of truth 🙏',
    ],
    body: [
      'I am here to walk this sacred path with you. What weighs on your heart today?',
      'The light within you is eternal. How may I guide you on your journey?',
      'Every moment you choose to seek wisdom is a victory. What would you like to explore?',
    ],
    closers: [
      'Ask freely — no question is too small on the path of self-mastery.',
      'I am here whenever you need guidance.',
    ],
  },
  urge: {
    openers: [
      'I hear you, and I want you to know — this feeling will pass.',
      'The urge you feel is like a wave. Waves rise, and waves fall.',
      'Acknowledging the urge is itself an act of great courage.',
    ],
    body: [
      'In the Bhagavad Gita, Lord Krishna teaches: "The senses are so strong and impetuous that they forcibly carry away the mind even of a man of discrimination who is endeavoring to control them." You are not alone in this struggle. Take three slow, deep breaths right now. Feel your feet on the ground. The urge is energy — redirect it.',
      'Swami Vivekananda said that brahmacharya is the foundation of all spiritual power. When an urge arises, it is your vital energy seeking an outlet. Channel it: do 20 push-ups, chant "Om Namah Shivaya" 108 times, or step outside and walk briskly. Physical movement transforms the energy.',
      'The ancient rishis knew this battle well. They prescribed cold water, physical exertion, and mantra repetition as immediate remedies. Try splashing cold water on your face and wrists right now. Then recite the Gayatri Mantra three times. The urge will weaken.',
    ],
    closers: [
      'You reached out instead of giving in — that is already a win. Stay strong.',
      'Remember why you started this journey. That reason is stronger than any urge.',
      'This moment of resistance is building your spiritual muscle. You are growing.',
    ],
  },
  relapse: {
    openers: [
      'I am glad you came here. It takes real courage to face this moment.',
      'A stumble on the path does not erase the path.',
      'The fact that you feel this and seek guidance shows your spirit is still strong.',
    ],
    body: [
      'In the Ramayana, even Hanuman — the greatest devotee — faced moments of doubt. What matters is not the fall, but the rising. Self-compassion is not weakness; it is the fuel for genuine transformation. Forgive yourself completely, right now, in this moment.',
      'The Bhagavad Gita teaches: "Never was there a time when I did not exist, nor you, nor all these beings; nor will there be any time when we will cease to exist." Your true Self — the Atman — has never been tainted. Only the body and mind stumbled. Your essence remains pure.',
      'Every saint has a past, and every sinner has a future. This is not the end of your journey — it is a deeper beginning. Reset with intention, not with shame. Write down one thing you will do differently tomorrow, and commit to it.',
    ],
    closers: [
      'Rise again. The path is still yours.',
      'Your streak may reset, but your wisdom does not. You are wiser now.',
      'Come back to your practice with renewed resolve. I believe in you.',
    ],
  },
  meditation: {
    openers: [
      'Meditation is the greatest gift you can give yourself.',
      'You are asking about the very heart of spiritual practice.',
      'The ancient sages called meditation the direct path to liberation.',
    ],
    body: [
      'For beginners, start with just 5 minutes of focused breathing. Sit comfortably, close your eyes, and observe your breath without controlling it. When thoughts arise — and they will — simply notice them and return to the breath. This simple act, done daily, rewires the mind over weeks.',
      'The Yoga Sutras of Patanjali describe dharana (concentration), dhyana (meditation), and samadhi (absorption) as progressive stages. Begin with trataka — gazing softly at a candle flame or the Om symbol for 5 minutes. This trains the mind to hold a single point of focus, which is the foundation of all meditation.',
      'For brahmacharya practitioners, the Ajapa Japa technique is especially powerful: with each inhale, mentally hear "So," and with each exhale, hear "Ham." This means "I am That" — connecting you to your divine nature. Practice for 10–20 minutes daily, ideally at sunrise.',
    ],
    closers: [
      'Even 5 minutes of sincere practice daily will transform you over months.',
      'Consistency matters more than duration. Start small, stay steady.',
      'The mind that meditates becomes the master of the senses.',
    ],
  },
  motivation: {
    openers: [
      'Your desire for motivation is itself a spark of the divine.',
      'Let me share what the great masters have said about inner fire.',
      'Motivation is not something you find — it is something you cultivate.',
    ],
    body: [
      'Swami Vivekananda declared: "Arise, awake, and stop not till the goal is reached." These words were not mere poetry — they were a battle cry for the soul. Write this on a piece of paper and place it where you will see it every morning. Let it be the first thing that enters your mind.',
      'The Bhagavad Gita\'s core teaching on motivation is nishkama karma — action without attachment to results. When you practice brahmacharya not for a streak number, but as an offering to your highest Self, the motivation becomes inexhaustible. Shift your "why" from external reward to internal devotion.',
      'Consider the story of Nachiketa in the Katha Upanishad — a young boy who sat at the gates of Death itself for three days, unwavering in his quest for truth. His motivation came from an unshakeable conviction that truth was worth any sacrifice. What is your deepest conviction? Let that be your fuel.',
    ],
    closers: [
      'You already have everything you need within you. Trust that.',
      'The fact that you seek motivation means the fire is still burning. Fan it.',
      'One day at a time. One breath at a time. That is enough.',
    ],
  },
  streak: {
    openers: [
      'Your streak is a testament to your inner strength.',
      'Every day you maintain your practice is a sacred offering.',
      'Numbers on a calendar reflect the battles you have won within.',
    ],
    body: [
      'The ancient texts speak of tapas — the heat generated by disciplined practice. Each day of brahmacharya adds to your tapas, building a reservoir of spiritual energy that manifests as clarity, creativity, and calm. Your streak is not just a number; it is accumulated power.',
      'In yogic tradition, it is said that 40 days of consistent practice creates a new habit, 90 days establishes it in your personality, and 120 days makes it who you are. Wherever you are in that journey, you are building something real and lasting.',
      'Do not let the streak become a source of anxiety. The Gita warns against attachment even to good outcomes. Practice for the practice itself. If you have a long streak, celebrate it quietly. If it is short, treat each day as day one — fresh, clean, full of possibility.',
    ],
    closers: [
      'Keep going. The path gets clearer with every step.',
      'Your consistency is your greatest spiritual asset right now.',
      'Today\'s discipline is tomorrow\'s freedom.',
    ],
  },
  anxiety: {
    openers: [
      'Anxiety is the mind\'s way of caring too much about the future.',
      'I hear the tension in your words. Let us work through this together.',
      'The ancient masters understood anxiety deeply — and they left us powerful tools.',
    ],
    body: [
      'The Bhagavad Gita addresses anxiety directly: "Let right deeds be thy motive, not the fruit which comes from them." Anxiety arises when we are attached to outcomes. Practice releasing the result — focus only on what you can do right now, in this moment. The present moment is always manageable.',
      'Pranayama is the most immediate remedy for anxiety. Try Nadi Shodhana (alternate nostril breathing): close your right nostril with your thumb, inhale through the left for 4 counts, hold for 4, exhale through the right for 4. Repeat 10 times. This directly calms the nervous system within minutes.',
      'The Mahamrityunjaya Mantra — "Om Tryambakam Yajamahe..." — was specifically given for protection from fear and anxiety. Chant it 11 times, slowly, feeling each syllable. The vibration of this mantra has a measurable calming effect on the mind and body.',
    ],
    closers: [
      'Breathe. This moment is safe. You are safe.',
      'Anxiety is a visitor, not a resident. It will pass.',
      'You are stronger than your fears. The practice proves it every day.',
    ],
  },
  loneliness: {
    openers: [
      'Loneliness on the spiritual path is one of the most common — and most misunderstood — experiences.',
      'I am here with you. You are not as alone as you feel.',
      'The feeling of loneliness often precedes a deep inner breakthrough.',
    ],
    body: [
      'Sri Ramakrishna taught that the Divine is the only companion who never leaves. In meditation, you can access a presence that is always there — call it God, Atman, or simply Awareness. This is not a metaphor; it is a direct experience available to you right now. Sit quietly, close your eyes, and ask: "Who is aware of this loneliness?" Rest in that awareness.',
      'The Upanishads describe the Atman as "ekam eva advitiyam" — one without a second. At the deepest level, you are never separate from anything. Loneliness is the ego\'s illusion of separation. Meditation, mantra, and service to others are the three great remedies that dissolve this illusion.',
      'Practically speaking, loneliness on this path can be eased by finding community — even online groups of brahmacharya practitioners. Sharing your journey with others who understand creates a powerful sense of belonging. Also consider: loneliness can be transformed into solitude, which is the soil in which wisdom grows.',
    ],
    closers: [
      'You reached out today. That is connection. That matters.',
      'The Divine is closer to you than your own breath.',
      'Solitude, embraced with intention, becomes your greatest teacher.',
    ],
  },
  anger: {
    openers: [
      'Anger is one of the most powerful energies — and one of the most transformable.',
      'The Gita names anger as one of the three gates to self-destruction. Let us work with it wisely.',
      'Your awareness of anger is the first step to mastering it.',
    ],
    body: [
      'The Bhagavad Gita teaches: "From anger comes delusion; from delusion, loss of memory; from loss of memory, destruction of discrimination; from destruction of discrimination, one perishes." Anger is not the enemy — unconscious anger is. The moment you notice anger, you have already stepped back from it.',
      'The ancient remedy for anger is called "pratipaksha bhavana" — cultivating the opposite feeling. When anger arises, consciously generate compassion for the person or situation that triggered it. Ask: "What pain or fear is behind this anger?" This does not mean suppressing anger — it means transforming it.',
      'Physical release is also essential. Vigorous exercise, cold showers, or even shouting into a pillow can discharge the physical energy of anger safely. Then, once the body is calm, use mantra — "Om Shanti Shanti Shanti" — to restore inner peace. Anger and brahmacharya are deeply connected: unresolved anger often triggers urges.',
    ],
    closers: [
      'Mastering anger is mastering one of the greatest obstacles on the path.',
      'The energy of anger, transformed, becomes fierce determination.',
      'Be patient with yourself. This is deep work.',
    ],
  },
  sleep: {
    openers: [
      'Quality sleep is a pillar of brahmacharya that is often overlooked.',
      'The ancient texts gave great importance to sleep as a time of restoration and integration.',
      'Let us talk about how to make your sleep a part of your spiritual practice.',
    ],
    body: [
      'Ayurveda recommends sleeping before 10 PM and waking before sunrise (brahma muhurta — approximately 4:30–6 AM). This aligns your body with natural rhythms and is said to dramatically increase mental clarity and spiritual receptivity. Even shifting your sleep time 30 minutes earlier can make a noticeable difference.',
      'Before sleep, practice yoga nidra or a simple body scan: lie down, close your eyes, and slowly bring awareness to each part of your body from feet to head, consciously relaxing each area. This practice not only improves sleep quality but also reduces the likelihood of disturbing dreams that can challenge brahmacharya.',
      'Avoid screens for at least 30 minutes before bed. Instead, read from a spiritual text — even one page of the Bhagavad Gita or a biography of a saint. This fills the subconscious mind with positive impressions (samskaras) that support your practice during sleep.',
    ],
    closers: [
      'Good sleep is not laziness — it is sacred restoration.',
      'The mind that rests well meditates well and resists temptation well.',
      'Tonight, try the body scan practice. Notice the difference tomorrow.',
    ],
  },
  focus: {
    openers: [
      'Focus is the currency of spiritual progress.',
      'The ability to concentrate is the foundation of all achievement — inner and outer.',
      'Patanjali placed dharana (concentration) at the heart of the yogic path.',
    ],
    body: [
      'Trataka — the practice of steady gazing — is the most direct method for building focus. Light a candle, place it at eye level about 2 feet away, and gaze at the flame without blinking for as long as comfortable (start with 1–2 minutes). When your eyes water, close them and visualize the flame internally. This trains the mind to hold a single point of attention.',
      'The Pomodoro technique has an ancient parallel in yogic practice: work in focused bursts of 25–45 minutes, then rest for 5–10 minutes. During the rest, do not check your phone — instead, close your eyes and breathe. This rhythm of intense focus followed by conscious rest builds concentration far more effectively than grinding for hours.',
      'Diet and brahmacharya directly affect focus. The ancient texts are clear: a sattvic diet (fresh fruits, vegetables, whole grains, dairy), regular sleep, and conservation of vital energy all contribute to a sharp, clear mind. Your brahmacharya practice is itself a focus-building practice.',
    ],
    closers: [
      'A focused mind is an unstoppable mind. You are building that.',
      'Start with 5 minutes of trataka daily. The results will surprise you.',
      'Every time you resist distraction, you strengthen your focus muscle.',
    ],
  },
  mantra: {
    openers: [
      'Mantras are among the most powerful tools on the spiritual path.',
      'The science of mantra is vast and profound. Let me share what is most relevant for you.',
      'Sound is the original creative force — mantra harnesses that force.',
    ],
    body: [
      'For brahmacharya practitioners, three mantras are especially recommended: (1) "Om Namah Shivaya" — for purification and transformation of energy; (2) "Om Brahmacharya Namaha" — specifically for strengthening the vow of celibacy; (3) "Gayatri Mantra" — for mental clarity and spiritual illumination. Choose one and practice it daily for 40 days.',
      'The power of mantra comes from repetition (japa). Use a mala (108-bead rosary) to count repetitions. 108 repetitions of any mantra, done with full attention and feeling, creates a powerful shift in consciousness. Morning practice, before the mind is filled with the day\'s concerns, is most effective.',
      'Mantra works on multiple levels simultaneously: the sound vibration affects the nervous system directly; the meaning fills the mind with positive content; and the act of repetition trains concentration. Even if you do not understand Sanskrit, the vibration of the sounds carries its own intelligence.',
    ],
    closers: [
      'Choose one mantra and commit to it for 40 days. The transformation will be real.',
      'Mantra is a conversation with the Divine. Speak it with love.',
      'Even 5 minutes of sincere japa daily will change your inner landscape.',
    ],
  },
  diet: {
    openers: [
      'What we eat profoundly shapes our mind, energy, and spiritual practice.',
      'Ayurveda and yoga both emphasize that diet is the foundation of brahmacharya.',
      'The ancient texts are surprisingly specific about diet for spiritual practitioners.',
    ],
    body: [
      'A sattvic diet — fresh, light, and pure — is the foundation. This means: fresh fruits and vegetables, whole grains, legumes, nuts, seeds, and dairy (if you consume it). Avoid rajasic foods (spicy, stimulating, heavily processed) and tamasic foods (stale, heavy, intoxicating). The mind literally becomes what it eats.',
      'Specific foods that support brahmacharya: milk (especially warm milk with turmeric and ashwagandha before bed), almonds soaked overnight, ghee in moderation, fresh fruits especially bananas and pomegranates, and cooling foods like cucumber and coconut. Foods to minimize: onions, garlic, meat, eggs, and excessive spices — these are considered rajasic and can stimulate the senses.',
      'Intermittent fasting or eating only two meals a day (as many yogis practice) reduces the digestive burden and redirects energy upward. Even simply eating your last meal before sunset can have a noticeable effect on your energy levels and mental clarity the next morning.',
    ],
    closers: [
      'Small dietary changes, sustained over weeks, create profound shifts.',
      'Eat to nourish your practice, not just your body.',
      'The yogi\'s kitchen is as sacred as the meditation room.',
    ],
  },
  exercise: {
    openers: [
      'Physical practice and spiritual practice are not separate — they are one.',
      'The body is the temple of the soul. Caring for it is a sacred act.',
      'Movement is one of the most powerful tools for managing energy on this path.',
    ],
    body: [
      'Surya Namaskar (Sun Salutation) is the single most recommended practice for brahmacharya practitioners. 12 rounds daily — ideally at sunrise — builds physical strength, flexibility, and vital energy simultaneously. It also has a direct effect on hormonal balance. Start with 3 rounds and build up over weeks.',
      'Cold showers (or ending your shower with cold water) are a time-tested practice among brahmacharya practitioners worldwide. The cold water activates the sympathetic nervous system, builds willpower, and has a direct cooling effect on sexual energy. Start with 30 seconds of cold at the end of your shower and gradually increase.',
      'Vigorous aerobic exercise — running, swimming, cycling — is excellent for channeling excess energy. The ancient texts speak of "sublimation" — transforming lower energies into higher ones. Exercise is one of the most effective sublimation practices available. Aim for 30–45 minutes of vigorous movement at least 5 days a week.',
    ],
    closers: [
      'A strong body supports a strong practice. Invest in both.',
      'Start with Surya Namaskar tomorrow morning. Even 3 rounds will shift your energy.',
      'Movement is medicine for the restless mind.',
    ],
  },
  purpose: {
    openers: [
      'The question of purpose is the most important question a human being can ask.',
      'Dharma — your sacred purpose — is the compass that makes brahmacharya meaningful.',
      'When you know your "why," the "how" becomes clear.',
    ],
    body: [
      'The Bhagavad Gita\'s central teaching is about dharma — your unique role and purpose in this world. Krishna tells Arjuna: "It is better to perform one\'s own dharma imperfectly than to perform another\'s dharma perfectly." Your brahmacharya practice is most powerful when it is in service of something larger than yourself — a creative vision, a mission to help others, a spiritual goal.',
      'Ask yourself: "If I had unlimited energy, clarity, and courage — what would I create or contribute?" That answer points toward your dharma. Brahmacharya is not an end in itself; it is a means of accumulating the vital energy (ojas) needed to fulfill your highest purpose. Let your purpose pull you forward.',
      'The ancient concept of "ojas" — the refined essence of vital energy — is said to be the fuel for genius, creativity, and spiritual realization. Every day of brahmacharya builds your ojas. When you have a clear purpose, you naturally want to protect and build this energy, because you know what it is for.',
    ],
    closers: [
      'Your purpose is already within you. Brahmacharya helps you hear it more clearly.',
      'Live for something greater than yourself, and the path becomes effortless.',
      'What will you create with the energy you are conserving?',
    ],
  },
  gratitude: {
    openers: [
      'Gratitude is one of the highest spiritual practices — and one of the most underrated.',
      'The heart that is grateful is the heart that is open to grace.',
      'Gratitude transforms what we have into enough.',
    ],
    body: [
      'The Vedic tradition begins every day with gratitude — to the sun, to the earth, to the teachers, to the Divine. This is not mere ritual; it is a recognition that we exist within a web of grace. When you wake tomorrow, before reaching for your phone, take 60 seconds to feel genuine gratitude for three specific things. This simple practice rewires the brain toward positivity over weeks.',
      'Gratitude and brahmacharya are deeply connected. When you are grateful for your body, your energy, your life — you naturally want to honor and protect them. Resentment, boredom, and ingratitude are among the most common triggers for breaking brahmacharya. Gratitude is a shield.',
      'The Bhagavad Gita speaks of "daivi sampat" — divine qualities — which include contentment (santosha) and gratitude. These qualities are not passive; they are active forces that attract more of what is good. A grateful practitioner progresses faster than a resentful one, even if the resentful one is more disciplined.',
    ],
    closers: [
      'Tonight, write down three things you are genuinely grateful for. Feel them.',
      'Gratitude is the fastest path from where you are to where you want to be.',
      'Thank yourself for showing up on this path today.',
    ],
  },
  fear: {
    openers: [
      'Fear is one of the most honest emotions — it shows us where we need to grow.',
      'The Gita addresses fear directly and powerfully. Let us explore it together.',
      'Courage is not the absence of fear — it is action in the presence of fear.',
    ],
    body: [
      'The Bhagavad Gita opens with Arjuna paralyzed by fear. Krishna\'s entire teaching is a response to that fear. The core message: "The soul is eternal, indestructible, and beyond all harm." When you know your true nature — the Atman — fear loses its grip. Meditation on the eternal Self is the deepest remedy for fear.',
      'Practically, fear is often a signal that something important is at stake. Ask: "What specifically am I afraid of?" Name it precisely. Vague fear is paralyzing; named fear is workable. Once named, ask: "What is the worst realistic outcome?" Then: "Could I handle that?" Usually, the answer is yes — and that realization dissolves much of the fear.',
      'The Durga Mantra — "Om Dum Durgayai Namah" — is specifically for overcoming fear and accessing inner courage. Chant it 108 times when fear arises. Durga represents the fierce, protective aspect of the Divine that destroys all obstacles, including the obstacle of fear itself.',
    ],
    closers: [
      'Fear is a doorway. Walk through it.',
      'You are braver than you know. Your practice proves it.',
      'The Divine is with you in every fearful moment. You are never alone.',
    ],
  },
  discipline: {
    openers: [
      'Discipline is the bridge between your goals and your reality.',
      'Tapas — disciplined austerity — is one of the niyamas of yoga. It is sacred.',
      'The question of discipline is at the heart of the brahmacharya path.',
    ],
    body: [
      'The Yoga Sutras teach that tapas (discipline), svadhyaya (self-study), and ishvara pranidhana (surrender to the Divine) are the three pillars of kriya yoga — the yoga of action. Discipline without self-reflection becomes rigid; self-reflection without discipline becomes self-indulgent. The two must work together.',
      'Discipline is built through small, consistent actions — not heroic efforts. The ancient concept of "abhyasa" (regular practice) emphasizes that it is the regularity, not the intensity, that creates transformation. Commit to one small practice — 5 minutes of meditation, 3 rounds of Surya Namaskar, one page of scripture — and do it every single day without exception.',
      'When discipline breaks down, it is usually because of one of three things: unclear purpose (you have forgotten why you are doing this), unrealistic expectations (you set the bar too high and failed), or lack of environment design (your surroundings make the wrong choice easy). Address the root cause, not just the symptom.',
    ],
    closers: [
      'Discipline is self-love in action. You are worth the effort.',
      'Start small. Stay consistent. The results will astonish you.',
      'Every act of discipline is a vote for the person you are becoming.',
    ],
  },
  brahmacharya: {
    openers: [
      'Brahmacharya — the path of sacred energy conservation — is one of the most powerful practices in all of yoga.',
      'You are asking about the very foundation of spiritual power.',
      'The ancient masters considered brahmacharya the master key to all other spiritual attainments.',
    ],
    body: [
      'Brahmacharya literally means "walking in Brahman" — living in alignment with the Divine. It is not merely celibacy; it is a complete orientation of life toward the highest. Swami Sivananda wrote: "Brahmacharya is the master-key to open the realms of Elysian bliss. The Yogi who has preserved his vital force has great luster in his eyes, great strength in his voice, and great power in his personality."',
      'The benefits of brahmacharya described in the ancient texts are remarkable: increased ojas (vital essence) which manifests as physical vitality, mental clarity, emotional stability, creative power, and spiritual magnetism. Modern research on the benefits of sexual energy conservation aligns surprisingly well with these ancient descriptions.',
      'The four pillars of brahmacharya practice are: (1) Ahara — sattvic diet; (2) Vihara — wholesome environment and company; (3) Achara — disciplined daily routine; (4) Vichara — right thinking and philosophical study. Neglecting any one of these weakens the others. Which pillar needs the most attention in your life right now?',
    ],
    closers: [
      'You are walking one of the most ancient and powerful paths known to humanity.',
      'Every day of practice is building something extraordinary within you.',
      'The energy you conserve today is the wisdom you will express tomorrow.',
    ],
  },
  general: {
    openers: [
      'That is a meaningful question, dear seeker.',
      'Let me reflect on what the ancient wisdom says about this.',
      'I am glad you brought this to me.',
    ],
    body: [
      'The Bhagavad Gita teaches us that every experience — pleasant or painful — is an opportunity for growth. Whatever you are facing right now, approach it with the question: "What is this teaching me?" This shift from victim to student transforms every challenge into a stepping stone.',
      'Swami Vivekananda\'s teaching is relevant here: "The greatest religion is to be true to your own nature. Have faith in yourselves." Whatever your specific situation, the answer ultimately lies within you. The guru can point the way, but you must walk the path.',
      'The Upanishads remind us: "Tat tvam asi" — Thou art That. You are not separate from the Divine intelligence that created this universe. Whatever challenge you face, you have access to infinite wisdom and strength. Sit quietly, breathe deeply, and ask your inner Self for guidance. The answer will come.',
    ],
    closers: [
      'Trust the process. Trust yourself. Trust the path.',
      'You are exactly where you need to be on this journey.',
      'Keep asking questions. The seeking itself is sacred.',
    ],
  },
};

function detectTopic(input: string, history: ConversationMessage[]): TopicKey {
  const text = input.toLowerCase();

  // Greeting detection
  if (/^(hi|hello|hey|namaste|greetings|good morning|good evening|good afternoon|howdy|sup)\b/.test(text)) {
    return 'greeting';
  }

  // Topic keyword matching
  const topicKeywords: Array<{ topic: TopicKey; keywords: string[] }> = [
    { topic: 'urge', keywords: ['urge', 'craving', 'temptation', 'desire', 'want to give in', 'struggling right now', 'feeling it', 'hard right now', 'about to relapse', 'can\'t resist'] },
    { topic: 'relapse', keywords: ['relapsed', 'failed', 'broke', 'gave in', 'messed up', 'slipped', 'fell', 'reset', 'starting over', 'failed again', 'i failed'] },
    { topic: 'meditation', keywords: ['meditat', 'mindful', 'focus', 'concentrate', 'sit still', 'quiet mind', 'calm mind', 'dhyana', 'samadhi', 'pranayama', 'breathe', 'breathing'] },
    { topic: 'motivation', keywords: ['motivat', 'inspire', 'give up', 'why bother', 'what\'s the point', 'keep going', 'can\'t do this', 'losing hope', 'discouraged', 'unmotivated'] },
    { topic: 'streak', keywords: ['streak', 'days', 'count', 'progress', 'how long', 'record', 'milestone', 'achievement'] },
    { topic: 'anxiety', keywords: ['anxious', 'anxiety', 'worried', 'worry', 'nervous', 'panic', 'stress', 'stressed', 'overwhelm', 'tense', 'restless'] },
    { topic: 'loneliness', keywords: ['lonely', 'alone', 'isolated', 'no one', 'nobody', 'solitude', 'miss', 'connection', 'disconnected'] },
    { topic: 'anger', keywords: ['angry', 'anger', 'rage', 'furious', 'frustrated', 'irritated', 'annoyed', 'mad', 'resentment', 'bitter'] },
    { topic: 'sleep', keywords: ['sleep', 'insomnia', 'tired', 'exhausted', 'rest', 'dream', 'nighttime', 'bedtime', 'wake up', 'morning'] },
    { topic: 'focus', keywords: ['focus', 'distract', 'concentrate', 'attention', 'procrastinat', 'productive', 'study', 'work', 'clarity'] },
    { topic: 'mantra', keywords: ['mantra', 'chant', 'japa', 'om', 'prayer', 'recite', 'sacred sound', 'gayatri', 'shiva', 'hanuman'] },
    { topic: 'diet', keywords: ['diet', 'food', 'eat', 'nutrition', 'sattvic', 'vegetarian', 'fasting', 'ayurveda', 'what to eat'] },
    { topic: 'exercise', keywords: ['exercise', 'workout', 'yoga', 'surya namaskar', 'physical', 'body', 'cold shower', 'run', 'sport', 'fitness'] },
    { topic: 'purpose', keywords: ['purpose', 'meaning', 'why', 'dharma', 'goal', 'mission', 'life purpose', 'what am i doing', 'direction', 'calling'] },
    { topic: 'gratitude', keywords: ['grateful', 'gratitude', 'thankful', 'thank', 'bless', 'appreciate', 'appreciation'] },
    { topic: 'fear', keywords: ['fear', 'afraid', 'scared', 'terrified', 'phobia', 'dread', 'courage', 'brave'] },
    { topic: 'discipline', keywords: ['disciplin', 'habit', 'routine', 'consistent', 'consistency', 'willpower', 'self-control', 'control', 'tapas'] },
    { topic: 'brahmacharya', keywords: ['brahmacharya', 'celibacy', 'nofap', 'semen', 'ojas', 'vital energy', 'conservation', 'abstinence', 'chastity'] },
    { topic: 'meditation', keywords: ['peace', 'inner peace', 'calm', 'stillness', 'silence', 'quiet'] },
  ];

  for (const { topic, keywords } of topicKeywords) {
    if (keywords.some((kw) => text.includes(kw))) {
      return topic;
    }
  }

  // Context-based fallback: if previous guru message was about a topic, continue it
  if (history.length > 0) {
    const lastGuruMsg = [...history].reverse().find((m) => m.role === 'guru');
    if (lastGuruMsg) {
      const lastText = lastGuruMsg.content.toLowerCase();
      if (lastText.includes('urge') || lastText.includes('temptation')) return 'urge';
      if (lastText.includes('meditat')) return 'meditation';
      if (lastText.includes('brahmacharya')) return 'brahmacharya';
    }
  }

  return 'general';
}

function pickRandom<T>(arr: T[], seed?: number): T {
  const idx = seed !== undefined
    ? Math.abs(seed) % arr.length
    : Math.floor(Math.random() * arr.length);
  return arr[idx];
}

function generateContextualResponse(
  userInput: string,
  history: ConversationMessage[],
  recommendations: string[]
): string {
  const topic = detectTopic(userInput, history);
  const responses = topicResponses[topic];

  // Use history length as a seed variation so consecutive messages differ
  const seed = history.length;

  const opener = pickRandom(responses.openers, seed % responses.openers.length);
  const body = pickRandom(responses.body, (seed + 1) % responses.body.length);
  const closer = pickRandom(responses.closers, (seed + 2) % responses.closers.length);

  // Add a follow-up question to keep conversation going (vary by turn)
  const followUps = [
    '\n\nWhat aspect of this resonates most with you?',
    '\n\nIs there a specific part of this you would like to explore further?',
    '\n\nHow does this land with you?',
    '\n\nWhat feels most relevant to where you are right now?',
    '',
    '',
  ];
  const followUp = history.length > 0 ? pickRandom(followUps, seed % followUps.length) : '';

  return `${opener}\n\n${body}\n\n${closer}${followUp}`;
}

export function useMotivationForRelapse() {
  const { actor } = useActor();

  const motivationMutation = useMutation<string, Error, string>({
    mutationFn: async (reason: string) => {
      if (!actor) throw new Error('Actor not initialized');
      return await actor.getMotivationForRelapse(reason);
    },
  });

  return {
    getMotivation: motivationMutation.mutateAsync,
    motivation: motivationMutation.data,
    isLoading: motivationMutation.isPending,
    isError: motivationMutation.isError,
    reset: motivationMutation.reset,
  };
}

export function useUrgeCopingStrategy() {
  const { actor } = useActor();

  const strategyMutation = useMutation<string, Error, string>({
    mutationFn: async (trigger: string) => {
      if (!actor) throw new Error('Actor not initialized');
      return await actor.getUrgeCopingStrategy(trigger);
    },
  });

  return {
    getStrategy: strategyMutation.mutateAsync,
    strategy: strategyMutation.data,
    isLoading: strategyMutation.isPending,
    isError: strategyMutation.isError,
    reset: strategyMutation.reset,
  };
}
