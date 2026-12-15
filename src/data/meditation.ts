import { Bi, GateConfig, MedConfig } from '../types';

// Starting content for the Meditate section. Everything here can be changed
// from Editor > Meditation and progress, without touching code.

export const defaultOpening: Bi = {
  hi: 'अगर मृत्यु सामने खड़ी हो, तो तुम उससे क्या पूछोगे?',
  en: 'If Death stood in front of you, what would you ask?',
};

export const defaultGate: GateConfig = { enabled: true, initialCards: 6, cardsPerSitting: 4 };

export const defaultMeditation: MedConfig = {
  intro: {
    hi: 'करना ही एकमात्र रास्ता है। ध्यान के बारे में सोचना ध्यान नहीं है।\n\nहर दिन एक ही समय पर बैठो। अपनी योजना के दिन पूरे होने से पहले नतीजा मत आँको।',
    en: 'Doing is the only way. Thinking about meditation is not meditation.\n\nSit at the same time every day. Do not judge the result before the days in your plan are complete.',
  },
  levels: [
    { id: 'new', hi: 'पहले कभी नहीं किया', en: 'I have never meditated', minutes: 10, timesPerDay: 1, days: 21 },
    { id: 'some', hi: 'थोड़ा-बहुत किया है', en: 'I have meditated a little', minutes: 15, timesPerDay: 2, days: 21 },
    { id: 'regular', hi: 'नियमित अभ्यास है', en: 'I meditate regularly', minutes: 20, timesPerDay: 2, days: 40 },
  ],
  reasons: [
    {
      id: 'stress', hi: 'मैं तनाव में हूँ', en: 'I am under stress',
      days: [
        {
          hi: 'रीढ़ सीधी रखकर बैठो। आँखें बंद करो।\nसाँस धीरे छोड़ो, लेने से थोड़ी लंबी।\nहर छोड़ी हुई साँस गिनो, १ से १० तक, फिर दोबारा १ से।\nगिनती भूल जाओ तो बिना खुद को डाँटे १ से शुरू करो।',
          en: 'Sit with your back straight. Close your eyes.\nBreathe out slowly, a little longer than you breathe in.\nCount each out-breath from 1 to 10, then begin again at 1.\nWhen you lose the count, start at 1 without scolding yourself.',
        },
        {
          hi: 'वैसे ही बैठो। देखो कि तनाव शरीर में कहाँ बैठा है: जबड़ा, कंधे, छाती या पेट।\nध्यान वहीं टिकाओ। उसे हटाने की कोशिश मत करो।\nऐसे साँस लो जैसे साँस उसी जगह से होकर गुज़र रही हो।',
          en: 'Sit the same way. Find where the stress sits in the body: jaw, shoulders, chest or belly.\nRest your attention there. Do not try to remove it.\nBreathe as if the breath passes through that place.',
        },
        {
          hi: 'विचारों को आने दो। हर विचार को बस एक नाम दो: "सोच"। फिर छोड़ती हुई साँस पर लौट आओ।\nतुम विचार रोक नहीं रहे। तुम लौटने का अभ्यास कर रहे हो।',
          en: 'Let thoughts come. Give each one a single label: "thinking". Then return to the out-breath.\nYou are not stopping thoughts. You are practising the return.',
        },
        {
          hi: 'कठ उपनिषद् कहता है: इंद्रियाँ घोड़े हैं, मन लगाम है।\nआज लगाम ढीली पकड़ो। जब भी ध्यान किसी आवाज़ या विचार की ओर भागे, देखो कौन-सा घोड़ा भागा, और साँस पर लौट आओ।',
          en: 'The Katha Upanishad says the senses are horses and the mind is the reins.\nToday, hold the reins loosely. Each time attention runs to a sound or a thought, notice which horse ran, and come back to the breath.',
        },
        {
          hi: 'बैठो और साँस को देखो।\nफिर एक बार पूछो: इस तनाव को कौन देख रहा है?\nशब्दों में उत्तर मत दो। उस देखने वाले के साथ रहो।',
          en: 'Sit and watch the breath.\nThen ask once: who is watching this stress?\nDo not answer in words. Stay with the one who watches.',
        },
      ],
    },
    {
      id: 'calm', hi: 'मुझे और शांति चाहिए', en: 'I want to be calmer',
      days: [
        {
          hi: 'रीढ़ सीधी रखकर बैठो। आँखें बंद करो।\nसाँस जैसी चल रही है, चलने दो। हर साँस गिनो, १ से १० तक, फिर दोबारा १ से।\nगिनती भूलना ठीक है। बस १ से शुरू करो।',
          en: 'Sit with your back straight. Close your eyes.\nLet the breath be as it is. Count each breath from 1 to 10, then begin again at 1.\nLosing the count is fine. Just start at 1.',
        },
        {
          hi: 'बैठो और सुनो। पहले दूर की आवाज़ें, फिर पास की।\nआवाज़ों को नाम मत दो। उन्हें अपने पास आने दो; तुम उनकी ओर मत जाओ।',
          en: 'Sit and listen. First the far sounds, then the near ones.\nDo not name the sounds. Let them come to you; do not go to them.',
        },
        {
          hi: 'साँस छोड़ने के बाद एक छोटा-सा ठहराव आता है।\nआज हर बार उस ठहराव को देखो और एक पल वहीं टिको।',
          en: 'After each out-breath there is a small pause.\nToday, notice that pause every time and rest there for a moment.',
        },
        {
          hi: 'आज तय करो कि पूरे समय शरीर नहीं हिलेगा।\nखुजली और बेचैनी आएगी। उसे उठते और मिटते हुए देखो, बिना हिले।',
          en: 'Today, decide that the body will not move for the whole sitting.\nItches and restlessness will come. Watch them rise and fade, without moving.',
        },
        {
          hi: 'कठ उपनिषद् कहता है: जब पाँचों इंद्रियाँ मन के साथ ठहर जाती हैं, वही परम गति है।\nआँख, कान और मन को एक साथ आराम दो। कुछ मत करो। जब लगे कि कुछ कर रहे हो, उसे छोड़ दो।',
          en: 'The Katha Upanishad says: when the five senses rest together with the mind, that is the highest state.\nLet eyes, ears and mind rest together. Do nothing. When you catch yourself doing something, drop it.',
        },
      ],
    },
    {
      id: 'taste', hi: 'ध्यान का स्वाद चखना है', en: 'I want to taste meditation',
      days: [
        {
          hi: 'बस बैठो। आँखें बंद करो। पूरे समय कुछ मत करो।\nजो भी हो, ठीक है। एक ही नियम है: अलार्म बजने से पहले मत उठो।',
          en: 'Just sit. Close your eyes. Do nothing for the whole time.\nWhatever happens is fine. There is one rule: do not get up before the alarm.',
        },
        {
          hi: 'नाक के सिरे पर ध्यान रखो, जहाँ साँस आती और जाती है।\nसाँस को बदलो मत। बस उसका आना-जाना महसूस करो।',
          en: 'Keep your attention at the tip of the nose, where the breath comes in and goes out.\nDo not change the breath. Only feel it coming and going.',
        },
        {
          hi: 'बैठो और सुनो। पहले दूर की आवाज़ें, फिर पास की।\nआवाज़ों को नाम मत दो। बस सुनो।',
          en: 'Sit and listen. First the far sounds, then the near ones.\nDo not name the sounds. Only listen.',
        },
        {
          hi: 'विचारों को बादलों की तरह गुज़रते हुए देखो।\nकिसी के पीछे मत जाओ। अगर चले गए, तो बस लौट आओ।',
          en: 'Watch thoughts pass like clouds.\nDo not follow any of them. If you did, simply come back.',
        },
        {
          hi: 'साँस को देखो। फिर ध्यान दो: कोई इस साँस को देख रहा है।\nउस देखने वाले के साथ रहो।',
          en: 'Watch the breath. Then notice: something is watching this breath.\nStay with the one who watches.',
        },
      ],
    },
    {
      id: 'know', hi: 'जानना है कि मैं कौन हूँ', en: 'I want to know who I am',
      days: [
        {
          hi: 'साँस को देखो।\nध्यान दो: तुम साँस को देख पा रहे हो। जो दिखता है, वह देखने वाला नहीं हो सकता।\nइसी बात के साथ बैठे रहो।',
          en: 'Watch the breath.\nNotice: you are able to watch the breath. What is seen cannot be the one who sees.\nSit with just this.',
        },
        {
          hi: 'ध्यान को सिर से पाँव तक धीरे-धीरे ले जाओ। हर जगह जो महसूस हो, उसे देखो।\nतुम शरीर को भी देख पा रहे हो। देखने वाला कहाँ है?',
          en: 'Move your attention slowly from head to feet. Notice whatever is felt at each place.\nYou are able to watch the body too. Where is the one who watches?',
        },
        {
          hi: 'विचारों को आते और जाते देखो।\nहर विचार के बाद एक बार पूछो: यह विचार किसे दिखा?\nउत्तर मत खोजो। प्रश्न के बाद की चुप्पी में ठहरो।',
          en: 'Watch thoughts come and go.\nAfter each thought, ask once: who saw this thought?\nDo not look for an answer. Rest in the silence after the question.',
        },
        {
          hi: 'कठ उपनिषद् कहता है: सूक्ष्म से भी सूक्ष्म आत्मा हृदय की गुफा में छिपा है।\nध्यान को छाती के बीच में टिकाओ, और वहीं रहो।',
          en: 'The Katha Upanishad says the Self, smaller than the smallest, is hidden in the cave of the heart.\nRest your attention in the centre of the chest, and stay there.',
        },
        {
          hi: 'एक बार पूछो: मैं कौन हूँ?\nफिर शब्द छोड़ दो। जो बचता है, उसके साथ बैठो।',
          en: 'Ask once: who am I?\nThen let the words go. Sit with what remains.',
        },
      ],
    },
  ],
};
