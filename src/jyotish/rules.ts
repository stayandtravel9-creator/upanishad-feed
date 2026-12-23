import { Bi, BookId } from '../types';
import { Graha } from './astro';

// The rule library. Each rule is one statement of the Parashari jyotish tradition, with the
// condition in the chart that brings it up, what to do and avoid, and (only where the theme
// truly matches) a verse from the texts in this app.
//
// IMPORTANT: these rules were drafted from general knowledge of the tradition. They have NOT
// been checked line by line against the Sanskrit texts. Every rule starts as "not reviewed";
// a practising jyotishi should read each one, correct it in Editor > Jyotish, and mark it
// reviewed. The section stays hidden from readers until the editor turns it on.
//
// Wording rules for this file:
//   - say what the tradition associates with a placement; never state an event as certain
//   - no predictions of divorce, death, illness or loss, and no dates for events
//   - "do" and "avoid" are conduct, not rituals, gems or paid remedies
//   - a verse is linked for its theme only; the Gita and the Upanishads do not teach astrology

export type Topic = 'career' | 'relationship';
export type When =
  | { kind: 'lordIn'; lordOf: number; house: number } // the lord of house `lordOf` sits in `house`
  | { kind: 'grahaIn'; graha: Graha; house: number } // a graha sits in `house`
  | { kind: 'dasha'; graha: Graha }; // the mahadasha running now
export type VerseLink = { book: BookId; ref: string; why: Bi };
export type Rule = { id: string; topic: Topic; group: string; when: When; says: Bi; do: Bi; avoid: Bi; verse?: VerseLink };
export type Group = { id: string; topic: Topic; title: Bi; source: Bi };

const BPHS = { hi: 'पाराशरी परंपरा · बृहत् पाराशर होरा शास्त्र, भावेश-फल', en: 'Parashari tradition · Brihat Parashara Hora Shastra, effects of the house lords' };
const PHALA = { hi: 'पाराशरी परंपरा · फलदीपिका और सारावली, भावों में ग्रहों के फल', en: 'Parashari tradition · Phaladeepika and Saravali, grahas in the houses' };
const DASHA = { hi: 'पाराशरी परंपरा · विंशोत्तरी दशा', en: 'Parashari tradition · Vimshottari dasha' };

export const groups: Group[] = [
  { id: 'c-lord10', topic: 'career', title: { hi: 'दशम भाव का स्वामी कहाँ बैठा है', en: 'Where the lord of the 10th house sits' }, source: BPHS },
  { id: 'c-in10', topic: 'career', title: { hi: 'दशम भाव में बैठे ग्रह', en: 'Grahas in the 10th house' }, source: PHALA },
  { id: 'c-dasha', topic: 'career', title: { hi: 'अभी चल रही महादशा', en: 'The mahadasha running now' }, source: DASHA },
  { id: 'r-lord7', topic: 'relationship', title: { hi: 'सप्तम भाव का स्वामी कहाँ बैठा है', en: 'Where the lord of the 7th house sits' }, source: BPHS },
  { id: 'r-in7', topic: 'relationship', title: { hi: 'सप्तम भाव में बैठे ग्रह', en: 'Grahas in the 7th house' }, source: PHALA },
  { id: 'r-dasha', topic: 'relationship', title: { hi: 'अभी चल रही महादशा', en: 'The mahadasha running now' }, source: DASHA },
];

const G = (hi: string, en: string): Bi => ({ hi, en });
const gita = (ref: string, hi: string, en: string): VerseLink => ({ book: 'gita', ref, why: { hi, en } });
const katha = (ref: string, hi: string, en: string): VerseLink => ({ book: 'katha', ref, why: { hi, en } });

