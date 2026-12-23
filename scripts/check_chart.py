"""Checks src/jyotish/astro.ts against the Swiss Ephemeris (pip install pyswisseph; used for
checking only, it is not part of the app). Compile astro.ts to .jy first:
  npx tsc src/jyotish/astro.ts --outDir .jy --module commonjs --target es2019 --skipLibCheck --esModuleInterop --ignoreConfig
Run: python3 scripts/check_chart.py            (prints the largest differences)
     python3 scripts/check_chart.py fit        (prints fresh ayanamsa coefficients)
"""
import json, random, subprocess, sys
import swisseph as swe

swe.set_sid_mode(swe.SIDM_LAHIRI)
if len(sys.argv) > 1 and sys.argv[1] == 'fit':
    import numpy as np
    ts, ay = [], []
    for y in range(1900, 2101, 2):
        jd = swe.julday(y, 7, 1, 0.0)
        ts.append((jd - 2451545.0) / 36525); ay.append(swe.get_ayanamsa_ex_ut(jd, swe.FLG_SWIEPH | swe.FLG_NONUT)[1] if False else swe.get_ayanamsa_ut(jd))
    c = np.polyfit(ts, ay, 2)
    print('AYAN =', [round(float(c[2]), 6), round(float(c[1]), 6), round(float(c[0]), 6)])
    sys.exit()

random.seed(11)
cases = []
for _ in range(300):
    cases.append(dict(year=random.randint(1930, 2030), month=random.randint(1, 12), day=random.randint(1, 28), hour=random.randint(0, 23), minute=random.randint(0, 59),
                      timeKnown=True, place='', lat=random.uniform(-50, 60), lon=random.uniform(-170, 170), utcOffset=random.choice([5.5, 0, -5, 8, 1])))
js = "const a=require('./.jy/astro.js');const c=JSON.parse(require('fs').readFileSync(0));console.log(JSON.stringify(c.map(b=>{const ch=a.makeChart(b);return {p:Object.fromEntries(Object.entries(ch.placements).map(([k,v])=>[k,v.lon])),r:Object.fromEntries(Object.entries(ch.placements).map(([k,v])=>[k,v.retro])),asc:ch.lagnaSign*30+ch.lagnaDegree,d:ch.dashas[0]}})))"
out = json.loads(subprocess.run(['node', '-e', js], input=json.dumps(cases), capture_output=True, text=True, cwd='/home/claude/upanishad-app').stdout)
ids = dict(sun=swe.SUN, moon=swe.MOON, mars=swe.MARS, mercury=swe.MERCURY, jupiter=swe.JUPITER, venus=swe.VENUS, saturn=swe.SATURN, rahu=swe.MEAN_NODE)
worst = {k: 0.0 for k in list(ids) + ['asc']}; retro_wrong = 0
diff = lambda a, b: abs((a - b + 180) % 360 - 180)
for b, o in zip(cases, out):
    jd = swe.julday(b['year'], b['month'], b['day'], b['hour'] + b['minute'] / 60 - b['utcOffset'])
    for k, i in ids.items():
        pos, _ = swe.calc_ut(jd, i, swe.FLG_SWIEPH | swe.FLG_SIDEREAL | swe.FLG_SPEED)
        worst[k] = max(worst[k], diff(pos[0], o['p'][k]))
        if k not in ('sun', 'moon', 'rahu') and (pos[3] < 0) != o['r'][k] and abs(pos[3]) > 0.01: retro_wrong += 1
    cusps, ascmc = swe.houses_ex(jd, b['lat'], b['lon'], b'W', swe.FLG_SIDEREAL)
    worst['asc'] = max(worst['asc'], diff(ascmc[0], o['asc']))
print('largest difference in degrees over', len(cases), 'charts:')
for k, v in worst.items(): print(f'  {k:8s} {v:.4f}')
print('retrograde flags wrong:', retro_wrong)
