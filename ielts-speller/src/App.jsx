
import React, { useEffect, useMemo, useState } from "react";

function norm(s) {
  return s
    .toLowerCase()
    .replaceAll("’", "'")
    .replace(/[^a-z0-9\-\s']/g, "")
    .replace(/\s+/g, " ")
    .trim();
}

const BANK = {
  "Days of the week": [
    "Monday","Tuesday","Wednesday","Thursday","Friday","Saturday","Sunday","weekdays","weekend"
  ],
  "Months of the year": [
    "January","February","March","April","May","June","July","August","September","October","November","December"
  ],
  "Money matters": [
    "cash","debit","credit card","cheque","in advance","annual fee","monthly membership","interest rate","deposit","tuition fees","poverty","bank statement","money management","current account","student account","withdraw","low‑risk investment","mortgage","grace period","budget deficit","retail voucher","coupon","counterfeit money","public money","taxpayers' money","debt","interest‑free credit","purchase","partial refund","annuity","non‑refundable","MasterCard","VISA","distribution costs","income","finance department","family finances","duty‑free store"
  ],
  "Subjects": [
    "science","politics","history","biology","architecture","law","geography","archaeology","literature","business management","agriculture","statistics","mathematics","logic","physics","psychology","anthropology","economics","philosophy","performing arts","visual arts","chemistry","humanities"
  ],
  "Studying at college/university": [
    "course outline","group discussion","handout","written work","report writing","research","proofreading","experiment","experience","reference","textbook","dictionary","laptop","printer","student advisor","teamwork","module","topic","assessment","library","department","computer centre","classroom","lecture","tutor","main hall","attendance","deadline","give a talk","speech","computer laboratory","certificate","diploma","placement test","overseas students","full‑time","facilities","college","dining room","specialist","knowledge","international","accommodation","home stay","primary","secondary","intermediate","media room","resources room","staff","commencement","dissertation","leaflet","faculty","pupils","pencil","feedback","tasks","outcomes","advanced","introductory","extra background","higher education","guidelines","post‑secondary","supervisor","bachelor's degree","compound","vocabulary","student support services","student retention","publication","foreign students","schedule","school reunion","registrar's office","stationery"
  ],
  "Marketing": [
    "catalogue","interview","newsletter","competition","TV programme","strategies","research method","entertainment industry","leadership","management","display","products","customer","special offer","collecting data","questionnaire","survey","mass media","statistic","profit margin","poll","business card","training","trainee","merchandise","manufacture","recruitment"
  ],
  "Health": [
    "yoga","tai‑chi","keep‑fit","salad bar","vegetarian","outdoor activities","leisure time","disease","meal","protein","balanced diet","food pyramid","vitamin","carbohydrates","rice","pasta","potatoes","pizza","tomatoes","bread","cereals","minerals","zinc","meat","seafood","eggs","beans","milk","cheese","yoghurt","fruit","vegetables","citrus fruits","green pepper","blackcurrant","nuts","egg yolk","liver","medicine","treatment","remedy","nursing care","nursery","regular exercise"
  ],
  "Nature": [
    "field","footbridge","environment","waterfall","river","mountain","forest","village","coast","reef","lake","valley","hill","cliff","island","peninsula","earthquake","avalanche","tornado","typhoon","desertification","volcano","disaster","catastrophe","erosion","landslides","storm","flood","hurricane","pond","jungle","oasis","dam","canyon"
  ],
  "The environment": [
    "greenhouse effect","acid rain","global warming","carbon dioxide","burning fossil fuels","exhaust fumes","deforestation","nitrogen oxide","smog","climate","pollution","temperature","power plants","landfill","cattle","wind turbine","solar power","hydroelectric power","renewable","source of energy","reliable","solar panels","environmentally friendly","oxygen","chemical‑free","desert","degradation","vegetation","sea level","ocean currents","soil conditioner","coal","fossil fuels","firewood","drought","contaminated"
  ],
  "The animal kingdom": [
    "birds of prey","seabirds","poultry","game","mammals","cetacean","whale","primates","rodents","fish","amphibian","reptile","insects","octopus","phylum","class","order","family","genus","species","livestock","creature","lion","penguin"
  ],
  "Plants": [
    "mushroom","fungus","leaves","seed","core","bark","trunk","twig","branch","flower","stem","roots","cluster","fertilizer"
  ],
  "Continents": ["South America","North America","Africa","Asia","Europe","Australia","Antarctica"],
  "Countries": [
    "Egypt","Mexico","France","Indonesia","Turkey","England","Germany","China","Greece","Brazil","India","North Korea","Malaysia","New Zealand","Nigeria","Pakistan","Singapore","Switzerland","United Kingdom","Italy","Dominican Republic","Philippines","Denmark"
  ],
  "Languages": [
    "linguistics","bilingual","trilingual","polyglot","Portuguese","Mandarin","Bengali","Chinese","Hindi","Russian","Japanese","German","Punjabi","Thai","Persian","Filipino","French","Italian","Greek"
  ],
  "Architecture and buildings": [
    "dome","palace","fort","castle","glasshouse","pyramid","log cabin","lighthouse","hut","skyscraper","sculpture"
  ],
  "Homes": [
    "semi‑detached house","duplex","terraced house","town house","row house","bungalow","thatched cottage","mobile home","houseboat","block of flats","apartment building","condominium","chimney","bedroom","basement","landlord","tenant","rent","lease","neighbourhood","suburb","sofa","coffee table","dormitory","storey","kitchen","refrigerator","microwave","ground floor","oven","hallway","insurance"
  ],
  "In the city": [
    "cities","street","lane","city centre","central station","car park","department store","bridge","temple","embassy","road system","hospital","garden","avenue"
  ],
  "Workplaces": [
    "clinic","dentist","reception","appointment","staff selection","colleague","workshop","showroom","information desk","employer","employment","unemployed","technical cooperation","team leaders","stress","ability","vision","confidence","employee","internship"
  ],
  "Rating and qualities": [
    "reasonable","satisfactory","dangerous","safe","strongly recommended","poor quality","satisfied","disappointed","efficient","luxurious","coloured","spotted","striped","expensive","cheap"
  ],
  "Touring": [
    "tourist","guided tour","ticket office","souvenir","trip","guest","reservation","view","culture","memorable","single room","double room","bedded room","picnic","tourist attraction","hostel","suite","aquarium"
  ],
  "Verbs": [
    "train","develop","collect","supervise","mark","edit","revise","exhibit","donate","surpass","register","support","hunt","persuade","concentrate","discuss","suggest","arrange","borrow","immigrate","review","learn","touch"
  ],
  "Adjectives": [
    "energetic","social","ancient","necessary","fantastic","exciting","fabulous","dull","comfortable","convenient","suitable","affordable","voluntary","mandatory","compulsory","temporary","permanent","immense","vast","salty","extinct","vulnerable","pessimistic","optimistic","realistic","practical","knowledgeable","flexible","confident","Western","intensive","tranquil","spectacular","intact","various"
  ],
  "Hobbies": [
    "orienteering","caving","spelunking","archery","ice skating","scuba‑diving","snorkelling","skateboarding","bowls","darts","golf","billiards","photography","painting","pottery","woodcarving","gardening","stamp collection","embroidery","climbing","chess","parachute"
  ],
  "Sports": [
    "cricket","baseball","basketball","rugby","soccer","American football","hockey","swimming","tennis","squash","badminton","ping‑pong","field","court","pitch","stadium","team","the discus","the javelin","the hammer","the high jump","horse racing","show jumping","polo","cycling","gymnasium","athlete","gym","extreme sports","paragliding","hang‑gliding","skydiving","abseiling","snowboarding","bungee jumping","surfing","windsurfing","jet‑skiing","bodyboarding","white‑water rafting","kitesurfing","mountain biking","jogging","press‑up","push‑up","barbell","treadmill","judo","recreation","snooker","walking","championship","canoeing","refreshment"
  ],
  "Shapes": [
    "square","rectangular","triangular","polygon","oval","spherical","spiral","circular","curved","cylindrical"
  ],
  "Measurement": [
    "width","length","altitude","imperial system","metric system","mass","depth","breadth","height","three dimensions","frequency"
  ],
  "Transportations": [
    "cargo plane","shipment","container ship","boat","lifeboat","ferry","hovercraft","hydrofoil","liner","canal boat","narrowboat","dinghy sailing","sailboat","paddle steamer","cabin cruiser","rowing boat","rowboat","kayak","canoe","punt","gondola","aircraft","helicopter","seaplane","airship","hot‑air balloon","airport","crew","passenger","platform","hire a car","automobile"
  ],
  "Vehicles": [
    "double‑decker bus","single‑decker","minibus","school bus","coach","truck","tanker","van","lorry","transporter","forklift truck","tow truck","breakdown truck","pickup","jeep","caravan","camper","tractor","taxi","cab","tram","underground","subway","steam train","freight train","goods train"
  ],
  "Weather": [
    "humid","hot","sticky","breeze","chilly","cold","cool","dry","dusty","freezing","warm","wet","weather forecast","antenna","moisture"
  ],
  "Places": [
    "local library","swimming pool","cafeteria","cottage","parliament","accommodation","restaurant","canteen","cafe","bookshop","sports centre","city council","dance studio","park","conversation club","kindergarten"
  ],
  "Equipment and tools": [
    "helmet","light","musical instrument","cassette","silicon chip","digital monitor","gadget","device","screen","brakes","wheels","mechanical pencil","disk","backpack"
  ],
  "The arts and media": [
    "opera","orchestra","concert","symphony","the press","conductor","vocalist","audience","festival","carnival","exhibition","classical music","theatre","cinemas","art gallery","museum","ballet","television","radio","graphics","newspaper"
  ],
  "Materials": [
    "fur","metal","steel","aluminium","copper","rubber","plastic","ceramics","glass","cement","stone","textile","cotton","fabric","wool","leather","bone","paper","lumber","wood","glue","composite","fibreglass","concrete","wax","silver","gold","feather"
  ],
  "Works and jobs": [
    "occupation","profession","designer","decorator","architect","engineer","manager","waitress","waiter","teacher","vacancy","professor","specialist","psychologist","volunteer","freelance","secretary","craftsman","work experience","curriculum vitae","mail address","receptionist","pilot","guard","flight attendant","lecturer","office assistant","clerk","accountant","cashier","captain"
  ],
  "Colour": ["blue","white","orange","green","grey","black","red","yellow","purple","brown","pink"],
  "Expressions and time": [
    "three times","three times per week","a gap year","full‑time","part‑time","midday","midnight","millennium","century","decade","fortnight"
  ],
  "Other": [
    "passport photo","state","government","individual","variety","private sector","practice","gender","creativity","original inhabitant","indigenous","demonstration","strike","entrance","circuit","guarantee","dialogue","commerce","carriage","narrative","chocolate","satellite","decision","prototype","attitude","daily routine","personal fulfilment","activity","recipient","ultrasound","pedestrian safety","traffic jams","procedures","creation","prize","junior","senior","opportunity","driving licence","process","literary","man‑made","republicans","umbrella","frequently updated","waiting list","sewer systems","liberal democracy","democrats","lunar calendar","libertarian","burger","videos","nature conservation","life expectancy","fund‑raising event","magnet","dialect","ramification","straight","farewell","welfare","encyclopedia","evolution","revolution","illiteracy","robot","proficiency","sufficient"
  ]
};

function useBritishVoice() {
  const [voice, setVoice] = useState(null);
  React.useEffect(() => {
    function pick() {
      const vs = window.speechSynthesis?.getVoices?.() || [];
      const preferred = vs.find(v => /en-GB|English \(United Kingdom\)|UK/.test(v.lang || v.name)) || vs.find(v => /en/.test(v.lang || v.name));
      setVoice(preferred || null);
    }
    pick();
    window.speechSynthesis?.addEventListener?.('voiceschanged', pick);
    return () => window.speechSynthesis?.removeEventListener?.('voiceschanged', pick);
  }, []);
  return voice;
}

function speak(word, voice) {
  if (!window.speechSynthesis) return;
  const u = new SpeechSynthesisUtterance(word);
  if (voice) u.voice = voice;
  u.rate = 0.92;
  u.lang = voice?.lang || 'en-GB';
  window.speechSynthesis.cancel();
  window.speechSynthesis.speak(u);
}

export default function App() {
  const voice = useBritishVoice();
  const ALL_SECTIONS = Object.keys(BANK);
  const [section, setSection] = useState(ALL_SECTIONS[0]);
  const [pool, setPool] = useState([]);
  const [idx, setIdx] = useState(0);
  const [input, setInput] = useState("");
  const [started, setStarted] = useState(false);
  const [result, setResult] = useState(null);
  const [showAnswer, setShowAnswer] = useState(false);
  const [history, setHistory] = useState([]);
  const [hint, setHint] = useState(false);

  const wordsInSection = React.useMemo(() => BANK[section] || [], [section]);

  React.useEffect(() => {
    resetSession();
    // eslint-disable-next-line
  }, [section]);

  function shuffle(arr) {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

  function resetSession(retry = false) {
    const base = retry && history.length
      ? history.filter(h => !h.ok).map(h => h.word)
      : wordsInSection;
    const unique = Array.from(new Set(base));
    const newPool = shuffle(unique);
    setPool(newPool);
    setIdx(0);
    setInput("");
    setResult(null);
    setShowAnswer(false);
    if (!retry) setHistory([]);
    setStarted(false);
  }

  function onStart(retry = false) {
    resetSession(retry);
    setStarted(true);
    setTimeout(() => speak((pool[0] || wordsInSection[0] || ""), voice), 50);
  }

  const currentWord = pool[idx] || "";

  function check() {
    if (!currentWord) return;
    const ok = norm(input) === norm(currentWord);
    setResult(ok ? 'correct' : 'wrong');
    setHistory(h => [...h, { word: currentWord, ok }]);
  }

  function next() {
    setResult(null);
    setShowAnswer(false);
    setInput("");
    if (idx + 1 < pool.length) {
      setIdx(idx + 1);
      speak(pool[idx + 1], voice);
    } else {
      setStarted(false);
    }
  }

  const stats = React.useMemo(() => {
    const total = history.length;
    const correct = history.filter(h => h.ok).length;
    const wrong = total - correct;
    const acc = total ? Math.round((correct / total) * 100) : 0;
    return { total, correct, wrong, acc };
  }, [history]);

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 p-6">
      <div className="max-w-5xl mx-auto space-y-6">
        <header className="flex items-center justify-between">
          <h1 className="text-2xl sm:text-3xl font-bold">IELTS Spelling Trainer (en‑GB)</h1>
          <div className="text-sm opacity-70">Voice: {voice ? (voice.name || voice.lang) : 'loading…'}</div>
        </header>

        <section className="grid md:grid-cols-3 gap-4">
          <div className="md:col-span-2 p-4 bg-white rounded-2xl shadow">
            <div className="flex flex-wrap items-center gap-2 mb-3">
              <label className="text-sm font-medium">Section</label>
              <select
                className="border rounded-xl px-3 py-2 text-sm"
                value={section}
                onChange={(e) => setSection(e.target.value)}
              >
                {ALL_SECTIONS.map(s => (
                  <option key={s} value={s}>{s}</option>
                ))}
              </select>
              <button
                className="ml-auto px-3 py-2 rounded-xl bg-slate-900 text-white text-sm"
                onClick={() => onStart(false)}
                disabled={started || !wordsInSection.length}
                title="Start fresh"
              >Start</button>
              <button
                className="px-3 py-2 rounded-xl border text-sm"
                onClick={() => onStart(true)}
                disabled={started || !history.some(h => !h.ok)}
                title="Retry only the ones you misspelled"
              >Retry mistakes</button>
            </div>

            {started ? (
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="text-sm">Word {idx + 1} of {pool.length}</div>
                  <div className="flex items-center gap-2">
                    <button className="px-2 py-1 border rounded-lg text-sm" onClick={() => speak(currentWord, voice)} title="Play word">▶︎ Play</button>
                    <button className="px-2 py-1 border rounded-lg text-sm" onClick={() => setHint(h => !h)} title="Toggle hint">{hint ? 'Hide hint' : 'Show hint'}</button>
                    <button className="px-2 py-1 border rounded-lg text-sm" onClick={() => setShowAnswer(a => !a)} title="Reveal answer">{showAnswer ? 'Hide answer' : 'Reveal'}</button>
                  </div>
                </div>

                {hint && (
                  <div className="text-sm text-slate-600">Hint: {currentWord[0]}{" • ".repeat(Math.max(0, norm(currentWord).length - 2))}{currentWord[currentWord.length - 1]}</div>
                )}

                {showAnswer && (
                  <div className="p-3 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-900 text-sm">Answer: <span className="font-semibold">{currentWord}</span></div>
                )}

                <input
                  autoFocus
                  className={`w-full px-4 py-3 rounded-xl border text-lg outline-none ${result === 'wrong' ? 'border-red-400 bg-red-50' : result === 'correct' ? 'border-emerald-400 bg-emerald-50' : 'border-slate-300'}`}
                  placeholder="Type the spelling and press Enter"
                  value={input}
                  onChange={e => setInput(e.target.value)}
                  onKeyDown={e => {
                    if (e.key === 'Enter') {
                      if (result) next(); else check();
                    }
                  }}
                />

                <div className="flex items-center gap-2">
                  {!result && (
                    <button className="px-4 py-2 rounded-xl bg-slate-900 text-white" onClick={check}>Check</button>
                  )}
                  {result === 'correct' && (
                    <button className="px-4 py-2 rounded-xl bg-emerald-600 text-white" onClick={next}>Correct ✓ — Next</button>
                  )}
                  {result === 'wrong' && (
                    <>
                      <span className="text-red-600 text-sm">Not quite. Correct: <b>{currentWord}</b></span>
                      <button className="px-4 py-2 rounded-xl bg-amber-500 text-white" onClick={next}>Next</button>
                      <button className="px-3 py-2 rounded-xl border" onClick={() => setInput("")}>Retry this word</button>
                    </>
                  )}
                </div>
              </div>
            ) : (
              <div className="text-slate-700 text-sm space-y-3">
                <p>Select a section and press <b>Start</b>. I'll read the word in a British voice; you type what you hear.</p>
                <p>Tips: you can replay the audio, toggle a <b>hint</b>, and <b>reveal</b> the answer. When you finish a round, use <b>Retry mistakes</b>.</p>
              </div>
            )}
          </div>

          <aside className="p-4 bg-white rounded-2xl shadow space-y-4">
            <div>
              <h2 className="font-semibold mb-2">Progress</h2>
              <ul className="text-sm space-y-1">
                <li>Total answered: <b>{stats.total}</b></li>
                <li>Correct: <b className="text-emerald-700">{stats.correct}</b></li>
                <li>Wrong: <b className="text-red-700">{stats.wrong}</b></li>
                <li>Accuracy: <b>{stats.acc}%</b></li>
              </ul>
            </div>
            <div>
              <h2 className="font-semibold mb-2">Words in section</h2>
              <div className="h-60 overflow-auto border rounded-xl p-2 text-sm">
                {(BANK[section]||[]).map(w => (
                  <div key={w} className="flex items-center justify-between gap-2 py-0.5">
                    <span className="truncate" title={w}>{w}</span>
                    <button className="text-xs px-2 py-1 border rounded-lg" onClick={() => speak(w, voice)}>▶︎</button>
                  </div>
                ))}
              </div>
            </div>
            <div className="text-xs text-slate-500">
              All word lists mirror the user's PDF. Audio uses your browser's British voice (set system English to UK for best results).
            </div>
          </aside>
        </section>

        <footer className="text-xs text-slate-500">
          <p>Trainer runs locally in your browser. No data leaves this page.</p>
        </footer>
      </div>
    </div>
  );
}