// ---------------------------------------------------------------------------------------
// CAREER 1: the lord of the 10th house (work, action, standing) by the house it sits in
// ---------------------------------------------------------------------------------------
const lord10: Rule[] = [
  {
    id: 'c-lord10-1', topic: 'career', group: 'c-lord10', when: { kind: 'lordIn', lordOf: 10, house: 1 },
    says: G('परंपरा इसे अपने बल पर खड़े होने का योग मानती है: काम और पहचान एक-दूसरे से जुड़े रहते हैं, और उन्नति अपनी ही मेहनत से आती है।', 'The tradition reads this as a self-made path: work and identity are tied together, and the rise comes through your own effort.'),
    do: G('ऐसा काम चुनो जिस पर तुम्हारा नाम हो। कौशल को रोज़ थोड़ा-थोड़ा बढ़ाओ।', 'Choose work that carries your own name. Build one skill a little every day.'),
    avoid: G('काम को ही अपना पूरा परिचय मत बना लो। पद घटे तो ख़ुद को घटा हुआ मत मानो।', 'Do not let work become your whole identity. When the role shrinks, do not count yourself smaller.'),
    verse: gita('2.47', 'तुम्हारा अधिकार कर्म पर है, फल पर नहीं: अपने बल पर चलने वाले के लिए यही सहारा है।', 'Your claim is on the work, not on its fruit: the support a self-made person needs.'),
  },
  {
    id: 'c-lord10-2', topic: 'career', group: 'c-lord10', when: { kind: 'lordIn', lordOf: 10, house: 2 },
    says: G('यहाँ काम को वाणी, परिवार और धन से जोड़ा जाता है: बोलकर, सिखाकर, व्यापार या वित्त से कमाई का संकेत माना जाता है।', 'Here work is linked with speech, family and wealth: earning through speaking, teaching, trade or finance is what the tradition associates with it.'),
    do: G('अपनी बोलने की कला पर काम करो। आमदनी का सीधा हिसाब रखो।', 'Train how you speak. Keep a plain record of what you earn.'),
    avoid: G('कड़वी वाणी से बचो। केवल जोड़ने के लिए मत जियो।', 'Avoid harsh speech. Do not live only to accumulate.'),
    verse: katha('1.1.27', 'मनुष्य धन से तृप्त नहीं होता: कमाई साधन है, मंज़िल नहीं।', 'A person is not satisfied by wealth: earning is a means, not the destination.'),
  },
  {
    id: 'c-lord10-3', topic: 'career', group: 'c-lord10', when: { kind: 'lordIn', lordOf: 10, house: 3 },
    says: G('परंपरा इसे पराक्रम का योग कहती है: लेखन, संवाद, छोटी यात्राओं और अपनी पहल से बढ़ने वाला काम।', 'The tradition calls this a placement of effort and courage: work that grows through writing, communication, short journeys and your own initiative.'),
    do: G('एक हुनर चुनकर उसमें लगातार अभ्यास करो। पहला कदम ख़ुद उठाओ।', 'Pick one craft and practise it steadily. Take the first step yourself.'),
    avoid: G('बहुत-से छोटे कामों में ताक़त मत बिखेरो।', 'Do not scatter your strength across many small ventures.'),
    verse: gita('2.41', 'निश्चय वाली बुद्धि एक होती है; बिखरे मन की शाखाएँ अनंत हैं।', 'The resolute mind is single; the undecided mind branches without end.'),
  },
  {
    id: 'c-lord10-4', topic: 'career', group: 'c-lord10', when: { kind: 'lordIn', lordOf: 10, house: 4 },
    says: G('काम का संबंध घर, भूमि, वाहन, शिक्षा या माता से जोड़ा जाता है; सुख और सम्मान के साथ काम करने का संकेत माना जाता है।', 'Work is linked with home, land, vehicles, education or the mother; the tradition associates it with comfort and respect in one\'s work.'),
    do: G('ऐसा काम खोजो जो लोगों को आधार या शिक्षा दे। घर में काम की एक तय जगह रखो।', 'Look for work that gives people a foundation or an education. Keep a fixed place for work at home.'),
    avoid: G('आराम को मेहनत की जगह मत लेने दो।', 'Do not let comfort take the place of effort.'),
  },
  {
    id: 'c-lord10-5', topic: 'career', group: 'c-lord10', when: { kind: 'lordIn', lordOf: 10, house: 5 },
    says: G('यहाँ काम बुद्धि से जुड़ता है: सलाह, शिक्षण, रचना और अच्छे निर्णय से आगे बढ़ने का योग माना जाता है।', 'Here work is joined to intelligence: advising, teaching, creating and rising through sound judgement.'),
    do: G('जो सीखा है उसे सिखाओ। बड़े निर्णय लिखकर, सोचकर लो।', 'Teach what you have learned. Take large decisions in writing, after thought.'),
    avoid: G('सट्टे और जल्दी के दाँव से बचो।', 'Avoid speculation and quick bets.'),
    verse: gita('2.50', 'कर्म में कुशलता ही योग है: बुद्धि से किया गया काम बाँधता नहीं।', 'Skill in action is yoga: work done with understanding does not bind.'),
  },
  {
    id: 'c-lord10-6', topic: 'career', group: 'c-lord10', when: { kind: 'lordIn', lordOf: 10, house: 6 },
    says: G('परंपरा यहाँ सेवा, प्रतिस्पर्धा और दबाव वाला काम देखती है: विरोध और अड़चनों को पार करके उन्नति।', 'The tradition sees work of service, competition and pressure here: a rise that comes by getting past opposition and obstacles.'),
    do: G('रोज़ का काम अनुशासन से करो। कठिन काम को पहले निपटाओ।', 'Do the daily work with discipline. Finish the hard task first.'),
    avoid: G('दफ़्तर में दुश्मनी मत पालो। झगड़े को जीत मत समझो।', 'Do not nurse enmity at work. Do not mistake a quarrel for a win.'),
    verse: gita('2.38', 'सुख-दुःख, लाभ-हानि, जय-पराजय को समान रखकर काम में लगो।', 'Hold pleasure and pain, gain and loss, victory and defeat alike, and then engage.'),
  },
  {
    id: 'c-lord10-7', topic: 'career', group: 'c-lord10', when: { kind: 'lordIn', lordOf: 10, house: 7 },
    says: G('काम साझेदारी, व्यापार, ग्राहकों और यात्रा से जुड़ता है; जीवनसाथी का काम में सहयोग भी इससे जोड़ा जाता है।', 'Work is tied to partnership, trade, clients and travel; the tradition also links it with a spouse who supports the work.'),
    do: G('साझेदारी में हर बात लिखकर तय करो। ग्राहक की बात पूरी सुनो।', 'Put every term of a partnership in writing. Hear the client out fully.'),
    avoid: G('पूरी तरह किसी एक साझेदार पर निर्भर मत रहो।', 'Do not depend wholly on one partner.'),
  },
  {
    id: 'c-lord10-8', topic: 'career', group: 'c-lord10', when: { kind: 'lordIn', lordOf: 10, house: 8 },
    says: G('परंपरा यहाँ काम में रुकावट और अचानक बदलाव पढ़ती है; शोध, जाँच और गहराई वाले काम के अनुकूल माना जाता है।', 'The tradition reads breaks and sudden changes in work here; it is held to suit research, investigation and work that goes deep.'),
    do: G('ऐसा हुनर रखो जो नौकरी बदलने पर भी साथ चले। बचत का एक हिस्सा अलग रखो।', 'Keep a skill that travels with you when the job changes. Set a part of your savings aside.'),
    avoid: G('छोटे रास्ते और छिपे लेन-देन से बचो।', 'Avoid shortcuts and hidden dealings.'),
    verse: gita('2.14', 'जो आता-जाता है, वह टिकता नहीं: उसे सहना सीखो।', 'What comes and goes does not last: learn to bear it.'),
  },
  {
    id: 'c-lord10-9', topic: 'career', group: 'c-lord10', when: { kind: 'lordIn', lordOf: 10, house: 9 },
    says: G('धर्म और कर्म का यह मेल परंपरा में बहुत शुभ माना गया है: गुरु, पिता, उच्च शिक्षा और मार्गदर्शन से जुड़ा काम।', 'This meeting of dharma and action is held very favourable in the tradition: work joined to teachers, the father, higher learning and guiding others.'),
    do: G('एक अच्छे मार्गदर्शक के पास सीखो। काम को अपने मूल्यों के अनुसार चुनो।', 'Learn under a good mentor. Choose work that fits your values.'),
    avoid: G('भाग्य के भरोसे मेहनत मत छोड़ो।', 'Do not stop working because luck seems to be on your side.'),
    verse: gita('2.31', 'अपने धर्म को देखकर डगमगाना उचित नहीं।', 'Looking at your own duty, you should not waver.'),
  },
  {
    id: 'c-lord10-10', topic: 'career', group: 'c-lord10', when: { kind: 'lordIn', lordOf: 10, house: 10 },
    says: G('दशमेश अपने ही घर में बलवान माना जाता है: काम में दक्षता, स्थिर पद और सम्मान का संकेत।', 'The 10th lord in its own house is counted strong: ability in work, a steady position and respect.'),
    do: G('ज़िम्मेदारी माँगो और उसे निभाओ। अपने काम का स्तर ख़ुद तय करो।', 'Ask for responsibility and carry it. Set the standard of your work yourself.'),
    avoid: G('पद का घमंड मत करो।', 'Do not grow proud of position.'),
    verse: gita('2.48', 'सफलता और असफलता में समान रहकर कर्म करो।', 'Act while staying even in success and in failure.'),
  },
  {
    id: 'c-lord10-11', topic: 'career', group: 'c-lord10', when: { kind: 'lordIn', lordOf: 10, house: 11 },
    says: G('परंपरा यहाँ काम से अच्छे लाभ, मित्रों और बड़े समूहों के सहयोग का योग देखती है।', 'The tradition sees good gains from work here, and help from friends and large groups.'),
    do: G('अच्छे लोगों का दायरा बनाओ और उसमें अपना हिस्सा दो।', 'Build a circle of capable people and give your share to it.'),
    avoid: G('केवल लाभ के लिए काम मत चुनो।', 'Do not choose work for gain alone.'),
    verse: gita('2.47', 'फल को कर्म का कारण मत बनाओ।', 'Do not let the fruit be your reason for acting.'),
  },
  {
    id: 'c-lord10-12', topic: 'career', group: 'c-lord10', when: { kind: 'lordIn', lordOf: 10, house: 12 },
    says: G('काम जन्मस्थान से दूर, विदेश, अस्पताल, आश्रम या पर्दे के पीछे की भूमिकाओं से जोड़ा जाता है; ख़र्च अधिक माना जाता है।', 'Work is linked with places far from birth, foreign lands, hospitals, ashrams or roles behind the scenes; expenses are held to run high.'),
    do: G('दूर के अवसरों को खुले मन से देखो। ख़र्च का महीने भर का हिसाब रखो।', 'Look at distant opportunities with an open mind. Keep a monthly account of spending.'),
    avoid: G('अकेले पड़कर काम मत करो। लापरवाह ख़र्च से बचो।', 'Do not work in isolation. Avoid careless spending.'),
    verse: gita('2.71', 'जो "मेरा" छोड़कर चलता है, वही शांति पाता है।', 'The one who moves without "mine" finds peace.'),
  },
];

