import { Practice, Question } from '../types';

// Pause cards and where they sit: each one comes right after the verse named in `afterVerse`.
export const kathaPauses: { afterVerse: string; card: Question | Practice }[] = [
  { afterVerse: '1.1.4', card: { id: "q-gift", type: "question", after: "1.1.1 – 1.1.4", hi: "तुमने ऐसा क्या दिया है, जिसे देने में तुम्हारा कुछ नहीं गया?", en: "What have you given that cost you nothing to give?" } },
  { afterVerse: '1.1.9', card: { id: "p-wait", type: "practice", seconds: 30, hi: "नचिकेता मृत्यु के द्वार पर तीन रात बैठा रहा।\nस्थिर बैठो और प्रतीक्षा करो।\nकिसी चीज़ की उम्मीद मत करो।", en: "Nachiketa waited three nights at the door of Death.\nSit still and wait.\nExpect nothing." } },
  { afterVerse: '1.1.20', card: { id: "q-ask-death", type: "question", after: "1.1.20", hi: "अगर मृत्यु सामने खड़ी हो, तो तुम उससे क्या पूछोगे?", en: "If Death stood in front of you, what would you ask?" } },
  { afterVerse: '1.1.25', card: { id: "q-refuse", type: "question", after: "1.1.21 – 1.1.25", hi: "वह कौन-सा प्रश्न है, जिसे तुम किसी भी क़ीमत पर नहीं छोड़ोगे?", en: "Which question would you not give up at any price?" } },
  { afterVerse: '1.2.2', card: { id: "q-pleasant", type: "question", after: "1.2.1 – 1.2.2", hi: "आज तुमने कहाँ भले को छोड़कर प्रिय को चुना?", en: "Where did you choose the pleasant over the good today?" } },
  { afterVerse: '1.2.20', card: { id: "p-watcher", type: "practice", seconds: 30, hi: "आँखें बंद करो।\nसाँस को कोई देख रहा है।\nउस देखने वाले के साथ रहो।", en: "Close your eyes.\nSomething is watching the breath.\nStay with the one who watches." } },
  { afterVerse: '1.3.4', card: { id: "q-reins", type: "question", after: "1.3.3 – 1.3.4", hi: "इस समय तुम्हारी लगाम किसके हाथ में है?", en: "Right now, who is holding your reins?" } },
  { afterVerse: '1.3.14', card: { id: "p-look-around", type: "practice", seconds: 30, hi: "रुको। आसपास देखो।\nअब तीन साँसें देखो।", en: "Stop. Look around you.\nNow watch three breaths." } },
  { afterVerse: '2.1.11', card: { id: "q-two", type: "question", after: "2.1.10 – 2.1.11", hi: "आज तुमने कहाँ \"दो\" देखा, जहाँ शायद एक ही था?", en: "Where did you see \"two\" today, where there may have been only one?" } },
  { afterVerse: '2.2.15', card: { id: "p-light", type: "practice", seconds: 30, hi: "आँखें बंद करो।\nविचार दिख रहे हैं।\nवे किस प्रकाश में दिख रहे हैं?", en: "Close your eyes.\nThoughts can be seen.\nBy what light are they seen?" } },
  { afterVerse: '2.3.11', card: { id: "p-senses-rest", type: "practice", seconds: 30, hi: "पाँचों इंद्रियों को आराम दो।\nकुछ मत करो। बस बैठो।", en: "Let the five senses rest.\nDo nothing. Just sit." } },
  { afterVerse: '2.3.18', card: { id: "q-end", type: "question", after: "2.3.18", hi: "नचिकेता को उसका उत्तर मिल गया। तुम्हारा प्रश्न क्या है?", en: "Nachiketa received his answer. What is your question?" } },
];
