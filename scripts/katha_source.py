"""Reads the GRETIL Katha Upanishad (IAST) and converts it to Devanagari.

Source file: sa_kathopaniSad.xml from https://github.com/ambuda-org/gretil
(1_sanskr/tei). It is not kept in this repo; pass its path as the argument.
The Sanskrit is converted by rule, never retyped by hand.
"""
import re, sys, unicodedata
from indic_transliteration import sanscript

VOWELS = 'aāiīuūṛṝḷeo'

def syllables(iast):
    s = iast.replace('ai', 'E').replace('au', 'O')
    return sum(1 for ch in s if ch in VOWELS + 'EO')

def to_deva(iast):
    """IAST -> Devanagari, joining words the way printed Sanskrit does."""
    t = unicodedata.normalize('NFC', iast.strip())
    t = re.sub(r"\s+'", "'", t)                       # so 'manyata -> so'manyata (avagraha)
    # a word ending in a consonant joins a following vowel-initial word: bahūnām emi -> bahūnāmemi
    t = re.sub(r"([kgṅcjñṭḍṇtdnpbmyrlvśṣsh])\s+(?=[aāiīuūṛeo])", r"\1", t)
    # a final r, s, ś or ṣ (from visarga sandhi) is always written joined: atithir brāhmaṇo -> atithirbrāhmaṇo
    t = re.sub(r"([rsśṣ])\s+(?=\S)", r"\1", t)
    d = sanscript.transliterate(t, sanscript.IAST, sanscript.DEVANAGARI)
    return d.replace("'", 'ऽ')

def split_line(iast):
    """Split a long half-verse at its middle pada break, when that falls between words."""
    words = iast.split()
    total = syllables(iast)
    if total < 14 or total % 2:
        return [iast]
    run = 0
    for i, w in enumerate(words[:-1]):
        run += syllables(w)
        nxt = words[i + 1]
        if run == total // 2 and not nxt.startswith("'"):
            # do not split where the two words would be written joined
            if w[-1] in 'kgṅcjñṭḍṇtdnpbmyrlvśṣsh' and nxt[0] in VOWELS:
                return [iast]
            return [' '.join(words[:i + 1]), ' '.join(words[i + 1:])]
        if run > total // 2:
            break
    return [iast]

# Plain typing slips in the source file, corrected here so the fix is on record.
CORRECTIONS = {
    (1, 9): ('avatsīr', 'avātsīr'),
    (3, 11): ('puruśān', 'puruṣān'),
    (3, 12): ('dṛṣyate', 'dṛśyate'),
    (4, 3): ('sparśīṃś', 'sparśāṃś'),
    (5, 13): ('teṣaṃ', 'teṣāṃ'),
}

def load(path):
    """Returns every verse in order. Each verse keeps the source's half-lines."""
    xml = open(path, encoding='utf-8').read()
    body = xml[xml.index('<body>'):]
    verses, pending = [], []
    for raw in re.findall(r'<(?:l|p)>(.*?)</(?:l|p)>', body, re.S):
        line = re.sub(r'<[^>]+>', '', raw).strip()
        m = re.search(r'KaU_(\d+)\.(\d+)', line)
        line = re.sub(r'//\s*KaU_[\d.]+\s*//', '', line).strip()
        line = re.sub(r'\s*/+\s*$', '', line).strip()
        if re.search(r'vallī|adhyāya|^kaṭhopaniṣat', line):
            line = re.sub(r'^.*?(vallī|adhyāyaḥ?|kaṭhopaniṣat)\s*/*\s*', '', line).strip()   # section headings
        if line:
            pending.append(line)
        if m:
            key = (int(m.group(1)), int(m.group(2)))
            if key in CORRECTIONS:
                a, b = CORRECTIONS[key]
                assert any(a in l for l in pending), key
                pending = [l.replace(a, b) for l in pending]
            verses.append({'valli': key[0], 'n': key[1], 'iast': pending})
            pending = []
    return verses

def deva_lines(v):
    """Display lines in Devanagari with dandas: one mark after each source half-line."""
    out = []
    for i, half in enumerate(v['iast']):
        parts = [to_deva(x) for x in split_line(half)]
        parts[-1] += ' ॥' if i == len(v['iast']) - 1 else ' ।'
        out += parts
    return out

def to_plain(iast):
    """IAST -> plain English letters that anyone can read aloud (aa, ee, oo, sh, ch)."""
    t = unicodedata.normalize('NFC', iast.strip().lower())
    # an anusvara inside a word takes the sound of the letter after it; at a word's end it is m
    t = re.sub(r'ṃ(?=[kgcjṭḍtdnṇśṣshy])', 'n', t)
    t = t.replace('ṃ', 'm')
    t = t.replace('jñ', 'gy').replace('kṣ', 'ksh')
    t = t.replace('ch', '\x01').replace('c', 'ch').replace('\x01', 'chh')
    for a, b in (('ā', 'aa'), ('ī', 'ee'), ('ū', 'oo'), ('ṝ', 'ree'), ('ṛ', 'ri'), ('ḷ', 'lri'), ('ś', 'sh'), ('ṣ', 'sh'),
                 ('ṅ', 'n'), ('ñ', 'n'), ('ṭ', 't'), ('ḍ', 'd'), ('ṇ', 'n'), ('ḥ', 'h')):
        t = t.replace(a, b)
    return re.sub(r"\s+'", "'", t)

def plain_lines(v):
    """The same display lines as deva_lines, in plain English letters."""
    out = []
    for half in v['iast']:
        out += [to_plain(x) for x in split_line(half)]
    return out

def ref(v):
    return f"{1 if v['valli'] <= 3 else 2}.{(v['valli'] - 1) % 3 + 1}.{v['n']}"

if __name__ == '__main__':
    vs = load(sys.argv[1])
    lo, hi = (int(sys.argv[2]), int(sys.argv[3])) if len(sys.argv) > 3 else (1, 6)
    for v in vs:
        if lo <= v['valli'] <= hi:
            print(ref(v), '|', ' / '.join(v['iast']))