// ---------------------------------------------------------------------------------------
// CAREER 2: grahas sitting in the 10th house
// ---------------------------------------------------------------------------------------
const in10: Rule[] = [
  {
    id: 'c-in10-sun', topic: 'career', group: 'c-in10', when: { kind: 'grahaIn', graha: 'sun', house: 10 },
    says: G('दशम में सूर्य को परंपरा बलवान मानती है: अधिकार, नेतृत्व, शासन से जुड़ा काम और पहचान।', 'The Sun in the 10th is counted strong: authority, leadership, work connected with government, and recognition.'),
    do: G('नेतृत्व की भूमिका लो। निर्णय की ज़िम्मेदारी ख़ुद उठाओ।', 'Take the leading role. Own the responsibility for decisions.'),
    avoid: G('वरिष्ठों से अहंकार की टक्कर मत लो।', 'Do not let ego set you against your seniors.'),
  },
  {
    id: 'c-in10-moon', topic: 'career', group: 'c-in10', when: { kind: 'grahaIn', graha: 'moon', house: 10 },
    says: G('दशम में चंद्र को लोगों के बीच का काम, लोकप्रियता, देखभाल और बदलते कार्यक्षेत्र से जोड़ा जाता है।', 'The Moon in the 10th is linked with work among the public, popularity, care for others, and a field of work that changes.'),
    do: G('ऐसा काम चुनो जहाँ लोगों से सीधा संबंध हो। एक तय दिनचर्या रखो।', 'Choose work with direct contact with people. Keep a fixed routine.'),
    avoid: G('मन के उतार-चढ़ाव से काम मत बदलो।', 'Do not change your work with every change of mood.'),
    verse: gita('2.66', 'जिसका मन स्थिर नहीं, उसे न शांति है, न सुख।', 'One whose mind is unsteady has neither peace nor happiness.'),
  },
  {
    id: 'c-in10-mars', topic: 'career', group: 'c-in10', when: { kind: 'grahaIn', graha: 'mars', house: 10 },
    says: G('दशम में मंगल भी बलवान माना जाता है: ऊर्जा, साहस, तकनीकी, भूमि, सुरक्षा या शल्य जैसे काम।', 'Mars in the 10th is also counted strong: energy, courage, and work in engineering, land, security or surgery.'),
    do: G('ऐसा काम लो जिसमें मेहनत और जोखिम उठाने का साहस लगे। शरीर को रोज़ थकाओ।', 'Take work that needs effort and the courage to take risks. Tire the body every day.'),
    avoid: G('क्रोध और जल्दबाज़ी में निर्णय मत लो।', 'Do not decide in anger or in haste.'),
    verse: gita('2.63', 'क्रोध से भ्रम, भ्रम से स्मृति का नाश, और उससे बुद्धि का नाश होता है।', 'From anger comes confusion, from confusion loss of memory, and from that the ruin of understanding.'),
  },
  {
    id: 'c-in10-mercury', topic: 'career', group: 'c-in10', when: { kind: 'grahaIn', graha: 'mercury', house: 10 },
    says: G('दशम में बुध व्यापार, लेखन, हिसाब, शिक्षण और संवाद वाले काम से जोड़ा जाता है; कई हुनर एक साथ।', 'Mercury in the 10th is linked with commerce, writing, accounts, teaching and communication; several skills at once.'),
    do: G('लिखो, समझाओ, जोड़ो। अपने हुनरों में से एक को मुख्य बनाओ।', 'Write, explain, connect. Make one of your skills the main one.'),
    avoid: G('चतुराई को ईमानदारी की जगह मत दो।', 'Do not let cleverness stand in for honesty.'),
  },
  {
    id: 'c-in10-jupiter', topic: 'career', group: 'c-in10', when: { kind: 'grahaIn', graha: 'jupiter', house: 10 },
    says: G('दशम में गुरु सम्मान, सलाह, शिक्षण, न्याय और अच्छे आचरण से चलने वाले काम का संकेत माना जाता है।', 'Jupiter in the 10th is read as respect, and work in advising, teaching or law that rests on good conduct.'),
    do: G('जो जानते हो, उसे बाँटो। अपने काम में नीति को पहले रखो।', 'Share what you know. Put ethics first in your work.'),
    avoid: G('उपदेश देने और निश्चिंत बैठ जाने से बचो।', 'Avoid preaching, and avoid settling into complacency.'),
  },
  {
    id: 'c-in10-venus', topic: 'career', group: 'c-in10', when: { kind: 'grahaIn', graha: 'venus', house: 10 },
    says: G('दशम में शुक्र कला, सौंदर्य, डिज़ाइन, सुविधा और लोगों से मधुर व्यवहार वाले काम से जोड़ा जाता है।', 'Venus in the 10th is linked with art, beauty, design, comfort and work done through pleasant dealings with people.'),
    do: G('अपने काम में सुंदरता और सलीक़ा लाओ। संबंधों को सँभालकर रखो।', 'Bring beauty and finish to your work. Look after your working relationships.'),
    avoid: G('हर बार आसान रास्ता मत चुनो।', 'Do not take the easy road every time.'),
  },
  {
    id: 'c-in10-saturn', topic: 'career', group: 'c-in10', when: { kind: 'grahaIn', graha: 'saturn', house: 10 },
    says: G('दशम में शनि को परंपरा धीमी पर ठोस उन्नति से जोड़ती है: लंबी मेहनत, ज़िम्मेदारी और बहुतों की सेवा।', 'The tradition links Saturn in the 10th with a slow but solid rise: long labour, responsibility and service to many.'),
    do: G('वर्षों की योजना बनाओ। जो उबाऊ है, उसे भी पूरा करो।', 'Plan in years. Finish the dull parts too.'),
    avoid: G('छोटा रास्ता मत लो; अधीर मत हो।', 'Take no shortcuts; do not be impatient.'),
    verse: gita('2.40', 'इस मार्ग में किया गया प्रयास नष्ट नहीं होता।', 'On this path no effort is lost.'),
  },
  {
    id: 'c-in10-rahu', topic: 'career', group: 'c-in10', when: { kind: 'grahaIn', graha: 'rahu', house: 10 },
    says: G('दशम में राहु को लीक से हटकर काम, तकनीक, विदेश से संबंध, बड़ी महत्वाकांक्षा और अचानक उठान से जोड़ा जाता है।', 'Rahu in the 10th is linked with unconventional work, technology, foreign connections, large ambition and a sudden rise.'),
    do: G('नए क्षेत्र में जाओ, पर हर दावे को परखकर। अपनी बात और काम में फ़र्क़ मत रखो।', 'Go into new fields, but test every claim. Keep no gap between what you say and what you do.'),
    avoid: G('क्षमता से अधिक मत फैलो। दिखावे और छल से दूर रहो।', 'Do not overreach. Stay away from show and deception.'),
    verse: katha('1.2.2', 'श्रेय और प्रेय दोनों सामने आते हैं; समझदार परखकर श्रेय चुनता है।', 'The good and the pleasant both arrive; the wise examine them and choose the good.'),
  },
  {
    id: 'c-in10-ketu', topic: 'career', group: 'c-in10', when: { kind: 'grahaIn', graha: 'ketu', house: 10 },
    says: G('दशम में केतु को पद से विरक्ति, सूक्ष्म या आध्यात्मिक काम और दिशा को लेकर अनिश्चय से जोड़ा जाता है।', 'Ketu in the 10th is linked with detachment from status, precise or spiritual work, and uncertainty about direction.'),
    do: G('जो काम हाथ में है, उसे पूरा करके ही अगला उठाओ।', 'Finish the work in hand before picking up the next.'),
    avoid: G('बीच में छोड़ देने की आदत से बचो।', 'Avoid the habit of leaving things halfway.'),
    verse: gita('2.3', 'इस दुर्बलता के आगे मत झुको; उठो।', 'Do not give in to this weakness; stand up.'),
  },
];

