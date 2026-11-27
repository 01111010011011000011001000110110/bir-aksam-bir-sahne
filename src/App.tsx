
import { useEffect, useMemo, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Heart, ChevronRight, RotateCcw, Sparkles, ArrowLeft, LockKeyhole, Star } from 'lucide-react'
import World from './components/World'

type Choice = { label: string; response: string; points: number }
type Scene = {
  name: string
  title: string
  intro: string
  lines: [string, string][]
  question: string
  choices: Choice[]
  button: string
}

const scenes: Scene[] = [
  {
    name: 'İlk Mesajlar',
    title: 'Bir bildirim, kocaman bir gülümseme.',
    intro: 'Akşam yaklaşırken telefonun ekranı aydınlanıyor. Beklediğin mesaj sonunda geliyor.',
    lines: [
      ['Ясмин', 'Bu akşam için heyecanlı mısın?'],
      ['Леонид', 'Seninle geçireceğim her an için heyecanlıyım.'],
      ['Ясмин', 'Biraz soğuk olacak gibi.'],
      ['Леонид', 'Merak etme, güzel bir akşam bizi bekliyor.']
    ],
    question: 'Ясмин son bir mesaj daha gönderiyor. Ne cevap verirsin?',
    choices: [
      {
        label: '“Gülüşünü görmek için sabırsızlanıyorum.”',
        response: 'Ясмин mesajı okur okumaz gülümsüyor. “Ben de…” diye cevap veriyor.',
        points: 2
      },
      {
        label: '“Planımız hazır, gerisi güzel bir sürpriz.”',
        response: 'Ясмин merakla gülüyor. “Sürprizleri severim, bakalım!”',
        points: 1
      }
    ],
    button: 'Hazırlanmaya geç'
  },
  {
    name: 'Hazırlık',
    title: 'Aynanın karşısında tatlı bir telaş.',
    intro: 'Şehir akşam ışıklarına bürünürken iki ayrı evde aynı heyecan yaşanıyor.',
    lines: [
      ['Anlatıcı', 'Ясмин saçlarını düzeltir, gözlüğünü takar ve en sevdiği bej paltosunu giyer.'],
      ['Anlatıcı', 'Леонид koyu renk paltosunu alır. Anahtarlarını kontrol edip kapıyı kapatır.'],
      ['Anlatıcı', 'İkisinin de aklında aynı düşünce vardır: Bu akşam güzel geçsin.']
    ],
    question: 'Evden çıkmadan önce küçük bir ayrıntı seçiyorsun.',
    choices: [
      {
        label: 'Yanına küçük bir çiçek al.',
        response: 'Çiçeği dikkatlice paltonun içine yerleştiriyorsun. Küçük bir jest, kocaman bir gülümseme olabilir.',
        points: 2
      },
      {
        label: 'En sevdiği şarkıyı aklında tut.',
        response: 'Bu akşam ona güzel bir şarkıdan bahsetmeye karar veriyorsun.',
        points: 1
      }
    ],
    button: 'Buluşmaya git'
  },
  {
    name: 'Ankara’da Buluşma',
    title: 'Soğuk bir Ankara akşamında iki tanıdık gülümseme.',
    intro: 'Sokak lambaları yanmış, kaldırım taşları akşamın serinliğini toplamış. Buluşma noktasında onu görüyorsun.',
    lines: [
      ['Ясмин', 'Sonunda geldin.'],
      ['Леонид', 'Seni bekletmek istemezdim.'],
      ['Ясмин', 'İyi ki geldin. Bugün çok güzel görünüyorsun.'],
      ['Леонид', 'Sen de her zamanki gibi çok güzelsin.']
    ],
    question: 'Ясмин gülümseyerek sana yaklaşıyor. İlk ne yaparsın?',
    choices: [
      {
        label: 'Çiçeği uzatıp ona sarıl.',
        response: 'Ясмин çiçeği alırken gözleri parlıyor. Sarılmanızla soğuk Ankara akşamı bir anda ısınıyor.',
        points: 2
      },
      {
        label: 'Gülümseyip kol kola tiyatroya yürümeyi teklif et.',
        response: 'Ясмин koluna giriyor. Birlikte yürümeye başlıyorsunuz; sohbet kendiliğinden akıyor.',
        points: 1
      }
    ],
    button: 'Tiyatroya gir'
  },
  {
    name: 'Tiyatro',
    title: 'Kadife koltuklar, bordo perdeler ve sıcak ışıklar.',
    intro: 'Salona girdiğinizde loş ışıklar, kadife koltuklar ve sahneden gelen hafif uğultu sizi karşılıyor.',
    lines: [
      ['Anlatıcı', 'Yerlerinize oturuyorsunuz. Salonun ışıkları yavaşça sönüyor.'],
      ['Ясмин', 'Tiyatronun atmosferini çok seviyorum.'],
      ['Леонид', 'Ben de. Hele yanında sevdiğim biri varsa…'],
      ['Anlatıcı', 'Perde açılıyor. Sahnedeki iki gezgin, aynı yıldızı ararken yollarının zaten birlikte olduğunu keşfediyor.'],
      ['Ясмин', 'Ne güzel bir hikâye…']
    ],
    question: 'Oyunun en duygusal anında ne yaparsın?',
    choices: [
      {
        label: 'Elini nazikçe tut.',
        response: 'Ясмин elini sıkıca tutuyor. İkiniz de gözlerinizi sahneden ayırmadan gülümsüyorsunuz.',
        points: 2
      },
      {
        label: 'Kulağına “Bu sahne bana bizi hatırlattı” diye fısılda.',
        response: 'Ясмин sana dönüp gülümsüyor. “Benim de aklımdan aynı şey geçti,” diyor.',
        points: 2
      }
    ],
    button: 'Gösteri sonrasına geç'
  },
  {
    name: 'Gece Yürüyüşü',
    title: 'Şehrin ışıkları altında, yan yana.',
    intro: 'Gösteri bitiyor. Tiyatrodan çıktığınızda Ankara’nın ışıkları geceyi küçük yıldızlar gibi süslüyor.',
    lines: [
      ['Ясмин', 'Çok güzeldi, değil mi?'],
      ['Леонид', 'Seninle olunca daha da güzeldi.'],
      ['Ясмин', 'Bir dahaki sefere yine birlikte gelelim mi?'],
      ['Леонид', 'Seninle her yere gelirim.']
    ],
    question: 'Yürüyüş biraz daha uzasın istiyorsun. Ne önerirsin?',
    choices: [
      {
        label: 'Biraz daha yürüyüp manzarayı izleyelim.',
        response: 'Adımlarınızı yavaşlatıyorsunuz. Şehrin sesleri uzakta kalırken sohbetiniz sürüyor.',
        points: 2
      },
      {
        label: 'Yakındaki sıcak bir kafeye gidelim.',
        response: 'Ясмин hemen kabul ediyor. “Sıcak bir şeyler içmek harika olur,” diyor.',
        points: 1
      }
    ],
    button: 'Kafeye geç'
  },
  {
    name: 'Küçük Bir Kafe',
    title: 'Camda buğu, masada iki sıcak fincan.',
    intro: 'Küçük kafenin camlarında buğu var. Masanıza iki sıcak içecek geliyor. Dışarıda şehir, içeride huzur…',
    lines: [
      ['Ясмин', 'Bu akşam hiç bitmesin istiyorum.'],
      ['Леонид', 'Bazen güzel anlar kısa sürüyor ama unutulmuyor.'],
      ['Ясмин', 'Bu akşamı unutmayacağım.'],
      ['Леонид', 'Ben de. Hatta şimdiden bir sonrakini düşünmeye başladım.']
    ],
    question: 'Gece sona ermeden ona ne söylemek istersin?',
    choices: [
      {
        label: '“Bu akşamın en güzel yanı seninle olmak.”',
        response: 'Ясмин fincanını masaya bırakıyor. “Benim için de öyle,” diyor.',
        points: 2
      },
      {
        label: '“Bunu tekrar yapalım. Sadece ikimiz.”',
        response: 'Ясмин gülümseyerek başını sallıyor. “Söz. Bir sonraki akşamı şimdiden bekliyorum.”',
        points: 1
      }
    ],
    button: 'Finali gör'
  }
]

