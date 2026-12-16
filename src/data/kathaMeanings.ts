import { Verse } from '../types';

// Meaning and speaker for every verse, keyed by adhyaya.valli.verse.
// These are edited by hand (or in the app, through Editor).
export const kathaMeanings: Record<string, { speaker: Verse['speaker']; hi: string; en: string }> = {
  '1.1.1': {
    speaker: 'narrator',
    hi: "वाजश्रवस ने फल की इच्छा से अपना सब कुछ दान कर दिया।\nउनका नचिकेता नाम का एक पुत्र था।",
    en: "Vajashravasa, wishing for reward, gave away everything he owned.\nHe had a son named Nachiketa.",
  },
  '1.1.2': {
    speaker: 'narrator',
    hi: "वह अभी बालक ही था, पर जब दक्षिणा की गायें ले जाई जा रही थीं, उसमें श्रद्धा जागी और उसने सोचा:",
    en: "He was only a boy, but as the gifts were being led away, faith entered him, and he thought:",
  },
  '1.1.3': {
    speaker: 'nachiketa',
    hi: "ये गायें अपना आख़िरी पानी पी चुकीं, आख़िरी घास खा चुकीं, दूध दे चुकीं, और अब बाँझ हैं।\nऐसी गायें देने वाला आनंदहीन लोकों को जाता है।",
    en: "These cows have drunk their last water, eaten their last grass, given their last milk, and are barren.\nJoyless are the worlds reached by one who gives such gifts.",
  },
  '1.1.4': {
    speaker: 'narrator',
    hi: "उसने पिता से कहा: \"पिताजी, मुझे किसे देंगे?\"\nदूसरी बार पूछा, तीसरी बार पूछा। तब पिता ने कहा: \"तुझे मैं मृत्यु को देता हूँ।\"",
    en: "He said to his father: \"Father, to whom will you give me?\"\nHe asked a second time, and a third. Then his father said: \"To Death I give you.\"",
  },
  '1.1.5': {
    speaker: 'nachiketa',
    hi: "बहुतों में मैं पहला होकर जा रहा हूँ, बहुतों के बीच में होकर जा रहा हूँ।\nयम का ऐसा कौन-सा काम है, जो वे आज मुझसे पूरा करेंगे?",
    en: "Of many I go as the first; of many I go in the middle.\nWhat work does Yama have, that he will do through me today?",
  },
  '1.1.6': {
    speaker: 'nachiketa',
    hi: "पीछे देखो, पहले वालों के साथ क्या हुआ; आगे देखो, बाद वालों के साथ क्या होता है।\nमनुष्य अनाज की तरह पकता है, और अनाज की तरह फिर जन्म लेता है।",
    en: "Look back at how it was with those before; look at how it is with those who come after.\nLike grain a mortal ripens, and like grain he is born again.",
  },
  '1.1.7': {
    speaker: 'narrator',
    hi: "ब्राह्मण अतिथि घर में अग्नि की तरह प्रवेश करता है।\nलोग उसे इस तरह शांत करते हैं: हे विवस्वान के पुत्र, जल लाओ।",
    en: "A Brahmin guest enters a house like fire.\nPeople calm him with this offering: bring water, O son of Vivasvat.",
  },
  '1.1.8': {
    speaker: 'narrator',
    hi: "आशा और प्रतीक्षा, सत्संग और मधुर वाणी, यज्ञ और पुण्य कर्मों का फल, पुत्र और पशु:\nजिस मंदबुद्धि के घर ब्राह्मण बिना भोजन के रहता है, उसका यह सब नष्ट हो जाता है।",
    en: "Hope and expectation, good company and kind speech, the fruit of sacrifices and good works, sons and cattle:\nall these are taken from the foolish man in whose house a Brahmin stays without food.",
  },
  '1.1.9': {
    speaker: 'yama',
    hi: "हे ब्राह्मण, तुम पूजनीय अतिथि होकर मेरे घर तीन रात बिना भोजन के रहे।\nतुम्हें नमस्कार है; मेरा कल्याण हो। इसके बदले तीन वर माँग लो।",
    en: "You have stayed three nights in my house without food, O Brahmin, a guest worthy of honour.\nI bow to you; may it be well with me. For this, choose three boons.",
  },
  '1.1.10': {
    speaker: 'nachiketa',
    hi: "हे मृत्यु, मेरे पिता गौतम की चिंता मिट जाए, उनका मन शांत हो और मुझ पर क्रोध न रहे।\nजब आप मुझे लौटाएँ, तो वे मुझे पहचानकर अपनाएँ। तीन वरों में यह मेरा पहला वर है।",
    en: "O Death, may my father Gautama be free of worry, calm in mind and without anger towards me.\nMay he know me and welcome me when you send me back. This is the first of the three boons I choose.",
  },
  '1.1.11': {
    speaker: 'yama',
    hi: "मेरी कृपा से तुम्हारे पिता औद्दालकि आरुणि तुम्हें पहले की तरह पहचानेंगे।\nतुम्हें मृत्यु के मुख से छूटा देखकर उनका क्रोध मिट जाएगा और वे रातों को सुख से सोएँगे।",
    en: "By my grace your father, Auddalaki Aruni, will know you as before.\nHaving seen you freed from the mouth of Death, his anger will be gone and he will sleep peacefully through the nights.",
  },
  '1.1.12': {
    speaker: 'nachiketa',
    hi: "स्वर्गलोक में कोई भय नहीं है। वहाँ आप नहीं हैं, और वहाँ कोई बुढ़ापे से नहीं डरता।\nभूख और प्यास दोनों को पार करके, शोक से परे, मनुष्य स्वर्ग में आनंद करता है।",
    en: "In the world of heaven there is no fear at all. You are not there, and no one fears old age.\nHaving crossed both hunger and thirst, beyond sorrow, one rejoices in heaven.",
  },
  '1.1.13': {
    speaker: 'nachiketa',
    hi: "हे मृत्यु, आप स्वर्ग तक ले जाने वाली उस अग्नि को जानते हैं। मुझे वह बताइए, मुझमें श्रद्धा है।\nस्वर्ग में रहने वाले अमरता पाते हैं। यह मैं दूसरे वर के रूप में माँगता हूँ।",
    en: "You know that fire which leads to heaven, O Death. Teach it to me, for I have faith.\nThose who dwell in heaven gain immortality. This I choose as my second boon.",
  },
  '1.1.14': {
    speaker: 'yama',
    hi: "मैं तुम्हें बताता हूँ; ध्यान से सुनो और समझो, नचिकेता। स्वर्ग तक ले जाने वाली अग्नि को मैं जानता हूँ।\nउसे अनंत लोक को पाने का साधन और उसका आधार जानो, जो हृदय की गुफा में छिपा है।",
    en: "I will teach it to you; listen and understand, Nachiketa. I know the fire that leads to heaven.\nKnow it as the way to the endless world and as its support, hidden in the cave of the heart.",
  },
  '1.1.15': {
    speaker: 'narrator',
    hi: "यम ने उसे वह अग्नि बताई जो लोक का आदि है: कौन-सी ईंटें, कितनी, और कैसे रखी जाएँ।\nनचिकेता ने जैसा सुना था, वैसा ही दोहरा दिया। प्रसन्न होकर मृत्यु फिर बोले।",
    en: "Yama taught him that fire, the beginning of the world: which bricks, how many, and how they are laid.\nNachiketa repeated it exactly as he was told. Pleased, Death spoke again.",
  },
  '1.1.16': {
    speaker: 'narrator',
    hi: "प्रसन्न होकर उस महात्मा ने कहा: आज मैं तुम्हें एक और वर देता हूँ।\nयह अग्नि तुम्हारे ही नाम से जानी जाएगी। और यह अनेक रूपों वाली माला भी लो।",
    en: "Delighted, the great one said to him: today I give you one more boon.\nThis fire will be known by your name. Take also this chain of many forms.",
  },
  '1.1.17': {
    speaker: 'yama',
    hi: "जो तीन बार नाचिकेत अग्नि का चयन करता है, तीनों से जुड़ता है और तीन कर्म करता है, वह जन्म और मृत्यु को पार कर जाता है।\nब्रह्म से उत्पन्न उस पूजनीय, प्रकाशमान देव को जानकर और अनुभव करके वह परम शांति पाता है।",
    en: "One who has lit the Nachiketa fire three times, who is joined with the three and does the three duties, crosses birth and death.\nKnowing that radiant, adorable one born of Brahman, and realising it, he reaches lasting peace.",
  },
  '1.1.18': {
    speaker: 'yama',
    hi: "जो इन तीनों को जानकर तीन बार नाचिकेत अग्नि का चयन करता है,\nवह शरीर छूटने से पहले ही मृत्यु के फंदों को हटा देता है और शोक से परे होकर स्वर्ग में आनंद करता है।",
    en: "The one who, knowing these three, performs the Nachiketa fire three times,\nthrows off the snares of death even before the body falls and, beyond sorrow, rejoices in heaven.",
  },
  '1.1.19': {
    speaker: 'yama',
    hi: "नचिकेता, यह तुम्हारी वह अग्नि है जो स्वर्ग तक ले जाती है, जिसे तुमने दूसरे वर में माँगा था।\nलोग इस अग्नि को तुम्हारी ही कहेंगे। अब तीसरा वर माँगो।",
    en: "This is your fire, Nachiketa, which leads to heaven, the one you chose as your second boon.\nPeople will call this fire yours. Now choose the third boon, Nachiketa.",
  },
  '1.1.20': {
    speaker: 'nachiketa',
    hi: "मरे हुए मनुष्य के बारे में यह संदेह है: कोई कहता है वह रहता है, कोई कहता है नहीं रहता।\nआपसे सीखकर मैं यह जानना चाहता हूँ। मेरे वरों में यही तीसरा वर है।",
    en: "When a person dies, there is this doubt: some say he still exists, others say he does not.\nTaught by you, I want to know this. Of my boons, this is the third.",
  },
  '1.1.21': {
    speaker: 'yama',
    hi: "इस विषय में पहले देवताओं को भी संदेह हुआ था। इसे समझना आसान नहीं; यह तत्व बहुत सूक्ष्म है।\nनचिकेता, कोई दूसरा वर माँग लो। मुझ पर दबाव मत डालो; मुझे इससे छोड़ दो।",
    en: "Even the gods doubted this long ago. It is not easy to understand; this truth is subtle.\nChoose another boon, Nachiketa. Do not press me; release me from this one.",
  },
  '1.1.22': {
    speaker: 'nachiketa',
    hi: "देवताओं को भी इसमें संदेह हुआ, और हे मृत्यु, आप स्वयं कहते हैं कि इसे समझना आसान नहीं।\nइसे बताने वाला आप जैसा दूसरा कोई नहीं मिलेगा, और इस वर के बराबर कोई दूसरा वर नहीं है।",
    en: "So even the gods doubted this, and you yourself say, O Death, that it is not easy to understand.\nNo other teacher like you can be found, and no other boon is equal to this one.",
  },
  '1.1.23': {
    speaker: 'yama',
    hi: "सौ वर्ष जीने वाले पुत्र और पौत्र माँग लो; बहुत-से पशु, हाथी, सोना और घोड़े माँग लो।\nधरती का बड़ा राज्य माँग लो, और स्वयं जितने वर्ष चाहो, जियो।",
    en: "Choose sons and grandsons who will live a hundred years, many cattle, elephants, gold and horses.\nChoose a vast stretch of land, and live yourself as many autumns as you wish.",
  },
  '1.1.24': {
    speaker: 'yama',
    hi: "यदि इसके बराबर कोई और वर सोचते हो, तो वह माँग लो: धन और लंबी आयु।\nनचिकेता, विशाल पृथ्वी के राजा बनो। मैं तुम्हें हर कामना का भोग करने वाला बना देता हूँ।",
    en: "If you think of any boon equal to this, choose it: wealth and long life.\nBe a king over the wide earth, Nachiketa. I will make you the enjoyer of every desire.",
  },
  '1.1.25': {
    speaker: 'yama',
    hi: "मृत्युलोक में जो-जो कामनाएँ दुर्लभ हैं, वे सब जी भरकर माँग लो।\nरथों और वाद्यों के साथ ये सुंदर स्त्रियाँ हैं; ऐसी मनुष्यों को नहीं मिलतीं। मैं इन्हें देता हूँ, इनसे सेवा कराओ।\nपर नचिकेता, मरने के बारे में मत पूछो।",
    en: "Whatever desires are hard to win in the mortal world, ask for them all as you please.\nHere are fair maidens with chariots and music; men cannot obtain such as these. I give them; let them serve you.\nBut do not ask about death, Nachiketa.",
  },
  '1.1.26': {
    speaker: 'nachiketa',
    hi: "हे मृत्यु, ये सब कल तक ही टिकते हैं, और सारी इंद्रियों का तेज घिसा देते हैं।\nपूरा जीवन भी छोटा ही है। आपके रथ, आपके नाच-गान आपके ही पास रहें।",
    en: "These last only till tomorrow, O Death, and they wear out the vigour of all the senses.\nEven the whole of life is short. Keep your chariots; keep your dance and song.",
  },
  '1.1.27': {
    speaker: 'nachiketa',
    hi: "मनुष्य धन से कभी तृप्त नहीं होता। आपको देख लिया है, तो धन भी मिल ही जाएगा; जब तक आप चाहेंगे, हम जिएँगे।\nपर मेरा माँगने योग्य वर तो वही है।",
    en: "A person is never satisfied by wealth. Now that we have seen you, wealth will come; we shall live as long as you allow.\nBut the boon I choose is that one alone.",
  },
  '1.1.28': {
    speaker: 'nachiketa',
    hi: "जो न बूढ़े होते हैं, न मरते हैं, उनके पास पहुँचकर,\nनीचे धरती पर रहने वाला, बूढ़ा होता हुआ कौन समझदार मनुष्य, रूप और प्रेम के सुखों को परख लेने के बाद, बहुत लंबे जीवन में रस लेगा?",
    en: "Having come near those who neither age nor die,\nwhat ageing mortal here below, who understands, and who has weighed the pleasures of beauty and love, would delight in a very long life?",
  },
  '1.1.29': {
    speaker: 'nachiketa',
    hi: "हे मृत्यु, जिस बात पर लोग संदेह करते हैं, उस महान परलोक-यात्रा में क्या होता है, वह हमें बताइए।\nजो वर इस गूढ़ रहस्य में उतरता है, नचिकेता उसके सिवा कोई दूसरा नहीं माँगता।",
    en: "Tell us, O Death, about that on which people doubt: what happens in the great passing beyond.\nThis boon, which goes into the hidden, is the only one Nachiketa chooses.",
  },
  '1.2.1': {
    speaker: 'yama',
    hi: "भला (श्रेय) एक चीज़ है और प्रिय (प्रेय) दूसरी; दोनों के प्रयोजन अलग हैं, और दोनों मनुष्य को बाँधते हैं।\nजो श्रेय को अपनाता है, उसका भला होता है; जो प्रेय को चुनता है, वह लक्ष्य से चूक जाता है।",
    en: "The good is one thing and the pleasant another; both, with different aims, bind a person.\nIt goes well for the one who takes the good; the one who chooses the pleasant falls from the goal.",
  },
  '1.2.2': {
    speaker: 'yama',
    hi: "जो भला है (श्रेय) और जो प्रिय लगता है (प्रेय), दोनों मनुष्य के सामने आते हैं। धीर पुरुष दोनों को परखकर अलग करता है।\nधीर प्रिय को छोड़कर भले को चुनता है; मंद बुद्धि वाला पाने और बचाए रखने के लिए प्रिय को चुनता है।",
    en: "The good and the pleasant both come to a person. The wise one looks at them closely and tells them apart.\nThe wise choose the good over the pleasant; the dull choose the pleasant, for the sake of getting and keeping.",
  },
  '1.2.3': {
    speaker: 'yama',
    hi: "नचिकेता, तुमने प्रिय और प्रिय दिखने वाली कामनाओं को परखकर छोड़ दिया।\nतुमने धन की वह ज़ंजीर नहीं पकड़ी, जिसमें बहुत-से मनुष्य डूब जाते हैं।",
    en: "You, Nachiketa, looked closely at desires that are dear and look dear, and let them go.\nYou did not take this chain of wealth in which many people sink.",
  },
  '1.2.4': {
    speaker: 'yama',
    hi: "अविद्या और जिसे विद्या कहा जाता है, ये दोनों एक-दूसरे से बहुत दूर हैं और उलटी दिशाओं में ले जाती हैं।\nमैं मानता हूँ कि नचिकेता विद्या चाहने वाला है; बहुत-सी कामनाएँ भी तुम्हें लुभा नहीं सकीं।",
    en: "Far apart and leading opposite ways are these two: ignorance, and what is known as knowledge.\nI think Nachiketa longs for knowledge; many desires did not tempt you.",
  },
  '1.2.5': {
    speaker: 'yama',
    hi: "अविद्या के बीच रहते हुए, अपने को बुद्धिमान और पंडित मानने वाले मूढ़ लोग ठोकरें खाते हुए चक्कर काटते रहते हैं,\nजैसे अंधे को अंधा ले जा रहा हो।",
    en: "Living in the midst of ignorance, thinking themselves wise and learned, fools go round and round, staggering,\nlike the blind led by the blind.",
  },
  '1.2.6': {
    speaker: 'yama',
    hi: "जो नासमझ है, लापरवाह है और धन के मोह में डूबा है, उसे परलोक का रास्ता नहीं दिखता।\n\"बस यही लोक है, दूसरा कोई नहीं,\" ऐसा मानने वाला बार-बार मेरे वश में आता है।",
    en: "The way beyond does not appear to the childish one, careless and deluded by wealth.\nThinking \"this world is all there is; there is no other\", he comes under my power again and again.",
  },
  '1.2.7': {
    speaker: 'yama',
    hi: "बहुतों को तो इसके बारे में सुनने को भी नहीं मिलता; बहुत-से सुनकर भी इसे नहीं जान पाते।\nइसे कहने वाला दुर्लभ है और पाने वाला कुशल; कुशल गुरु से सीखकर इसे जानने वाला भी दुर्लभ है।",
    en: "Many never even get to hear of it; many, though they hear, do not know it.\nRare is the one who can teach it, and skilled the one who gains it; rare is the one who knows it, taught by a skilled teacher.",
  },
  '1.2.8': {
    speaker: 'yama',
    hi: "साधारण मनुष्य के बताने से यह आसानी से समझ नहीं आता, चाहे कितनी तरह से सोचा जाए।\nजो इससे अलग नहीं, ऐसे गुरु के बताए बिना इस तक पहुँच नहीं; यह सूक्ष्म से भी सूक्ष्म है और तर्क से परे है।",
    en: "Taught by an ordinary person, this is not easily understood, though it is thought about in many ways.\nUnless it is taught by one who is not other than it, there is no way to it; it is subtler than the subtlest and beyond reasoning.",
  },
  '1.2.9': {
    speaker: 'yama',
    hi: "यह समझ तर्क से नहीं मिलती। प्रिय, किसी दूसरे के बताने पर ही यह ठीक से जानी जाती है।\nतुमने इसे पा लिया है; सचमुच तुम सत्य पर टिके हो। नचिकेता, हमें तुम जैसा पूछने वाला मिले।",
    en: "This understanding is not reached by argument. Taught by another, dearest one, it is easy to know.\nYou have reached it; truly you are steadfast in truth. May we have a questioner like you, Nachiketa.",
  },
  '1.2.10': {
    speaker: 'yama',
    hi: "मैं जानता हूँ कि जिसे ख़ज़ाना कहते हैं, वह टिकता नहीं; और जो नहीं टिकता, उससे टिकने वाला नहीं मिलता।\nफिर भी मैंने नश्वर चीज़ों से नाचिकेत अग्नि का चयन किया, और उनसे नित्य को पाया।",
    en: "I know that what is called treasure does not last, for the lasting is not reached by things that do not last.\nYet I built the Nachiketa fire with things that pass, and by them I reached the lasting.",
  },
  '1.2.11': {
    speaker: 'yama',
    hi: "कामनाओं की पूर्ति, जगत का आधार, यज्ञ का अनंत फल, निर्भयता का दूसरा किनारा, बड़ी स्तुति, दूर तक फैली कीर्ति और स्थिर प्रतिष्ठा:\nबुद्धिमान नचिकेता, तुमने यह सब देखा और धैर्य से छोड़ दिया।",
    en: "The fulfilment of desire, the foundation of the world, the endless fruit of ritual, the far shore of fearlessness, great praise, wide fame and a firm standing:\nyou saw all this, wise Nachiketa, and with firmness let it go.",
  },
  '1.2.12': {
    speaker: 'yama',
    hi: "जिसे देखना कठिन है, जो गहरे में छिपा है, हृदय की गुफा में बैठा है, गहराई में रहता है और पुरातन है,\nउस देव को भीतर की ओर मुड़ने के योग से जानकर धीर पुरुष हर्ष और शोक दोनों छोड़ देता है।",
    en: "Hard to see, hidden deep, set in the cave of the heart, dwelling in the depths, ancient:\nknowing that divine one through the yoga of turning inward, the wise leave both joy and sorrow.",
  },
  '1.2.13': {
    speaker: 'yama',
    hi: "इसे सुनकर और ठीक से ग्रहण करके, इस सूक्ष्म तत्व को अलग पहचानकर और पाकर मनुष्य आनंदित होता है, क्योंकि उसने आनंद के योग्य वस्तु पा ली।\nमैं मानता हूँ कि नचिकेता के लिए द्वार खुला है।",
    en: "Having heard this and grasped it well, having drawn out this subtle truth and reached it, a mortal rejoices, for he has gained what is worth rejoicing in.\nI think the house is open for Nachiketa.",
  },
  '1.2.14': {
    speaker: 'nachiketa',
    hi: "जो धर्म से अलग है और अधर्म से अलग, किए और न किए से अलग, बीते हुए और आने वाले से अलग,\nजिसे आप ऐसा देखते हैं, वह मुझे बताइए।",
    en: "What you see as apart from right and wrong, apart from what is done and not done, apart from past and future:\ntell me that.",
  },
  '1.2.15': {
    speaker: 'yama',
    hi: "जिस पद का सारे वेद वर्णन करते हैं, जिसे सारे तप बताते हैं, जिसकी चाह में लोग ब्रह्मचर्य का पालन करते हैं,\nवह पद मैं तुम्हें संक्षेप में बताता हूँ। वह है ॐ।",
    en: "The word that all the Vedas declare, that all austerities speak of, seeking which people live the life of a student:\nthat word I tell you in brief. It is Om.",
  },
  '1.2.16': {
    speaker: 'yama',
    hi: "यही अक्षर ब्रह्म है; यही अक्षर परम है।\nइस अक्षर को जान लेने वाला जो चाहता है, वही उसका हो जाता है।",
    en: "This syllable is Brahman; this syllable is the highest.\nWhoever knows this syllable gets whatever he wishes.",
  },
  '1.2.17': {
    speaker: 'yama',
    hi: "यही सबसे अच्छा सहारा है; यही परम सहारा है।\nइस सहारे को जानकर मनुष्य ब्रह्मलोक में सम्मान पाता है।",
    en: "This is the best support; this is the highest support.\nKnowing this support, one is honoured in the world of Brahman.",
  },
  '1.2.18': {
    speaker: 'yama',
    hi: "यह जानने वाला आत्मा न जन्म लेता है, न मरता है। यह न किसी से बना है, न इससे कोई बना है।\nयह अजन्मा, नित्य, सदा रहने वाला और पुरातन है; शरीर के मारे जाने पर भी यह नहीं मारा जाता।",
    en: "The knowing Self is not born and does not die. It came from nothing, and nothing came from it.\nUnborn, eternal, everlasting and ancient, it is not killed when the body is killed.",
  },
  '1.2.19': {
    speaker: 'yama',
    hi: "मारने वाला यदि सोचता है कि वह मारता है, और मारा गया यदि सोचता है कि वह मारा गया, तो दोनों ही नहीं जानते।\nयह न मारता है, न मारा जाता है।",
    en: "If the killer thinks he kills, and if the killed thinks he is killed, neither of them understands.\nThis one neither kills nor is killed.",
  },
  '1.2.20': {
    speaker: 'yama',
    hi: "सूक्ष्म से भी सूक्ष्म और महान से भी महान यह आत्मा हर प्राणी के हृदय की गुफा में छिपा है।\nजो कामना से मुक्त है, वह मन और इंद्रियों के शांत होने पर आत्मा की महिमा देखता है और शोक से पार हो जाता है।",
    en: "Smaller than the smallest and greater than the greatest, the Self is hidden in the heart of every creature.\nOne who is free of desire sees the glory of the Self when the mind and senses are still, and goes beyond sorrow.",
  },
  '1.2.21': {
    speaker: 'yama',
    hi: "बैठा हुआ यह दूर चला जाता है; लेटा हुआ सब जगह पहुँच जाता है।\nजो हर्ष में भी है और हर्ष से परे भी, उस देव को मेरे सिवा कौन जान सकता है?",
    en: "Sitting, it travels far; lying down, it goes everywhere.\nWho but I can know that divine one, who rejoices and does not rejoice?",
  },
  '1.2.22': {
    speaker: 'yama',
    hi: "शरीरों में रहकर भी शरीर-रहित, अस्थिर चीज़ों में स्थिर, महान और सर्वव्यापी,\nइस आत्मा को जानकर धीर पुरुष शोक नहीं करता।",
    en: "Bodiless in bodies, steady among the unsteady, great and all-pervading:\nknowing this Self, the wise one does not grieve.",
  },
  '1.2.23': {
    speaker: 'yama',
    hi: "यह आत्मा न प्रवचन से मिलता है, न बुद्धि से, न बहुत सुनने से।\nजिसे यह स्वयं चुन लेता है, उसी को मिलता है; उसके सामने यह आत्मा अपना स्वरूप खोल देता है।",
    en: "This Self is not reached by teaching, nor by intellect, nor by much listening.\nIt is reached only by the one it chooses; to that one the Self reveals its own nature.",
  },
  '1.2.24': {
    speaker: 'yama',
    hi: "जो बुरे आचरण से नहीं हटा, जो अशांत है, जिसका मन एकाग्र नहीं, जिसका मन शांत नहीं,\nवह केवल ज्ञान के सहारे इसे नहीं पा सकता।",
    en: "Not one who has not turned from wrong conduct, not one who is restless, not one whose mind is not gathered or not at peace,\ncan reach this by knowledge alone.",
  },
  '1.2.25': {
    speaker: 'yama',
    hi: "ब्राह्मण और क्षत्रिय दोनों जिसका भोजन हैं, और मृत्यु जिसकी चटनी है,\nवह कहाँ है, यह सचमुच कौन जानता है?",
    en: "For whom both priest and warrior are food, and death is the sauce:\nwho truly knows where that one is?",
  },
  '1.3.1': {
    speaker: 'yama',
    hi: "दो हैं जो अपने कर्मों का फल इस लोक में भोगते हैं; दोनों हृदय की गुफा में, सबसे ऊँचे स्थान में बैठे हैं।\nब्रह्म को जानने वाले उन्हें छाया और धूप कहते हैं; पाँच अग्नियों वाले और तीन बार नाचिकेत अग्नि का चयन करने वाले भी यही कहते हैं।",
    en: "Two there are who drink the fruit of their deeds in this world, having entered the cave of the heart, in the highest place.\nKnowers of Brahman call them shade and light; so do those who keep the five fires and those who have lit the Nachiketa fire three times.",
  },
  '1.3.2': {
    speaker: 'yama',
    hi: "हम उस नाचिकेत अग्नि को साध सकें जो यज्ञ करने वालों का पुल है,\nऔर उस अविनाशी परम ब्रह्म को भी, जो पार जाना चाहने वालों के लिए भयरहित दूसरा किनारा है।",
    en: "May we master the Nachiketa fire, the bridge for those who sacrifice,\nand also the imperishable, highest Brahman, the fearless far shore for those who wish to cross.",
  },
  '1.3.3': {
    speaker: 'yama',
    hi: "आत्मा को रथ का स्वामी जानो,\nऔर शरीर को रथ।\nबुद्धि को सारथी जानो,\nऔर मन को लगाम।",
    en: "Know the Self as the master of the chariot, and the body as the chariot.\nKnow the intellect as the charioteer, and the mind as the reins.",
  },
  '1.3.4': {
    speaker: 'yama',
    hi: "इंद्रियों को घोड़े कहा गया है, और विषयों को उनके दौड़ने के रास्ते।\nशरीर, इंद्रियों और मन से जुड़े आत्मा को ज्ञानी लोग भोक्ता कहते हैं।",
    en: "The senses are called the horses, and the things they chase are their roads.\nThe Self joined with body, senses and mind is what the wise call the one who experiences.",
  },
  '1.3.5': {
    speaker: 'yama',
    hi: "जिसमें विवेक नहीं और जिसका मन कभी सधा नहीं रहता,\nउसकी इंद्रियाँ वश में नहीं रहतीं, जैसे सारथी के बिगड़ैल घोड़े।",
    en: "But one who has no understanding, whose mind is never held steady,\nhis senses are out of control, like the unruly horses of a charioteer.",
  },
  '1.3.6': {
    speaker: 'yama',
    hi: "जिसमें विवेक है और जिसका मन सदा सधा रहता है,\nउसकी इंद्रियाँ वश में रहती हैं, जैसे सारथी के अच्छे घोड़े।",
    en: "But one who has understanding, whose mind is always held steady,\nhis senses are under control, like the good horses of a charioteer.",
  },
  '1.3.7': {
    speaker: 'yama',
    hi: "जिसमें विवेक नहीं, जिसका मन सधा नहीं और जो सदा अशुद्ध है,\nवह उस पद तक नहीं पहुँचता और जन्म-मरण के चक्र में पड़ा रहता है।",
    en: "One who has no understanding, who is unmindful and always impure,\ndoes not reach that place, and goes on in the round of birth and death.",
  },
  '1.3.8': {
    speaker: 'yama',
    hi: "जिसमें विवेक है, जिसका मन सधा है और जो सदा शुद्ध है,\nवह उस पद को पा लेता है, जहाँ से फिर जन्म नहीं होता।",
    en: "But one who has understanding, who is mindful and always pure,\nreaches that place from which he is not born again.",
  },
  '1.3.9': {
    speaker: 'yama',
    hi: "विवेक जिसका सारथी है और मन की लगाम जिसके हाथ में है,\nवह मनुष्य रास्ते के पार पहुँच जाता है: विष्णु के उस परम पद तक।",
    en: "The one whose charioteer is understanding and who holds the reins of the mind\nreaches the end of the road: that highest place of Vishnu.",
  },
  '1.3.10': {
    speaker: 'yama',
    hi: "इंद्रियों से परे उनके विषय हैं; विषयों से परे मन है;\nमन से परे बुद्धि है; बुद्धि से परे महान आत्मा है।",
    en: "Beyond the senses are their objects; beyond the objects is the mind;\nbeyond the mind is the intellect; beyond the intellect is the great Self.",
  },
  '1.3.11': {
    speaker: 'yama',
    hi: "महान से परे अव्यक्त है; अव्यक्त से परे पुरुष है।\nपुरुष से परे कुछ नहीं; वही अंतिम सीमा है, वही परम गति है।",
    en: "Beyond the great is the unmanifest; beyond the unmanifest is the Person.\nBeyond the Person there is nothing; that is the end, the highest goal.",
  },
  '1.3.12': {
    speaker: 'yama',
    hi: "यह आत्मा सब प्राणियों में छिपा है और प्रकट नहीं होता।\nपर सूक्ष्म देखने वाले लोग तीक्ष्ण और सूक्ष्म बुद्धि से इसे देख लेते हैं।",
    en: "This Self, hidden in all beings, does not shine out.\nBut it is seen by those who see the subtle, with a sharp and subtle intellect.",
  },
  '1.3.13': {
    speaker: 'yama',
    hi: "बुद्धिमान मनुष्य वाणी को मन में समेटे, और मन को ज्ञान-आत्मा (बुद्धि) में;\nबुद्धि को महान आत्मा में समेटे, और उसे शांत आत्मा में।",
    en: "The wise one should merge speech in the mind, and the mind in the knowing self;\nthe knowing self in the great Self, and that in the Self of peace.",
  },
  '1.3.14': {
    speaker: 'yama',
    hi: "उठो, जागो, और श्रेष्ठ जनों के पास जाकर समझो।\nज्ञानी कहते हैं कि यह रास्ता छुरे की तेज़ धार जैसा है: चलना कठिन, पार करना कठिन।",
    en: "Arise, awake, go to the great ones and learn.\nThe wise say this path is like the sharp edge of a razor: hard to walk, hard to cross.",
  },
  '1.3.15': {
    speaker: 'yama',
    hi: "जो शब्द, स्पर्श और रूप से रहित है, अविनाशी है, स्वाद और गंध से रहित और नित्य है, जिसका न आदि है न अंत, जो महान से परे और अटल है,\nउसे जान लेने वाला मृत्यु के मुख से छूट जाता है।",
    en: "That which is without sound, touch or form, unchanging, without taste or smell, eternal, without beginning or end, beyond the great, constant:\nhaving known that, one is freed from the mouth of death.",
  },
  '1.3.16': {
    speaker: 'narrator',
    hi: "मृत्यु के कहे हुए नचिकेता के इस सनातन आख्यान को जो बुद्धिमान सुनाता और सुनता है,\nवह ब्रह्मलोक में सम्मान पाता है।",
    en: "The wise person who tells and hears this ancient story of Nachiketa, told by Death,\nis honoured in the world of Brahman.",
  },
  '1.3.17': {
    speaker: 'narrator',
    hi: "जो शुद्ध मन से इस परम रहस्य को ज्ञानियों की सभा में, या श्राद्ध के समय सुनाता है,\nउसे अनंत फल मिलता है। उसे अनंत फल मिलता है।",
    en: "Whoever, with a pure mind, recites this highest secret in a gathering of the wise, or at the time of offerings to the ancestors,\ngains what is endless. He gains what is endless.",
  },
  '2.1.1': {
    speaker: 'yama',
    hi: "स्वयंभू ने इंद्रियों के द्वार बाहर की ओर खोले; इसलिए मनुष्य बाहर देखता है, भीतर के आत्मा को नहीं।\nअमरता चाहने वाले किसी धीर पुरुष ने अपनी आँखें भीतर मोड़ीं और भीतर के आत्मा को देखा।",
    en: "The Self-born pierced the openings of the senses outward; so one sees what is outside, not the Self within.\nSome wise person, wishing for the deathless, turned his eyes around and saw the Self within.",
  },
  '2.1.2': {
    speaker: 'yama',
    hi: "नासमझ लोग बाहर की कामनाओं के पीछे भागते हैं और मृत्यु के फैले हुए जाल में जा पड़ते हैं।\nपर धीर पुरुष अमरता को जानकर, यहाँ की नश्वर चीज़ों में अटल को नहीं खोजते।",
    en: "The childish run after outward desires and walk into the wide-spread net of death.\nBut the wise, knowing the deathless, do not look for the lasting among things that do not last.",
  },
  '2.1.3': {
    speaker: 'yama',
    hi: "जिससे मनुष्य रूप, रस, गंध, शब्द और प्रेम के स्पर्श को जानता है, उसी से वह सब जानता है।\nयहाँ उससे क्या बचा रहता है? यही वह है।",
    en: "That by which one knows form, taste, smell, sounds and the touches of love: by that alone one knows.\nWhat remains here unknown to it? This is that.",
  },
  '2.1.4': {
    speaker: 'yama',
    hi: "जिससे मनुष्य स्वप्न और जाग्रत, दोनों अवस्थाओं को देखता है,\nउस महान, सर्वव्यापी आत्मा को जानकर धीर पुरुष शोक नहीं करता।",
    en: "That by which one sees both the dream state and the waking state:\nknowing that great, all-pervading Self, the wise one does not grieve.",
  },
  '2.1.5': {
    speaker: 'yama',
    hi: "जो इस आत्मा को पास से जानता है, जो कर्मफल का भोक्ता है, जीवन देने वाला है, और बीते व आने वाले का स्वामी है,\nवह फिर किसी से नहीं घबराता। यही वह है।",
    en: "Whoever knows this Self, the eater of honey, the living one close at hand, the lord of what has been and what will be,\nno longer shrinks from anything. This is that.",
  },
  '2.1.6': {
    speaker: 'yama',
    hi: "जो पहले तप से उत्पन्न हुआ, जल से भी पहले जन्मा, जो हृदय की गुफा में प्रवेश करके वहीं रहता है,\nऔर जो सब प्राणियों के बीच देखा जाता है: यही वह है।",
    en: "The one who was born of old from heat, born before the waters, who entered the cave of the heart and dwells there,\nand who is seen through the beings: this is that.",
  },
  '2.1.7': {
    speaker: 'yama',
    hi: "जो प्राण के साथ प्रकट होती है, देवताओं से बनी अदिति, जो हृदय की गुफा में प्रवेश करके वहीं रहती है,\nऔर जो प्राणियों के साथ उत्पन्न हुई: यही वह है।",
    en: "She who arises with the life-breath, Aditi, made of the gods, who entered the cave of the heart and dwells there,\nborn with the beings: this is that.",
  },
  '2.1.8': {
    speaker: 'yama',
    hi: "दो अरणियों में छिपी अग्नि, जो माताओं के गर्भ में शिशु की तरह सँभालकर रखी गई है,\nजिसकी जागे हुए और आहुति देने वाले मनुष्य हर दिन उपासना करते हैं: यही वह है।",
    en: "The fire hidden in the two fire-sticks, well guarded like a child in the womb,\nto be honoured day after day by people who are awake and bring offerings: this is that.",
  },
  '2.1.9': {
    speaker: 'yama',
    hi: "जहाँ से सूर्य उगता है और जहाँ अस्त होता है,\nउसी में सब देवता टिके हैं, और उसके पार कोई नहीं जाता। यही वह है।",
    en: "That from which the sun rises and into which it sets:\nin it all the gods are fixed, and no one goes beyond it. This is that.",
  },
  '2.1.10': {
    speaker: 'yama',
    hi: "जो यहाँ है, वही वहाँ है; जो वहाँ है, वही यहाँ है।\nजो यहाँ अनेक-सा देखता है, वह मृत्यु से मृत्यु को जाता है।",
    en: "What is here is also there; what is there is also here.\nOne who sees many here goes from death to death.",
  },
  '2.1.11': {
    speaker: 'yama',
    hi: "यह केवल मन से ही पाया जाता है: यहाँ अनेक कुछ भी नहीं है।\nजो यहाँ अनेक-सा देखता है, वह मृत्यु से मृत्यु को जाता है।",
    en: "Only by the mind is this to be reached: there is no many here at all.\nOne who sees many here goes from death to death.",
  },
  '2.1.12': {
    speaker: 'yama',
    hi: "अँगूठे जितना पुरुष शरीर के बीच में रहता है; वह बीते और आने वाले का स्वामी है।\nउसे जानकर मनुष्य फिर किसी से नहीं घबराता। यही वह है।",
    en: "The Person, the size of a thumb, dwells in the middle of the body, lord of what has been and what will be.\nKnowing him, one no longer shrinks from anything. This is that.",
  },
  '2.1.13': {
    speaker: 'yama',
    hi: "अँगूठे जितना पुरुष बिना धुएँ की लौ जैसा है; वह बीते और आने वाले का स्वामी है।\nवही आज है, वही कल भी रहेगा। यही वह है।",
    en: "The Person, the size of a thumb, is like a flame without smoke, lord of what has been and what will be.\nHe is today, and he is tomorrow. This is that.",
  },
  '2.1.14': {
    speaker: 'yama',
    hi: "जैसे ऊँची चोटी पर बरसा पानी पहाड़ों पर चारों ओर बह जाता है,\nवैसे ही जो चीज़ों को अलग-अलग देखता है, वह उन्हीं के पीछे भागता रहता है।",
    en: "As rain that falls on a high peak runs down the slopes in all directions,\nso one who sees things as separate runs after them alone.",
  },
  '2.1.15': {
    speaker: 'yama',
    hi: "जैसे शुद्ध जल में डाला गया शुद्ध जल वैसा ही हो जाता है,\nहे गौतम, वैसे ही जानने वाले मुनि का आत्मा हो जाता है।",
    en: "As pure water poured into pure water becomes the same,\nso becomes the Self of the sage who knows, O Gautama.",
  },
  '2.2.1': {
    speaker: 'yama',
    hi: "ग्यारह द्वारों वाला एक नगर है, जो उस अजन्मे का है जिसकी चेतना कभी टेढ़ी नहीं होती।\nउसका ध्यान करने वाला शोक नहीं करता, और मुक्त होकर सचमुच मुक्त हो जाता है। यही वह है।",
    en: "There is a city of eleven gates belonging to the unborn one whose awareness is never bent.\nOne who attends to it does not grieve and, being free, is freed indeed. This is that.",
  },
  '2.2.2': {
    speaker: 'yama',
    hi: "वह निर्मल आकाश में हंस है, अंतरिक्ष में वसु है, वेदी पर होता है, घर में अतिथि है।\nवह मनुष्यों में है, देवताओं में है, सत्य में है, आकाश में है; वह जल से, पृथ्वी से, सत्य से और पर्वतों से जन्मा है। वह सत्य है, महान है।",
    en: "He is the swan in the clear sky, the bright one in the air, the priest at the altar, the guest in the house.\nHe is in people, in the gods, in truth and in space; born of water, of earth, of truth and of the mountains. He is the truth, the great.",
  },
  '2.2.3': {
    speaker: 'yama',
    hi: "वह प्राण को ऊपर की ओर ले जाता है और अपान को नीचे की ओर फेंकता है।\nबीच में बैठे उस वामन की सब देवता उपासना करते हैं।",
    en: "He sends the out-breath upward and throws the in-breath downward.\nAll the gods honour the dwarf seated in the middle.",
  },
  '2.2.4': {
    speaker: 'yama',
    hi: "शरीर में रहने वाला यह देही जब ढीला पड़कर शरीर से छूट जाता है,\nतब यहाँ क्या बचता है? यही वह है।",
    en: "When this embodied one, dwelling in the body, slips away and is freed from the body,\nwhat remains here? This is that.",
  },
  '2.2.5': {
    speaker: 'yama',
    hi: "कोई भी मनुष्य न प्राण से जीता है, न अपान से।\nवे किसी और से जीते हैं, जिस पर ये दोनों टिके हैं।",
    en: "No mortal lives by the out-breath or the in-breath.\nThey live by another, on which these two depend.",
  },
  '2.2.6': {
    speaker: 'yama',
    hi: "सुनो, अब मैं तुम्हें यह रहस्य बताता हूँ, वह सनातन ब्रह्म,\nऔर हे गौतम, मरने के बाद आत्मा का क्या होता है।",
    en: "Come, I will tell you this secret, the eternal Brahman,\nand what becomes of the Self after death, O Gautama.",
  },
  '2.2.7': {
    speaker: 'yama',
    hi: "कुछ देहधारी शरीर पाने के लिए किसी गर्भ में प्रवेश करते हैं; कुछ स्थावर (अचल) रूप में चले जाते हैं,\nजैसा जिसका कर्म और जैसा जिसका ज्ञान।",
    en: "Some embodied ones enter a womb to take a body; others pass into what does not move,\naccording to their deeds and according to what they have learned.",
  },
  '2.2.8': {
    speaker: 'yama',
    hi: "सोए हुओं में जो पुरुष जागता रहता है और एक के बाद एक कामना रचता है, वही शुद्ध है, वही ब्रह्म है, वही अमृत कहलाता है।\nसब लोक उसी में टिके हैं, और उसके पार कोई नहीं जाता। यही वह है।",
    en: "The Person who stays awake in those who sleep, shaping desire after desire: that alone is the pure, that is Brahman, that is called the deathless.\nIn it all the worlds rest, and no one goes beyond it. This is that.",
  },
  '2.2.9': {
    speaker: 'yama',
    hi: "जैसे एक ही अग्नि संसार में प्रवेश करके हर वस्तु के रूप जैसी हो जाती है,\nवैसे ही सब प्राणियों के भीतर का एक आत्मा हर रूप जैसा हो जाता है, और उनके बाहर भी है।",
    en: "As the one fire, entering the world, takes the form of each thing it burns,\nso the one Self within all beings takes the form of each, and is also outside them.",
  },
  '2.2.10': {
    speaker: 'yama',
    hi: "जैसे एक ही वायु संसार में प्रवेश करके हर वस्तु के रूप जैसी हो जाती है,\nवैसे ही सब प्राणियों के भीतर का एक आत्मा हर रूप जैसा हो जाता है, और उनके बाहर भी है।",
    en: "As the one air, entering the world, takes the form of each thing it fills,\nso the one Self within all beings takes the form of each, and is also outside them.",
  },
  '2.2.11': {
    speaker: 'yama',
    hi: "जैसे सूर्य सारे जगत की आँख होकर भी आँखों से दिखने वाले बाहरी दोषों से मैला नहीं होता,\nवैसे ही सब प्राणियों के भीतर का एक आत्मा जगत के दुख से नहीं छुआ जाता, क्योंकि वह उससे बाहर है।",
    en: "As the sun, the eye of the whole world, is not stained by the outer faults that eyes see,\nso the one Self within all beings is not stained by the sorrow of the world, being outside it.",
  },
  '2.2.12': {
    speaker: 'yama',
    hi: "एक ही सबको वश में रखने वाला, सब प्राणियों के भीतर का आत्मा, जो अपने एक रूप को अनेक बना लेता है,\nउसे अपने भीतर बैठा देखने वाले धीर पुरुषों को ही सदा रहने वाला सुख मिलता है, दूसरों को नहीं।",
    en: "The one ruler, the Self within all beings, who makes his one form into many:\nthe wise who see him dwelling in themselves have lasting happiness, and no others.",
  },
  '2.2.13': {
    speaker: 'yama',
    hi: "जो अनित्यों में नित्य है, चेतन प्राणियों की चेतना है, और अकेला होकर बहुतों की कामनाएँ पूरी करता है,\nउसे अपने भीतर बैठा देखने वाले धीर पुरुषों को ही सदा रहने वाली शांति मिलती है, दूसरों को नहीं।",
    en: "The lasting among things that do not last, the awareness in all that is aware, the one among many who fulfils their desires:\nthe wise who see him dwelling in themselves have lasting peace, and no others.",
  },
  '2.2.14': {
    speaker: 'nachiketa',
    hi: "\"यही वह है,\" ऐसा वे उस परम सुख को मानते हैं, जिसे इशारे से बताया नहीं जा सकता।\nतो मैं उसे कैसे जानूँ? वह स्वयं चमकता है, या किसी दूसरे के प्रकाश से चमकता है?",
    en: "\"This is that\": so they think of the highest joy, which cannot be pointed out.\nHow then may I know it? Does it shine by itself, or does it shine by another light?",
  },
  '2.2.15': {
    speaker: 'yama',
    hi: "वहाँ न सूर्य चमकता है, न चाँद-तारे, न ये बिजलियाँ; फिर यह अग्नि कहाँ?\nउसी के चमकने से सब कुछ चमकता है; उसी के प्रकाश से यह सब प्रकाशित है।",
    en: "There the sun does not shine, nor the moon and stars, nor this lightning; how could this fire?\nEverything shines only after that shining; by its light all this is lit.",
  },
  '2.3.1': {
    speaker: 'yama',
    hi: "ऊपर जड़ और नीचे शाखाओं वाला यह सनातन पीपल का वृक्ष है। वही शुद्ध है, वही ब्रह्म है, वही अमृत कहलाता है।\nसब लोक उसी में टिके हैं, और उसके पार कोई नहीं जाता। यही वह है।",
    en: "With its root above and branches below, this is the ancient fig tree. That alone is the pure, that is Brahman, that is called the deathless.\nIn it all the worlds rest, and no one goes beyond it. This is that.",
  },
  '2.3.2': {
    speaker: 'yama',
    hi: "यह सारा जगत, जो कुछ भी है, उसी प्राण में से निकला है और उसी में चलता है। वह बड़ा भय है, उठा हुआ वज्र है।\nजो इसे जानते हैं, वे अमर हो जाते हैं।",
    en: "This whole world, whatever there is, moves in the life-breath from which it came. It is a great terror, a thunderbolt raised to strike.\nThose who know this become deathless.",
  },
  '2.3.3': {
    speaker: 'yama',
    hi: "इसी के भय से अग्नि तपती है; इसी के भय से सूर्य तपता है;\nइसी के भय से इंद्र, वायु और पाँचवीं मृत्यु अपने काम पर दौड़ते हैं।",
    en: "From fear of it fire burns; from fear the sun gives heat;\nfrom fear Indra and Vayu, and Death as the fifth, run their course.",
  },
  '2.3.4': {
    speaker: 'yama',
    hi: "यदि मनुष्य शरीर छूटने से पहले यहीं इसे जान सके, [तो मुक्त हो जाता है; नहीं तो]\nउसे रचे हुए लोकों में फिर शरीर धारण करना पड़ता है।",
    en: "If one can know it here, before the body falls away, [one is freed; if not,]\none has to take a body again in the worlds of creation.",
  },
  '2.3.5': {
    speaker: 'yama',
    hi: "जैसे दर्पण में, वैसे अपने भीतर दिखता है; जैसे स्वप्न में, वैसे पितृलोक में;\nजैसे जल में धुँधला-सा, वैसे गंधर्वलोक में; और जैसे धूप और छाया, वैसे ब्रह्मलोक में।",
    en: "As in a mirror, so it is seen in oneself; as in a dream, so in the world of the ancestors;\nas in water, dimly, so in the world of the gandharvas; as light and shade, so in the world of Brahman.",
  },
  '2.3.6': {
    speaker: 'yama',
    hi: "इंद्रियों का स्वभाव अलग-अलग है, वे उदय और अस्त होती हैं, और अलग-अलग उत्पन्न होती हैं,\nयह जानकर धीर पुरुष शोक नहीं करता।",
    en: "Knowing that the senses are separate in nature, that they rise and set, and that they arise separately,\nthe wise one does not grieve.",
  },
  '2.3.7': {
    speaker: 'yama',
    hi: "इंद्रियों से परे मन है; मन से ऊपर बुद्धि (सत्त्व) है;\nबुद्धि से ऊपर महान आत्मा है; महान से ऊपर अव्यक्त है।",
    en: "Beyond the senses is the mind; higher than the mind is the intellect;\nabove the intellect is the great Self; higher than the great is the unmanifest.",
  },
  '2.3.8': {
    speaker: 'yama',
    hi: "अव्यक्त से परे पुरुष है, जो सर्वव्यापी है और जिसका कोई चिह्न नहीं।\nउसे जानकर प्राणी मुक्त हो जाता है और अमरता पाता है।",
    en: "Beyond the unmanifest is the Person, all-pervading and without any mark.\nKnowing him, a creature is freed and reaches the deathless.",
  },
  '2.3.9': {
    speaker: 'yama',
    hi: "उसका रूप दृष्टि के सामने नहीं ठहरता; कोई उसे आँख से नहीं देखता।\nवह हृदय से, सूझ से और मन से जाना जाता है। जो इसे जानते हैं, वे अमर हो जाते हैं।",
    en: "His form does not stand within sight; no one sees him with the eye.\nHe is grasped by the heart, by insight, by the mind. Those who know this become deathless.",
  },
  '2.3.10': {
    speaker: 'yama',
    hi: "जब पाँचों इंद्रियाँ मन के साथ ठहर जाती हैं और बुद्धि भी हलचल नहीं करती, उसे परम गति कहते हैं।",
    en: "When the five senses rest together with the mind, and the intellect too does not stir, that is called the highest state.",
  },
  '2.3.11': {
    speaker: 'yama',
    hi: "इंद्रियों को स्थिर थामे रखना ही योग माना जाता है।\nतब साधक सजग हो जाता है, क्योंकि योग आता भी है और चला भी जाता है।",
    en: "This steady holding of the senses is what they call yoga.\nThen one becomes watchful, for yoga comes and goes.",
  },
  '2.3.12': {
    speaker: 'yama',
    hi: "वह न वाणी से पाया जा सकता है, न मन से, न आँख से।\n\"वह है,\" ऐसा कहने वाले के सिवा उसे कोई कैसे जान सकता है?",
    en: "He cannot be reached by speech, by the mind or by the eye.\nHow can he be known, except by one who says \"He is\"?",
  },
  '2.3.13': {
    speaker: 'yama',
    hi: "उसे \"वह है\" इस रूप में जानना चाहिए, और उसके वास्तविक स्वरूप में भी।\nइन दोनों में, जो उसे \"वह है\" के रूप में जान लेता है, उसके सामने उसका वास्तविक स्वरूप खुल जाता है।",
    en: "He is to be known as \"He is\", and also in his true nature.\nOf these two, when he is known as \"He is\", his true nature becomes clear.",
  },
  '2.3.14': {
    speaker: 'yama',
    hi: "जब हृदय में बसी सारी कामनाएँ छूट जाती हैं,\nतब मरणशील मनुष्य अमर हो जाता है और यहीं ब्रह्म को पा लेता है।",
    en: "When all the desires that dwell in the heart fall away,\nthen the mortal becomes deathless and reaches Brahman here.",
  },
  '2.3.15': {
    speaker: 'yama',
    hi: "जब यहीं हृदय की सारी गाँठें कट जाती हैं,\nतब मरणशील मनुष्य अमर हो जाता है। बस इतनी ही शिक्षा है।",
    en: "When all the knots of the heart are cut here,\nthen the mortal becomes deathless. This much is the teaching.",
  },
  '2.3.16': {
    speaker: 'yama',
    hi: "हृदय की एक सौ एक नाड़ियाँ हैं; उनमें से एक सिर के शिखर की ओर निकलती है।\nउससे ऊपर जाकर मनुष्य अमरता पाता है; बाकी नाड़ियाँ हर दिशा में ले जाती हैं।",
    en: "A hundred and one are the channels of the heart; one of them goes up to the crown of the head.\nGoing up by it, one reaches the deathless; the others lead out in all directions.",
  },
  '2.3.17': {
    speaker: 'yama',
    hi: "अँगूठे जितना पुरुष, भीतर का आत्मा, सदा लोगों के हृदय में बैठा है। उसे धैर्य से अपने शरीर से अलग पहचानो, जैसे मूँज से उसकी सींक निकाली जाती है।\nउसे शुद्ध और अमृत जानो। उसे शुद्ध और अमृत जानो।",
    en: "The Person, the size of a thumb, the inner Self, is always seated in the hearts of people. Draw him out of your own body with steadiness, like the stalk from a blade of grass.\nKnow him as the pure, the deathless. Know him as the pure, the deathless.",
  },
  '2.3.18': {
    speaker: 'narrator',
    hi: "तब नचिकेता ने मृत्यु की बताई हुई यह विद्या और योग की पूरी विधि पाकर ब्रह्म को पा लिया; वह निर्मल और मृत्यु से मुक्त हो गया।\nजो कोई दूसरा भी भीतर के आत्मा को इस तरह जानेगा, वह भी ऐसा ही होगा।",
    en: "Then Nachiketa, having received this knowledge taught by Death, and the whole method of yoga, reached Brahman and became free of stain and free of death.\nSo will any other who knows the inner Self in this way.",
  },
};