// ---------------------------------------------------------------------------------------
// RELATIONSHIPS 1: the lord of the 7th house (partner, marriage) by the house it sits in
// ---------------------------------------------------------------------------------------
const lord7: Rule[] = [
  {
    id: 'r-lord7-1', topic: 'relationship', group: 'r-lord7', when: { kind: 'lordIn', lordOf: 7, house: 1 },
    says: G('परंपरा यहाँ साथी को अपने बहुत निकट देखती है: संबंध जीवन के केंद्र में रहता है।', 'The tradition sees the partner very close to the self here: the relationship stays at the centre of life.'),
    do: G('साथी की बात को अपनी योजना में जगह दो।', 'Give your partner\'s word a place in your plans.'),
    avoid: G('साथी को अपना ही विस्तार मत मानो।', 'Do not treat your partner as an extension of yourself.'),
  },
  {
    id: 'r-lord7-2', topic: 'relationship', group: 'r-lord7', when: { kind: 'lordIn', lordOf: 7, house: 2 },
    says: G('संबंध परिवार और धन से जुड़ता है; साथी के घर-परिवार और आमदनी में योगदान का संकेत माना जाता है।', 'The relationship is tied to family and money; the tradition associates it with a partner who adds to the household and its income.'),
    do: G('पैसों की बात खुलकर और शांत होकर करो।', 'Talk about money openly and calmly.'),
    avoid: G('चुभने वाली बात मत कहो।', 'Do not say the wounding thing.'),
  },
  {
    id: 'r-lord7-3', topic: 'relationship', group: 'r-lord7', when: { kind: 'lordIn', lordOf: 7, house: 3 },
    says: G('यहाँ संबंध प्रयास और संवाद से चलता माना जाता है; साथी पास-पड़ोस या परिचय के दायरे से जुड़ा हो सकता है।', 'Here the relationship is held to run on effort and conversation; the partner may come from one\'s neighbourhood or circle.'),
    do: G('रोज़ कुछ देर बिना फ़ोन के बात करो।', 'Talk for a while every day without the phone.'),
    avoid: G('बेचैनी में संबंध को हल्का मत लो।', 'Do not treat the bond lightly out of restlessness.'),
  },
  {
    id: 'r-lord7-4', topic: 'relationship', group: 'r-lord7', when: { kind: 'lordIn', lordOf: 7, house: 4 },
    says: G('परंपरा यहाँ घरेलू सुख और घर से जुड़े साथी का संकेत देखती है।', 'The tradition sees domestic happiness here, and a partner devoted to the home.'),
    do: G('घर को दोनों की जगह बनाओ, किसी एक की नहीं।', 'Make the home belong to both of you, not to one.'),
    avoid: G('आराम को बातचीत की जगह मत लेने दो।', 'Do not let comfort replace conversation.'),
  },
  {
    id: 'r-lord7-5', topic: 'relationship', group: 'r-lord7', when: { kind: 'lordIn', lordOf: 7, house: 5 },
    says: G('यहाँ प्रेम, आपसी समझ और संतान का महत्व जोड़ा जाता है; प्रेम से बने संबंध का संकेत माना जाता है।', 'Love, mutual understanding and the importance of children are linked here; the tradition associates it with a bond that begins in love.'),
    do: G('साथ में कुछ रचो या सीखो।', 'Make or learn something together.'),
    avoid: G('साथी को आदर्श मूर्ति मत बनाओ।', 'Do not turn your partner into an ideal.'),
  },
  {
    id: 'r-lord7-6', topic: 'relationship', group: 'r-lord7', when: { kind: 'lordIn', lordOf: 7, house: 6 },
    says: G('परंपरा यहाँ मतभेद और घर्षण पढ़ती है: संबंध में अंतर को मेहनत से सुलझाना पड़ता है।', 'The tradition reads disagreement and friction here: differences in the relationship have to be worked through.'),
    do: G('छोटी बात को उसी दिन सुलझाओ। साथी की सेवा का एक काम रोज़ करो।', 'Settle the small matter the same day. Do one act of service for your partner daily.'),
    avoid: G('हिसाब मत रखो। झगड़े में तीसरे को मत लाओ।', 'Do not keep score. Do not bring a third person into a quarrel.'),
    verse: gita('2.56', 'जो दुःख में नहीं घबराता और क्रोध से मुक्त है, उसकी बुद्धि स्थिर है।', 'One who is not shaken in sorrow and is free of anger has a steady mind.'),
  },
  {
    id: 'r-lord7-7', topic: 'relationship', group: 'r-lord7', when: { kind: 'lordIn', lordOf: 7, house: 7 },
    says: G('सप्तमेश अपने घर में बलवान माना जाता है: स्थिर साझेदारी और सक्षम साथी का संकेत।', 'The 7th lord in its own house is counted strong: a steady partnership and a capable partner.'),
    do: G('जो अच्छा चल रहा है, उसके लिए धन्यवाद कहो।', 'Say thank you for what is going well.'),
    avoid: G('संबंध को हल्के में मत लो।', 'Do not take the bond for granted.'),
  },
  {
    id: 'r-lord7-8', topic: 'relationship', group: 'r-lord7', when: { kind: 'lordIn', lordOf: 7, house: 8 },
    says: G('यहाँ संबंध में गहराई, उतार-चढ़ाव और देर को जोड़ा जाता है; साझा धन और छिपी बातें विषय बनती हैं।', 'Depth, upheaval and delay in the relationship are linked here; shared money and hidden matters become the subjects.'),
    do: G('पैसे और सेहत की बात पूरी पारदर्शिता से करो।', 'Be fully open about money and health.'),
    avoid: G('छिपाओ मत; शक को पालो मत।', 'Do not hide things; do not feed suspicion.'),
    verse: gita('2.14', 'सुख-दुःख आते-जाते हैं; उन्हें सहो।', 'Pleasure and pain come and go; bear them.'),
  },
  {
    id: 'r-lord7-9', topic: 'relationship', group: 'r-lord7', when: { kind: 'lordIn', lordOf: 7, house: 9 },
    says: G('परंपरा इसे शुभ मानती है: भाग्यशाली और धर्मनिष्ठ साथी, और साथ आने के बाद उन्नति।', 'The tradition holds this favourable: a fortunate and principled partner, and a rise after the two come together.'),
    do: G('साथ में कोई यात्रा या अध्ययन करो।', 'Travel or study something together.'),
    avoid: G('साथी को उपदेश मत दो।', 'Do not lecture your partner.'),
  },
  {
    id: 'r-lord7-10', topic: 'relationship', group: 'r-lord7', when: { kind: 'lordIn', lordOf: 7, house: 10 },
    says: G('यहाँ साथी का संबंध काम से जुड़ता है: कामकाजी साथी, या कर्तव्य को पहले रखने वाला संबंध।', 'Here the partner is connected with work: a working partner, or a bond that puts duty first.'),
    do: G('काम और घर के समय की सीमा तय करो।', 'Set a boundary between work time and home time.'),
    avoid: G('काम को घर निगलने मत दो।', 'Do not let work swallow the home.'),
  },
  {
    id: 'r-lord7-11', topic: 'relationship', group: 'r-lord7', when: { kind: 'lordIn', lordOf: 7, house: 11 },
    says: G('परंपरा यहाँ साझेदारी से लाभ और मित्रता की नींव पर टिका संबंध देखती है।', 'The tradition sees gain through partnership here, and a bond that rests on friendship.'),
    do: G('साथी के मित्र बनो।', 'Be your partner\'s friend.'),
    avoid: G('संबंध को लेन-देन मत बनाओ।', 'Do not turn the bond into a transaction.'),
  },
  {
    id: 'r-lord7-12', topic: 'relationship', group: 'r-lord7', when: { kind: 'lordIn', lordOf: 7, house: 12 },
    says: G('यहाँ दूरी को जोड़ा जाता है: दूर स्थान का साथी, काम के कारण अलग रहना, या संबंध पर अधिक ख़र्च।', 'Distance is linked here: a partner from a far place, living apart because of work, or much spent on the relationship.'),
    do: G('साथ रहने का समय जानबूझकर निकालो और उसे निभाओ।', 'Set aside time together on purpose, and keep it.'),
    avoid: G('चुपचाप भीतर मत सिमट जाओ।', 'Do not withdraw into silence.'),
  },
];