const STORAGE_KEY = 'bir-aksam-bir-sahne-save-v2'

type SaveData = {
  unlocked: boolean
  scene: number
  line: number
  score: number
  choices: number[]
}

const initialSave: SaveData = {
  unlocked: false,
  scene: 0,
  line: -1,
  score: 0,
  choices: []
}

export default function App() {
  const [save, setSave] = useState<SaveData>(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY)
      return stored ? { ...initialSave, ...JSON.parse(stored) } : initialSave
    } catch {
      return initialSave
    }
  })

  const [password, setPassword] = useState('')
  const [error, setError] = useState(false)
  const [chosen, setChosen] = useState<number | null>(() => save.choices[save.scene] ?? null)

  const { unlocked, scene, line, score, choices } = save
  const current = scenes[Math.min(scene, scenes.length - 1)]
  const isFinal = scene >= scenes.length

  const progress = useMemo(
    () => Math.round((Math.min(scene, scenes.length) / scenes.length) * 100),
    [scene]
  )

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(save))
  }, [save])

  useEffect(() => {
    setChosen(choices[scene] ?? null)
  }, [scene, choices])

  function update(patch: Partial<SaveData>) {
    setSave(prev => ({ ...prev, ...patch }))
  }

  function enter() {
    if (password === '26112026') {
      update({ unlocked: true })
      setError(false)
    } else {
      setError(true)
    }
  }

  function advanceLine() {
    if (line < current.lines.length - 1) {
      update({ line: line + 1 })
    }
  }

  function choose(index: number) {
    if (chosen !== null) return

    setChosen(index)
    const selected = current.choices[index]

    update({
      score: score + selected.points,
      choices: [...choices, index]
    })
  }

  function nextScene() {
    update({ scene: scene + 1, line: -1 })
  }

  function restart() {
    setChosen(null)
    setSave({ ...initialSave, unlocked: true })
    setPassword('')
  }

  function previousScene() {
    if (scene === 0) return

    const keptChoices = choices.slice(0, scene)
    const keptScore = keptChoices.reduce(
      (total, choice, index) => total + scenes[index].choices[choice].points,
      0
    )

    update({
      scene: scene - 1,
      line: scenes[scene - 1].lines.length - 1,
      score: keptScore,
      choices: keptChoices
    })
  }

  const endingTitle =
    score >= 10
      ? 'Bir akşamdan çok daha fazlası…'
      : score >= 7
        ? 'Güzel bir akşam, güzel bir başlangıç.'
        : 'Bazı akşamlar kalpte yer eder.'

  const endingText =
    score >= 10
      ? 'O gece yalnızca tiyatroya gitmediniz. Birbirinizi yeniden keşfettiniz, küçük anları büyüttünüz ve birlikte yeni anılar biriktirmeye karar verdiniz.'
      : score >= 7
        ? 'Eve dönerken ikinizin de yüzünde aynı gülümseme vardı. Bir sonraki buluşmanın planı çoktan yapılmıştı.'
        : 'O akşamın her ayrıntısı hafızanıza yerleşti. Bazen en güzel hikâyeler, birlikte geçirilen sade bir akşamla başlar.'

  return (
    <main className="app-shell">
      {!unlocked ? (
        <section className="gate">
          <div className="gate-glow" />
          <div className="gate-content">
            <div className="heart-mark"><Heart fill="currentColor" /></div>
            <p className="eyebrow">26 KASIM 2026 · ANKARA</p>
            <h1>Bir Akşam,<br /><em>Bir Sahne</em> <span>❤️</span></h1>
            <p className="subtitle">Bu hikâye iki kişiye özel…</p>

            <form onSubmit={e => { e.preventDefault(); enter() }}>
              <label htmlFor="pass">Hikâyenin anahtarı</label>
              <input
                id="pass"
                value={password}
                onChange={e => setPassword(e.target.value)}
                placeholder="••••••••"
                inputMode="numeric"
                maxLength={8}
                autoComplete="off"
              />
              <button className="primary" type="submit">
                <LockKeyhole size={16} /> Hikâyeyi Aç <ChevronRight size={18} />
              </button>
            </form>

            {error && <p className="error">Bu hikâyenin kapısı yalnızca doğru anahtarla açılır ❤️</p>}
            <small>İki kişilik küçük bir evren.</small>
          </div>
        </section>
      ) : (
        <>
          <header className="topbar">
            <div className="brand"><Heart size={17} fill="currentColor" /> Bir Akşam, Bir Sahne</div>
            <div className="top-actions"><span>26.11.2026 · ANKARA</span></div>
          </header>

          <section className="game-layout">
            <div className="stage">
              <World scene={Math.min(scene, 5)} />

              <div className="scene-chip">
                <Sparkles size={14} />{isFinal ? 'Son Sahne' : current.name}
              </div>

              {isFinal && (
                <div className="final-overlay">
                  <p>26 Kasım 2026 – Ankara</p>
                  <h2>İyi ki o akşam<br />buluştuk. <span>❤️</span></h2>
                </div>
              )}

              <div className="stage-hint">
                Karakterleri çevirmek için sürükle · Yakınlaştırmak için tekerlek veya iki parmak
              </div>
            </div>

            <aside className="story-panel">
              <div className="progress-row">
                <span>HİKÂYE</span>
                <span>{isFinal ? 'TAMAMLANDI' : `${scene + 1} / ${scenes.length}`}</span>
              </div>

              <div className="progress"><i style={{ width: `${progress}%` }} /></div>

              {isFinal ? (
                <AnimatePresence mode="wait">
                  <motion.div key="ending" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}>
                    <p className="eyebrow">SON · 26 KASIM 2026</p>
                    <h2>{endingTitle}</h2>
                    <p className="ending-copy">{endingText}</p>

                    <div className="ending-card">
                      <Star size={20} />
                      <p>“Belki de en güzel oyun, sahnede izlediğimiz değil; birlikte yaşadığımızdı.”</p>
                      <small>— Bir Akşam, Bir Sahne</small>
                    </div>

                    <div className="story-controls">
                      <button className="primary" onClick={restart}>
                        <RotateCcw size={16} /> Hikâyeyi yeniden yaşa
                      </button>
                    </div>
                  </motion.div>
                </AnimatePresence>
              ) : (
                <>
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={scene}
                      initial={{ opacity: 0, y: 12 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -8 }}
                      transition={{ duration: .3 }}
                    >
                      <p className="eyebrow">SAHNE {String(scene + 1).padStart(2, '0')}</p>
                      <h2>{current.title}</h2>
                      <p className="scene-intro">{current.intro}</p>

                      <div className="dialogue">
                        {line < 0 ? (
                          <div className="empty-dialogue">
                            <Heart size={22} />
                            <p>Hazırsan bu küçük anıyı birlikte yaşayalım.</p>
                          </div>
                        ) : (
                          <div className="bubble">
                            <small>{current.lines[line][0]}</small>
                            <p>{current.lines[line][1]}</p>
                          </div>
                        )}
                      </div>

                      {line === current.lines.length - 1 && (
                        <div className="choice-area">
                          <p className="choice-question">{current.question}</p>

                          {current.choices.map((choice, index) => (
                            <button
                              key={choice.label}
                              className={`choice ${chosen === index ? 'selected' : ''}`}
                              onClick={() => choose(index)}
                              disabled={chosen !== null}
                            >
                              {choice.label}
                            </button>
                          ))}

                          {chosen !== null && (
                            <div className="choice-response">
                              <Heart size={15} fill="currentColor" />
                              <p>{current.choices[chosen].response}</p>
                            </div>
                          )}
                        </div>
                      )}
                    </motion.div>
                  </AnimatePresence>

                  <div className="story-controls">
                    {line < current.lines.length - 1 ? (
                      <button className="primary" onClick={advanceLine}>
                        {line < 0 ? 'Hikâyeye başla' : 'Devam et'} <ChevronRight size={18} />
                      </button>
                    ) : (
                      <button className="primary" onClick={nextScene} disabled={chosen === null}>
                        {current.button} <ChevronRight size={18} />
                      </button>
                    )}

                    <div className="secondary-row">
                      <button className="secondary" onClick={previousScene} disabled={scene === 0}>
                        <ArrowLeft size={15} /> Önceki sahne
                      </button>
                      <button className="secondary" onClick={restart}>
                        <RotateCcw size={15} /> Baştan başla
                      </button>
                    </div>
                  </div>

                  <div className="note">
                    <span>✦</span> Seçimlerin hikâyenin finalini etkiler. İlerlemen bu cihazda otomatik saklanır.
                  </div>
                </>
              )}
            </aside>
          </section>

          <footer>
            <span>Özgün, prosedürel 3D karakterler</span>
            <span>Sevgiyle tasarlandı <Heart size={12} fill="currentColor" /></span>
          </footer>
        </>
      )}
    </main>
  )
}
