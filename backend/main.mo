import Map "mo:core/Map";
import Runtime "mo:core/Runtime";
import Time "mo:core/Time";
import Principal "mo:core/Principal";
import List "mo:core/List";
import Text "mo:core/Text";
import Nat "mo:core/Nat";
import Migration "migration";

(with migration = Migration.run)
actor {
  type Progress = {
    streakDays : Nat;
    lastReset : Time.Time;
    totalDays : Nat;
  };

  type Quote = {
    author : Text;
    quoteText : Text;
  };

  type Mantra = {
    name : Text;
    sanskrit : Text;
    transliteration : Text;
    meaning : Text;
    benefits : Text;
    category : Text;
  };

  type Story = {
    title : Text;
    source : Text;
    content : Text;
    themes : [Text];
    lesson : Text;
  };

  type Guidance = {
    message : Text;
    recommendations : [Text];
    personalized : Bool;
  };

  type RelapseResponse = {
    reason : Text;
    motivationalMessage : Text;
  };

  type UrgeCopingStrategy = {
    trigger : Text;
    strategy : Text;
  };

  let progressMap = Map.empty<Principal, Progress>();

  let relapseResponses : [RelapseResponse] = [
    {
      reason = "stress";
      motivationalMessage = "Stress is a common challenge on the path of brahmacharya. Remember to breathe deeply, focus on your goals, and let go of temporary urges. You are stronger than any difficulty.";
    },
    {
      reason = "boredom";
      motivationalMessage = "Boredom can lead to negative habits. Engage in meaningful activities, practice mindfulness, and use this time for self-improvement. Every challenge is an opportunity for growth.";
    },
    {
      reason = "loneliness";
      motivationalMessage = "Loneliness is a part of the human experience. Connect with your inner self, meditate, and reach out to supportive communities. Remember, you are never truly alone.";
    },
    {
      reason = "anxiety";
      motivationalMessage = "Anxiety is a sign that you care deeply about your journey. Channel that energy into positive activities, practice self-compassion, and trust the process. You are making progress every day.";
    },
  ];

  let urgeCopingStrategies : [UrgeCopingStrategy] = [
    {
      trigger = "sexual desire";
      strategy = "Redirect your energy towards creative pursuits or physical exercise. Practice mindfulness, deep breathing, and remind yourself of the benefits of brahmacharya.";
    },
    {
      trigger = "emotional distress";
      strategy = "Acknowledge your feelings without judgment. Engage in calming activities like meditation, journaling, or talking to a trusted friend. Emotional balance is key to success.";
    },
    {
      trigger = "idle time";
      strategy = "Fill your free time with productive and meaningful activities. Pursue hobbies, learn new skills, and practice self-care. Idle time can be transformed into growth time.";
    },
    {
      trigger = "negative thoughts";
      strategy = "Challenge negative thoughts with positive affirmations and self-reflection. Focus on your accomplishments and the progress you have made. You have the power to change your mindset.";
    },
  ];

  let quotes : [Quote] = [
    {
      author = "Bhagavad Gita";
      quoteText = "Perform your obligatory duty, because action is indeed better than inaction.";
    },
    {
      author = "Swami Vivekananda";
      quoteText = "Strength is life, weakness is death. Expansion is life, contraction is death.";
    },
    {
      author = "Patanjali";
      quoteText = "Yoga is the suppression of the activities of the mind.";
    },
    {
      author = "Adi Shankaracharya";
      quoteText = "Brahmacharya is the foundation upon which the superstructure of Atmic knowledge can be built.";
    },
    {
      author = "Bhagavad Gita";
      quoteText = "There is neither this world nor the world beyond, nor happiness for the one who doubts.";
    },
    {
      author = "Swami Sivananda";
      quoteText = "Practice of celibacy leads to immortality.";
    },
    {
      author = "Sri Ramakrishna";
      quoteText = "As long as there is breath in the body, there is hope for realization.";
    },
    {
      author = "Yogananda";
      quoteText = "When the mind is calm, how quickly, how smoothly, how beautifully you will perceive everything.";
    },
    {
      author = "Vivekananda";
      quoteText = "The greatest help to spiritual life is meditation.";
    },
    {
      author = "Osho";
      quoteText = "Meditation is the only magic in the world and the only miracle.";
    },
    {
      author = "Eknath Easwaran";
      quoteText = "With steady meditation, practice becomes your best friend in spiritual growth.";
    },
    {
      author = "Yoga Sutras";
      quoteText = "Regular practice becomes firmly grounded when well attended to for a long time.";
    },
    {
      author = "Mahabharata";
      quoteText = "Those who conquer themselves are more praise-worthy than those who conquer thousands of men in battle.";
    },
    {
      author = "Sri Aurobindo";
      quoteText = "True strength is within – in calmness, clarity, and concentrated aspiration.";
    },
    {
      author = "Dalai Lama";
      quoteText = "Happiness is not something ready-made. It comes from your own actions.";
    },
    {
      author = "Buddha";
      quoteText = "Peace comes from within. Do not seek it without.";
    },
    {
      author = "Deepak Chopra";
      quoteText = "Meditation makes the entire nervous system go into a field of coherence.";
    },
    {
      author = "Amma";
      quoteText = "True love is selfless. It arises from a deep sense of unity.";
    },
    {
      author = "Paramahansa Yogananda";
      quoteText = "Be faithful in persistent, regular practice – it will unfailing lead to success.";
    },
    {
      author = "Rumi";
      quoteText = "The wound is the place where the light enters you.";
    },
    {
      author = "Jiddu Krishnamurti";
      quoteText = "The ability to observe without evaluating is the highest form of intelligence.";
    },
    {
      author = "Sadhguru";
      quoteText = "Spirituality is not about looking up or down – it is about looking deeper.";
    },
    {
      author = "Thich Nhat Hanh";
      quoteText = "Mindfulness means being fully aware of the present moment.";
    },
    {
      author = "Maharishi Mahesh Yogi";
      quoteText = "Meditation brings a deep state of restful alertness.";
    },
    {
      author = "Lao Tzu";
      quoteText = "Mastering others is strength. Mastering yourself is true power.";
    },
  ];

  let mantras : [Mantra] = [
    {
      name = "Gayatri Mantra";
      sanskrit = "ॐ भूर्भुवः स्वः | तत्सवितुर्वरेण्यं | भर्गो देवस्य धीमहि | धियो यो नः प्रचोदयात् ||";
      transliteration = "Om Bhur Bhuvah Swaha, Tat Savitur Varenyam, Bhargo Devasya Dhīmahi, Dhiyo Yo Nah Prachodayāt";
      meaning = "We meditate upon the spiritual effulgence of that adorable Supreme Divine Reality.";
      benefits = "Calms the mind, improves focus, and removes negativity";
      category = "calming";
    },
    {
      name = "Mahamrityunjaya Mantra";
      sanskrit = "ॐ त्र्यंबकं यजामहे सुगन्धिं पुष्टिवर्धनम् | उर्वारुकमिव बंधनान मृत्योर मूक्षीय मामृतात् ||";
      transliteration = "Om Tryambakam Yajamahe Sugandhim Pushtivardhanam, Urvarukamiva Bandhanan Mrityor Mukshiya Maamritat";
      meaning = "We worship the three-eyed One (Lord Shiva) who permeates and nourishes all like a fragrance.";
      benefits = "Gives strength, protection from negative influences";
      category = "inspiring";
    },
    {
      name = "Shanti Mantra";
      sanskrit = "ॐ सह नाववतु | सह नौ भुनक्तु | सह वीर्यं करवावहै | तेजस्विनावधीतमस्तु | मा विद्विषावहै | ॐ शान्तिः शान्तिः शान्तिः";
      transliteration = "Om Sahana Vavatu, Sahanau Bhunaktu, Saha Viryam Karavavahai, Tejasvi Navadhitamastu, Ma Vidvishavahai, Om Shanti Shanti Shanti";
      meaning = "May we be protected, together may we be nourished, may we work together with energy, may our study be enlightening, let there be no hostility.";
      benefits = "Promotes peace, harmony, and collective wellbeing";
      category = "calming";
    },
    {
      name = "Ganesh Mantra";
      sanskrit = "ॐ गं गणपतये नमः";
      transliteration = "Om Gam Ganapataye Namaha";
      meaning = "Salutations to Lord Ganesha, the remover of obstacles.";
      benefits = "Removes obstacles, improves focus and concentration";
      category = "inspiring";
    },
    {
      name = "Dhanvantri Mantra";
      sanskrit = "ॐ नमो भगवते वासुदेवाय धन्वंतरये अमृत कलश हस्ताय सर्वमाय विनाशाय त्रैलोक्य नाथाय श्री महाविष्णवे नमः";
      transliteration = "Om Namo Bhagavate Vasudevaya Dhanvantaraye Amrita Kalasha Hastaaya Sarvamaya Vinashaaya Trailokya Naathaya Sri Mahavishnave Namaha";
      meaning = "Salutations to Lord Dhanvantri, the celestial doctor, destroyer of all diseases.";
      benefits = "Promotes healing, rejuvenates body and mind";
      category = "health";
    },
    {
      name = "Navagraha Mantra";
      sanskrit = "ॐ सूर्याय नमः, चंद्राय नमः, बुधाय नमः, गुरुवे नमः, शुक्राय नमः, शनिचराय नमः, राहवे नमः, केतुवे नमः |";
      transliteration = "Om Suryaaya Namaha, Chandraaya Namaha, Budhaaya Namaha, Guruve Namaha, Shukraaya Namaha, Shani Charaaya Namaha, Rahave Namaha, Ketuve Namaha";
      meaning = "Salutations to the nine cosmic influences represented by the planets.";
      benefits = "Balances energies and brings stability";
      category = "astrological";
    },
    {
      name = "Brahmacharya Mantra";
      sanskrit = "ॐ ब्रह्मचर्यम् अनुष्ठिता, सत्यम् वद, तपस्वी भव, ध्यानं अनुष्ठिता";
      transliteration = "Om Bramhacharyam Anushtita, Satyam Vada, Tapasvi Bhava, Dhyānam Anushtita";
      meaning = "Embrace Brahmacharya, speak truth, cultivate self-discipline, and meditate.";
      benefits = "Promotes willpower, emotional balance, and spiritual growth";
      category = "brahmacharya";
    },
    {
      name = "Peace Invocation";
      sanskrit = "ॐ सर्वे भवन्तु सुखिनः | सर्वे सन्तु निरामयाः | सर्वे भद्राणि पश्यन्तु | मा कश्चिद् दुःखभाग् भवेत्";
      transliteration = "Om Sarve Bhavantu Sukhinah, Sarve Santu Niraamayah, Sarve Bhadraani Pashyantu, Ma Kashcid Duhkha Bhagbhavet";
      meaning = "May all be happy, may all be healthy, may all experience what is good, let no one suffer.";
      benefits = "Promotes global harmony and compassion";
      category = "calming";
    },
    {
      name = "Om Mantra";
      sanskrit = "ॐ";
      transliteration = "Om";
      meaning = "The primordial sound of the universe, representing the ultimate reality.";
      benefits = "Creates inner stillness and connection with divinity";
      category = "calming";
    },
    {
      name = "Durga Mantra";
      sanskrit = "ॐ दुं दुर्गायै नमः";
      transliteration = "Om Dum Durgayai Namah";
      meaning = "Salutations to Goddess Durga, who destroys negativity and obstacles.";
      benefits = "Empowers personal strength and courage";
      category = "inspiring";
    },
    {
      name = "Lakshmi Mantra";
      sanskrit = "ॐ श्रीं महा लक्ष्म्यै नमः";
      transliteration = "Om Shreem Maha Lakshmiyei Namaha";
      meaning = "Salutations to Goddess Lakshmi, the giver of abundance.";
      benefits = "Invites prosperity and abundance";
      category = "inspiring";
    },
    {
      name = "Vishnu Mantra";
      sanskrit = "ॐ नमो नारायणाय";
      transliteration = "Om Namo Narayanaya";
      meaning = "Salutations to Lord Vishnu, the sustainer of the universe.";
      benefits = "Promotes balance and stability";
      category = "inspiring";
    },
    {
      name = "Buddha Mantra";
      sanskrit = "ॐ मणि पद्मे हूँ";
      transliteration = "Om Mani Padme Hum";
      meaning = "Refers to the jewel of wisdom within the lotus heart.";
      benefits = "Promotes compassion and mindfulness";
      category = "calming";
    },
    {
      name = "Hanuman Mantra";
      sanskrit = "ॐ हनुमते नमः";
      transliteration = "Om Hanumate Namaha";
      meaning = "Salutations to Lord Hanuman, the embodiment of strength and devotion.";
      benefits = "Boosts energy, discipline, and focus";
      category = "inspiring";
    },
    {
      name = "Saraswati Mantra";
      sanskrit = "ॐ ऐं सरस्वत्यै नमः";
      transliteration = "Om Aim Saraswatyai Namaha";
      meaning = "Salutations to Goddess Saraswati, goddess of knowledge and wisdom.";
      benefits = "Enhances learning and creativity";
      category = "inspiring";
    },
    {
      name = "Navakari Mantra";
      sanskrit = "ॐ नमः शिवाय";
      transliteration = "Om Namah Shivaya";
      meaning = "Salutations to Lord Shiva, the ultimate consciousness.";
      benefits = "Promotes spiritual growth and expansion";
      category = "inspiring";
    },
    {
      name = "Ram Mantra";
      sanskrit = "ॐ श्री राम जय राम जय जय राम";
      transliteration = "Om Sri Ram Jai Ram Jai Jai Ram";
      meaning = "Glory to Lord Rama, embodiment of righteousness and virtue.";
      benefits = "Promotes courage and peacefulness";
      category = "inspiring";
    },
    {
      name = "School Memory Booster";
      sanskrit = "ॐ ऐं विद्या कवीवर्धनाय नमः";
      transliteration = "Om Aim Vidya Kavi Vardhanaya Namaha";
      meaning = "Invoke wisdom, memory, and learning in educational endeavors.";
      benefits = "Improves focus and memory for studies";
      category = "educational";
    },
    {
      name = "Guided Wellness";
      sanskrit = "ॐ शांति ॐ शांति ॐ शांति";
      transliteration = "Om Shanti Om Shanti Om Shanti";
      meaning = "Invoke peace, calmness, and balance in all aspects of life.";
      benefits = "Promotes wellness, harmony, and calm";
      category = "health";
    },
    {
      name = "Relationship Harmony";
      sanskrit = "ॐ सह नाववतु, सह नौ भुनक्तु";
      transliteration = "Om Sahana Avatu, Sahana Bhunaktu";
      meaning = "May there be unity and togetherness in all relationships.";
      benefits = "Improves love, understanding, and relationships";
      category = "compassion";
    },
    {
      name = "Blessings Mantra";
      sanskrit = "ॐ असतो मा सद्गमय | तमसो मा ज्योतिर् गमय | मृत्योर् मा अमृतं गमय";
      transliteration = "Om Asatoma Sad Gamaya, Tamaso Ma Jyotir Gamaya, Mrityor Ma Amritam Gamaya";
      meaning = "From untruth to truth, from darkness to light, from death to immortality.";
      benefits = "Brings blessings, guidance, and protection";
      category = "inspiring";
    },
    {
      name = "Research Focus";
      sanskrit = "ॐ गं गणपतये नमः";
      transliteration = "Om Gam Ganapataye Namaha";
      meaning = "Invoke intelligence and focus for successful research.";
      benefits = "Improves concentration and work performance";
      category = "motivational";
    },
    {
      name = "Nature Connection";
      sanskrit = "ॐ पृथिव्यै नमः";
      transliteration = "Om Prithviye Namaha";
      meaning = "Invoke respect, appreciation, and harmony with nature.";
      benefits = "Promotes mindfulness and environmental health";
      category = "compassion";
    },
    {
      name = "Ancient Wisdom";
      sanskrit = "ॐ पूर्णमदः पूर्णमिदं पूर्णात्पूर्णमुदच्यते";
      transliteration = "Om Purnamadah Purnamidam Purnat Purnamudachyate";
      meaning = "Invoke fullness, completeness, and balance in life.";
      benefits = "Promotes balance, wisdom, and inner peace";
      category = "knowledge";
    },
    {
      name = "Sleep Relief";
      sanskrit = "ॐ शृण्वन्त विश्वे";
      transliteration = "Om Shrunvant Vishwe";
      meaning = "Invoke rest, peace, and sound sleep.";
      benefits = "Improves sleep and ensures sound dreams";
      category = "calming";
    },
  ];

  let quoteList = List.fromArray<Quote>(quotes);
  let mantraList = List.fromArray<Mantra>(mantras);

  let storyList = List.empty<Story>();

  storyList.add({
    title = "Hanuman's Devotion";
    source = "Ramayana";
    content = "Hanuman's unwavering focus on Lord Rama's mission...";
    themes = ["brahmacharya", "devotion"];
    lesson = "Devotion to a higher goal brings immense strength.";
  });
  storyList.add({
    title = "Nachiketa's Perseverance";
    source = "Katha Upanishad";
    content = "Nachiketa's quest for truth through discipline and persistence...";
    themes = ["self-discipline", "brahmacharya"];
    lesson = "Sincerity and persistence leads to spiritual realization.";
  });

  public shared ({ caller }) func incrementStreak() : async () {
    switch (progressMap.get(caller)) {
      case (null) {
        let newProgress = { streakDays = 1; lastReset = Time.now(); totalDays = 1 };
        progressMap.add(caller, newProgress);
      };
      case (?progress) {
        let updatedProgress = {
          streakDays = progress.streakDays + 1;
          lastReset = Time.now();
          totalDays = progress.totalDays + 1;
        };
        progressMap.add(caller, updatedProgress);
      };
    };
  };

  public shared ({ caller }) func resetStreak() : async () {
    switch (progressMap.get(caller)) {
      case (null) {
        Runtime.trap("No existing progress to reset");
      };
      case (?_) {
        let resetProgress = { streakDays = 0; lastReset = Time.now(); totalDays = 0 };
        progressMap.add(caller, resetProgress);
      };
    };
  };

  public query ({ caller }) func getProgress() : async Progress {
    switch (progressMap.get(caller)) {
      case (null) {
        Runtime.trap("No progress found. Start your journey to create progress.");
      };
      case (?progress) {
        progress;
      };
    };
  };

  public query ({ caller }) func getRandomQuote() : async Quote {
    if (quotes.size() == 0) {
      Runtime.trap("No quotes available");
    };

    let randomIndex = (Time.now() % quotes.size()).toNat();
    quotes[randomIndex];
  };

  public query ({ caller }) func getAllQuotes() : async [Quote] {
    quotes;
  };

  public query ({ caller }) func getMantraByCategory(category : Text) : async [Mantra] {
    mantras.filter(func(m) { m.category == category });
  };

  public query ({ caller }) func getAllMantras() : async [Mantra] {
    mantras;
  };

  public query ({ caller }) func getRandomMantra() : async Mantra {
    if (mantras.size() == 0) {
      Runtime.trap("No mantras available");
    };

    let randomIndex = (Time.now() % mantras.size()).toNat();
    mantras[randomIndex];
  };

  public query ({ caller }) func getStoriesByTheme(theme : Text) : async [Story] {
    storyList.toArray().filter(
      func(story) {
        story.themes.find(func(t) { t == theme }) != null;
      }
    );
  };

  public query ({ caller }) func getAllStories() : async [Story] {
    storyList.toArray();
  };

  public query ({ caller }) func getRandomStory() : async Story {
    if (storyList.isEmpty()) {
      Runtime.trap("No stories available");
    };

    let stories = storyList.toArray();
    let randomIndex = (Time.now() % stories.size()).toNat();
    stories[randomIndex];
  };

  public shared ({ caller }) func getSpiritualGuidance(_userInput : Text) : async Guidance {
    let progress = switch (progressMap.get(caller)) {
      case (null) { { streakDays = 0; lastReset = Time.now(); totalDays = 0 } };
      case (?p) { p };
    };

    let recommendations : [Text] = if (progress.streakDays < 7) {
      [
        "Focus on building consistent daily practice.",
        "Use the Gayatri Mantra for calmness.",
      ];
    } else if (progress.streakDays < 30) {
      [
        "Great progress! Integrate meditation into your routine.",
        "Read stories of Hanuman's devotion.",
        "Practice brahmacharya challenges.",
      ];
    } else {
      [
        "You are becoming an inspiration for others.",
        "Explore advanced scriptures like the Bhagavad Gita.",
      ];
    };

    {
      message = "Your spiritual progress is admirable. Consistency is key. Remember, ups and downs are part of the journey.";
      recommendations;
      personalized = true;
    };
  };

  public query ({ caller }) func getMotivationForRelapse(reason : Text) : async Text {
    let matches = relapseResponses.filter(
      func(response) { Text.equal(response.reason, reason) }
    );

    if (matches.size() > 0) {
      matches[0].motivationalMessage;
    } else {
      "Relapse reasons are part of the journey. Focus on your progress and keep trying. Consistency and self-compassion are essential for growth.";
    };
  };

  public query ({ caller }) func getUrgeCopingStrategy(trigger : Text) : async Text {
    let matches = urgeCopingStrategies.filter(
      func(strategy) { Text.equal(strategy.trigger, trigger) }
    );

    if (matches.size() > 0) {
      matches[0].strategy;
    } else {
      "Urges can be managed with consistent practice. Meditate, engage in activities you enjoy, and remember your long-term goals.";
    };
  };
};