// ---------------------------------------------------------------------------------------
// RELATIONSHIPS 2: grahas sitting in the 7th house
// ---------------------------------------------------------------------------------------
const in7: Rule[] = [
  {
    id: 'r-in7-sun', topic: 'relationship', group: 'r-in7', when: { kind: 'grahaIn', graha: 'sun', house: 7 },
    says: G('सप्तम में सूर्य को परंपरा स्वाभिमान से जोड़ती है: संबंध में दो मज़बूत "मैं" आमने-सामने।', 'The tradition links the Sun in the 7th with pride: two strong selves facing each other in the relationship.'),
    do: G('पहले साथी को बोलने दो।', 'Let your partner speak first.'),
    avoid: G('हर बार सही साबित होने की ज़िद छोड़ो।', 'Give up the need to be right every time.'),
    verse: gita('2.71', 'जो "मैं" और "मेरा" के बिना चलता है, वही शांति पाता है।', 'The one who moves without "I" and "mine" finds peace.'),
  },
  {
    id: 'r-in7-moon', topic: 'relationship', group: 'r-in7', when: { kind: 'grahaIn', graha: 'moon', house: 7 },
    says: G('सप्तम में चंद्र को कोमल भावनाओं, देखभाल करने वाले साथी और बदलते मन से जोड़ा जाता है।', 'The Moon in the 7th is linked with tender feeling, a caring partner and a changeable mind.'),
    do: G('जो महसूस हो, उसे सीधे शब्दों में कहो।', 'Say what you feel in plain words.'),
    avoid: G('मन के मूड को निर्णय मत लेने दो।', 'Do not let a mood make the decision.'),
  },
  {
    id: 'r-in7-mars', topic: 'relationship', group: 'r-in7', when: { kind: 'grahaIn', graha: 'mars', house: 7 },
    says: G('सप्तम में मंगल को परंपरा तीव्रता से जोड़ती है: ऊर्जावान साथी, गहरा लगाव और जल्दी भड़कने वाली बहस।', 'The tradition links Mars in the 7th with intensity: an energetic partner, strong attachment and arguments that flare quickly.'),
    do: G('क्रोध में उत्तर देने से पहले रुको। साथ में कोई शारीरिक गतिविधि करो।', 'Pause before answering in anger. Do something physical together.'),
    avoid: G('तीखे शब्द मत बोलो।', 'Do not use sharp words.'),
    verse: gita('2.63', 'क्रोध से भ्रम होता है, और भ्रम से बुद्धि का नाश।', 'Anger brings confusion, and confusion ruins understanding.'),
  },
  {
    id: 'r-in7-mercury', topic: 'relationship', group: 'r-in7', when: { kind: 'grahaIn', graha: 'mercury', house: 7 },
    says: G('सप्तम में बुध को बातूनी, हँसमुख साथी और मित्रता जैसे संबंध से जोड़ा जाता है।', 'Mercury in the 7th is linked with a talkative, light-hearted partner and a bond that feels like friendship.'),
    do: G('साथ में पढ़ो, खेलो, बात करो।', 'Read, play and talk together.'),
    avoid: G('चतुराई से सच को मत ढको।', 'Do not cover the truth with cleverness.'),
  },
  {
    id: 'r-in7-jupiter', topic: 'relationship', group: 'r-in7', when: { kind: 'grahaIn', graha: 'jupiter', house: 7 },
    says: G('सप्तम में गुरु को परंपरा शुभ मानती है: समझदार, उदार और अच्छे स्वभाव का साथी।', 'The tradition holds Jupiter in the 7th favourable: a wise, generous and good-natured partner.'),
    do: G('साथी से सीखने को तैयार रहो।', 'Be ready to learn from your partner.'),
    avoid: G('गुरु की गद्दी पर मत बैठो।', 'Do not take the teacher\'s seat.'),
  },
  {
    id: 'r-in7-venus', topic: 'relationship', group: 'r-in7', when: { kind: 'grahaIn', graha: 'venus', house: 7 },
    says: G('सप्तम में शुक्र को स्नेह, आकर्षण और सुंदरता व सुख के प्रेम से जोड़ा जाता है।', 'Venus in the 7th is linked with affection, attraction and a love of beauty and comfort.'),
    do: G('स्नेह को छोटे कामों में दिखाओ।', 'Show affection in small acts.'),
    avoid: G('इच्छा को भटकने मत दो।', 'Do not let desire wander.'),
    verse: gita('2.62', 'विषयों का ध्यान करने से आसक्ति, आसक्ति से कामना जन्म लेती है।', 'Dwelling on objects breeds attachment, and attachment breeds craving.'),
  },
  {
    id: 'r-in7-saturn', topic: 'relationship', group: 'r-in7', when: { kind: 'grahaIn', graha: 'saturn', house: 7 },
    says: G('सप्तम में शनि को देर से या परिपक्व साथी, कर्तव्य और धीरे-धीरे गहरी होती निष्ठा से जोड़ा जाता है।', 'Saturn in the 7th is linked with a late or mature partner, duty, and loyalty that deepens slowly.'),
    do: G('धैर्य रखो। जो वचन दो, उसे निभाओ।', 'Be patient. Keep the promises you make.'),
    avoid: G('रूखेपन को गंभीरता मत समझो।', 'Do not mistake coldness for seriousness.'),
  },
  {
    id: 'r-in7-rahu', topic: 'relationship', group: 'r-in7', when: { kind: 'grahaIn', graha: 'rahu', house: 7 },
    says: G('सप्तम में राहु को अलग पृष्ठभूमि या संस्कृति के साथी, तीव्र आकर्षण और लीक से हटकर संबंध से जोड़ा जाता है।', 'Rahu in the 7th is linked with a partner of a different background or culture, strong attraction and an unconventional bond.'),
    do: G('साथी को वैसा देखो जैसा वह है, वैसा नहीं जैसा तुम चाहते हो।', 'See your partner as they are, not as you want them to be.'),
    avoid: G('भ्रम में बड़े निर्णय मत लो।', 'Do not take large decisions inside an illusion.'),
    verse: katha('1.2.2', 'जो अच्छा लगता है और जो अच्छा है, दोनों को परखो।', 'Examine both what pleases and what is good.'),
  },
  {
    id: 'r-in7-ketu', topic: 'relationship', group: 'r-in7', when: { kind: 'grahaIn', graha: 'ketu', house: 7 },
    says: G('सप्तम में केतु को विरक्ति, आध्यात्मिक झुकाव वाले साथी या संबंध में दूरी के भाव से जोड़ा जाता है।', 'Ketu in the 7th is linked with detachment, a spiritually inclined partner, or a sense of distance within the bond.'),
    do: G('सीधी बात कहो, चाहे छोटी हो।', 'Say the plain thing, however small.'),
    avoid: G('बिना बताए ग़ायब मत हो जाओ।', 'Do not disappear without a word.'),
  },
];

// ---------------------------------------------------------------------------------------
// The mahadasha running now: one rule per lord for each topic
// ---------------------------------------------------------------------------------------
const dasha = (g: Graha, topic: Topic, says: Bi, d: Bi, a: Bi, verse?: VerseLink): Rule => ({
  id: `${topic === 'career' ? 'c' : 'r'}-dasha-${g}`, topic, group: topic === 'career' ? 'c-dasha' : 'r-dasha', when: { kind: 'dasha', graha: g }, says, do: d, avoid: a, verse,
});

const dashas: Rule[] = [
  dasha('sun', 'career', G('सूर्य की दशा को परंपरा अधिकार, पहचान और पिता या शासन से जुड़े विषयों का समय मानती है।', 'The tradition takes the Sun\'s period as a time of authority, recognition, and matters of the father or government.'), G('आगे आकर ज़िम्मेदारी लो।', 'Step forward and take responsibility.'), G('अहंकार को निर्णय मत लेने दो।', 'Do not let pride decide.')),
  dasha('moon', 'career', G('चंद्र की दशा को मन, लोगों से जुड़ाव और बदलाव का समय माना जाता है।', 'The Moon\'s period is taken as a time of the mind, connection with people, and change.'), G('लोगों के बीच का काम लो; दिनचर्या पक्की रखो।', 'Take work among people; keep the routine firm.'), G('हर उतार-चढ़ाव पर दिशा मत बदलो।', 'Do not change direction at every rise and fall.'), gita('2.14', 'जो आता-जाता है, उसे सहना सीखो।', 'Learn to bear what comes and goes.')),
  dasha('mars', 'career', G('मंगल की दशा को साहस, पहल, भूमि और तकनीकी काम का समय माना जाता है।', 'The period of Mars is taken as a time of courage, initiative, land and technical work.'), G('रुका हुआ काम शुरू करो।', 'Begin the work you have been putting off.'), G('झगड़े और जल्दबाज़ी से बचो।', 'Avoid quarrels and haste.')),
  dasha('rahu', 'career', G('राहु की दशा को बड़ी महत्वाकांक्षा, नए और अपरिचित क्षेत्रों और अचानक मोड़ों का समय माना जाता है।', 'Rahu\'s period is taken as a time of large ambition, new and unfamiliar fields, and sudden turns.'), G('नया सीखो, पर हर अवसर को जाँचो।', 'Learn the new, but check every opportunity.'), G('लालच और दिखावे में मत फँसो।', 'Do not be caught by greed or show.'), katha('1.2.2', 'प्रेय और श्रेय में भेद करो।', 'Tell the pleasant from the good.')),
  dasha('jupiter', 'career', G('गुरु की दशा को ज्ञान, विस्तार, सम्मान और मार्गदर्शकों के सहयोग का समय माना जाता है।', 'Jupiter\'s period is taken as a time of learning, expansion, respect and help from mentors.'), G('पढ़ो, सिखाओ, बड़ा दायित्व लो।', 'Study, teach, take a larger responsibility.'), G('निश्चिंत होकर ढीले मत पड़ो।', 'Do not grow slack in comfort.')),
  dasha('saturn', 'career', G('शनि की दशा को लंबी मेहनत, ज़िम्मेदारी और धीरे मिलने वाले ठोस फल का समय माना जाता है।', 'Saturn\'s period is taken as a time of long labour, responsibility, and solid results that come slowly.'), G('रोज़ का काम बिना चूके करो।', 'Do the daily work without missing a day.'), G('छोटे रास्ते मत खोजो।', 'Do not look for shortcuts.'), gita('2.47', 'कर्म करो; फल पर दावा मत करो।', 'Do the work; make no claim on the fruit.')),
  dasha('mercury', 'career', G('बुध की दशा को सीखने, व्यापार, लेखन और संवाद का समय माना जाता है।', 'Mercury\'s period is taken as a time of learning, trade, writing and communication.'), G('नया हुनर सीखो; हिसाब साफ़ रखो।', 'Learn a new skill; keep the accounts clean.'), G('बहुत-सी चीज़ें एक साथ मत उठाओ।', 'Do not pick up too many things at once.'), gita('2.41', 'निश्चय एक रखो।', 'Keep one resolve.')),
  dasha('ketu', 'career', G('केतु की दशा को विरक्ति, भीतर मुड़ने और पुरानी चीज़ों के छूटने का समय माना जाता है।', 'Ketu\'s period is taken as a time of detachment, turning inward, and old things falling away.'), G('काम को सरल करो; जो ज़रूरी है, वही रखो।', 'Simplify the work; keep what is essential.'), G('अचानक सब छोड़ देने से बचो।', 'Avoid dropping everything at once.')),
  dasha('venus', 'career', G('शुक्र की दशा को कला, सुविधा, संबंधों और धन के बढ़ने का समय माना जाता है।', 'The period of Venus is taken as a time of art, comfort, relationships and growing wealth.'), G('अपने काम की गुणवत्ता और रूप निखारो।', 'Refine the quality and finish of your work.'), G('सुख में मेहनत मत छोड़ो।', 'Do not stop working because life is pleasant.')),

  dasha('sun', 'relationship', G('सूर्य की दशा में परंपरा संबंध में स्वाभिमान और अपनी पहचान के प्रश्न देखती है।', 'In the Sun\'s period the tradition sees questions of pride and identity in the relationship.'), G('साथी की उपलब्धि की खुलकर सराहना करो।', 'Praise your partner\'s achievement openly.'), G('हुक्म मत चलाओ।', 'Do not give orders.')),
  dasha('moon', 'relationship', G('चंद्र की दशा को भावनाओं, देखभाल और घर-परिवार का समय माना जाता है।', 'The Moon\'s period is taken as a time of feeling, care, and home and family.'), G('घर में समय दो; सुनो।', 'Give time at home; listen.'), G('मन खराब हो तो बड़ी बात मत छेड़ो।', 'Do not open a large matter in a low mood.')),
  dasha('mars', 'relationship', G('मंगल की दशा को तीव्र भाव और जल्दी भड़कने वाले मतभेद का समय माना जाता है।', 'The period of Mars is taken as a time of strong feeling and quick disagreements.'), G('बहस से पहले टहल आओ।', 'Take a walk before the argument.'), G('क्रोध में कुछ मत कहो।', 'Say nothing in anger.'), gita('2.63', 'क्रोध बुद्धि को ढक देता है।', 'Anger covers understanding.')),
  dasha('rahu', 'relationship', G('राहु की दशा को तीव्र आकर्षण, असामान्य संबंधों और भ्रम की संभावना का समय माना जाता है।', 'Rahu\'s period is taken as a time of strong attraction, unusual relationships, and the possibility of illusion.'), G('जल्दी के निर्णय को कुछ सप्ताह रोको।', 'Hold a hasty decision for a few weeks.'), G('जो दिखता है, उसी को सच मत मानो।', 'Do not take what appears for what is.'), gita('2.62', 'विषयों का ध्यान आसक्ति जगाता है।', 'Dwelling on objects wakes attachment.')),
  dasha('jupiter', 'relationship', G('गुरु की दशा को परंपरा विवाह, संतान और परिवार के विस्तार के अनुकूल समय मानती है।', 'The tradition takes Jupiter\'s period as favourable for marriage, children and the growth of the family.'), G('बड़ों की सलाह लो; मिलकर निर्णय करो।', 'Take the advice of elders; decide together.'), G('उपदेशक मत बनो।', 'Do not become the preacher.')),
  dasha('saturn', 'relationship', G('शनि की दशा को संबंध में कर्तव्य, देर और धैर्य की परीक्षा का समय माना जाता है।', 'Saturn\'s period is taken as a time of duty, delay and tested patience in relationships.'), G('छोटे वचन निभाते रहो।', 'Keep the small promises.'), G('चुप्पी को दीवार मत बनने दो।', 'Do not let silence become a wall.'), gita('2.56', 'दुःख में न घबराना ही स्थिरता है।', 'Not being shaken in sorrow is steadiness.')),
  dasha('mercury', 'relationship', G('बुध की दशा को बातचीत, मित्रता और हल्केपन का समय माना जाता है।', 'Mercury\'s period is taken as a time of conversation, friendship and lightness.'), G('खुलकर बात करो; साथ हँसो।', 'Talk openly; laugh together.'), G('शब्दों से खेलकर सच मत टालो।', 'Do not dodge the truth by playing with words.')),
  dasha('ketu', 'relationship', G('केतु की दशा को विरक्ति और संबंध में दूरी के भाव का समय माना जाता है।', 'Ketu\'s period is taken as a time of detachment and a sense of distance in relationships.'), G('बिना अपेक्षा के साथ बैठो।', 'Sit together without expectation.'), G('अचानक नाता मत तोड़ो।', 'Do not cut ties suddenly.')),
  dasha('venus', 'relationship', G('शुक्र की दशा को परंपरा प्रेम, विवाह और सुख के अनुकूल समय मानती है।', 'The tradition takes the period of Venus as favourable for love, marriage and comfort.'), G('स्नेह जताओ; साथ में सुंदर समय बिताओ।', 'Show affection; spend good time together.'), G('भोग को ही प्रेम मत समझो।', 'Do not mistake enjoyment for love.'), gita('2.70', 'जिसमें इच्छाएँ समुद्र में नदियों की तरह समा जाती हैं, वही शांति पाता है।', 'The one into whom desires flow like rivers into a full sea finds peace.')),
];

export const rules: Rule[] = [...lord10, ...in10, ...lord7, ...in7, ...dashas];
