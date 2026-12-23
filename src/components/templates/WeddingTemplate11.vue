<script setup>
/**
 * WeddingTemplate11Fixed.vue 
 * Khmer traditional wedding invitation (cream + gold), mobile-first.
 * Install:  npm i lucide-vue-next axios
 * Use:      <WeddingTemplate11Fixed :wedding="apiData" />  (missing fields fall back to the sample)
 */
import { ref, reactive, computed, onMounted, onBeforeUnmount } from 'vue'
import axios from 'axios'
import {
  Home, CalendarDays, MapPin, Camera, Heart, Gift, MailCheck,
  X, Send, Clock3, CalendarPlus, Sparkles,
} from 'lucide-vue-next'
/* =========================================================
   1. DATA  — edit here, or pass your Laravel API data as :wedding
   ========================================================= */
const props = defineProps({ wedding: { type: Object, default: () => ({}) } })

const sample = {
  slug: 'sokhit-neth',                       // used for the RSVP API url
  groom: 'សុឃីត', bride: 'ស្រីណេត',
  groomEnglish: 'sokith', brideEnglish: 'sreyneth',
  groomFamily: ['លោក ទេព​​ សុខា ', ' អ្នកស្រី ទេព ណារិទិ្ធ'],     // groom's parents
  brideFamily: ['លោក ណៃ ណាក់ '],     // bride's parents
  dateISO: '2027-01-17T16:50:00+07:00',          // used by countdown + calendar file
  date: 'ថ្ងៃអាទិត្យ ទី ១៧ ខែ មករា ឆ្នាំ ២០២៧',
  time: 'ម៉ោង ៤:៣០ ល្ងាច',
  venue: 'គេហដ្ឋានខាងស្រី',                 // ← location name (change me)
  address: 'ខេត្តសៀមរាប ស្រុកសៀមរាប​ សង្កាត់សៀមរាប ភូមិអារញ្ញ',          // ← location address (change me)
  mapQuery: 'Siem Reap Province, Siem Reap District, Aranh Village',
  mapUrl: 'https://maps.app.goo.gl/mdYGsY7mwsCZGEy56', // UPDATED Google Maps destination link
  phone: '0962769916',
  message: 'សូមគោរពអញ្ជើញ ឯកឧត្តម លោកជំទាវ លោក លោកស្រី អ្នកនាងកញ្ញា និងភ្ញៀវកិត្តិយសទាំងអស់ ចូលរួមជាអធិបតី និងជាភ្ញៀវកិតិ្តយសដើម្បីប្រសិទ្ធពរជ័យសិរិសួស្ដី ក្នុងពិធីមង្គលអាពាហ៏ពិពាហ៏កូនប្រុស ស្រី​ របស់យើងខ្ញុំ។',
  descriptionEn: 'Together with their families, the bride and groom respectfully invite you to celebrate their wedding and share in the joy of this special occasion.',
  schedule: [
    { time: '០៧:០០ ព្រឹក', title: 'ពិធីហែជំនូន', desc: 'ជួបជុំភ្ញៀវកិត្តិយស និងចាប់ផ្តើមពិធីប្រពៃណី' },
    { time: '០៧:៣០ ព្រឹក', title: 'ពិធីតាមប្រពៃណីខ្មែរ', desc: 'ពិធីសាស្លាកំណត់ និងបំពាកក់ចិញ្ចៀន' },
    { time: '០8:3០ ព្រឹក', title: 'ពិធីសូត្រមន្តចម្រើនព្រះបរិត្ត', desc: 'ពិធីសូត្រមន្តចម្រើនព្រះបរិត្ត និងអបអរសាទរជាមួយគ្នា' },
    { time: '០៩:3០ ព្រឹក', title: 'ពិធីកាត់សក់បង្កក់សិរី', desc: 'ពិធីតាមប្រពៃណីខ្មែរ' },
    { time: '10:៣០ ព្រឹក', title: 'ពិធីសំពះផ្ទឹម', desc: 'ពិធីចងដៃ និងជូនពរគូស្វាមីភរិយាថ្មី' },
    { time: '១២:៣០ ថ្ងៃត្រង់', title: 'ពិសាអាហារថ្ងៃត្រង់', desc: 'អញ្ជើញភ្ញៀវកិត្តិយសទាំងអស់ចូលរួមពិសាអាហារថ្ងៃត្រង់ជាមួយគ្នា' },
    { time: '៥:30 ល្ងាច', title: 'ពិធីជប់លៀង', desc: 'អញ្ជើញភ្ញៀវកិត្តិយសចូលរួមជាមួយគ្នា' },
  ],
  gallery: [                                      // demo photos — replace with your own URLs
    '/images/img1.webp',
    '/images/img2.webp',
    '/images/img3.webp',
    '/images/img4.webp',
    '/images/img5.webp',
    '/images/img6.webp',
    '/images/img7.webp',
    '/images/img8.webp',
    
  ],
  thanks: 'សូមថ្លែងអំណរគុណយ៉ាងជ្រាលជ្រៅ ចំពោះការអញ្ជើញចូលរួមជាភ្ញៀវកិត្តិយសក្នុងពិធីមង្គលការរបស់យើងខ្ញុំ។ សូមប្រកបតែភាពសុខដុម ចម្រុងចម្រើន និងសុភមង្គលជានិច្ចនិរន្តរ៍។',
  mailapologies: 'យើងខ្ញុំជាមាតា បិតា កូនប្រុស-កូនស្រី សូមអភ័យទោសក្នុងករណីពុំបានជូនសំបុត្រអញ្ជើញដោយផ្ទាល់។ សូមអញ្ជើញចូលរួមជាអធិបតី និងជាភ្ញៀវកិត្តិយសដោយមេត្រីភាព។',
  gift: { qrUrl: '/images/qr-code.png', bank: 'ABA Bank', accountName: 'Nai Sreyneth', accountNo: '000 123 456' },
  musicUrl: '',                                   // mp3 url; empty = no music
}
const w = computed(() => ({ ...sample, ...props.wedding }))


/* =========================================================
   OPENING SCREEN + HIDDEN BACKGROUND MUSIC
========================================================= */

const opened = ref(false)
const audioPlayer = ref(null)

async function enterInvitation() {
  // Open the wedding invitation
  opened.value = true

  // Start background music after visitor clicks the button
  try {
    await audioPlayer.value?.play()
  } catch (error) {
    console.warn('Background music could not start:', error)
  }
}

/* =========================================================
   3. NAVIGATION  — fixed pill bar + scroll spy (highlights current section)
   ========================================================= */
const nav = [
  { id: 'home', icon: Home }, { id: 'schedule', icon: CalendarDays },
  { id: 'venue', icon: MapPin }, { id: 'gallery', icon: Camera },
  { id: 'thanks', icon: Heart }, { id: 'gift', icon: Gift }, { id: 'rsvp', icon: MailCheck },
]
const active = ref('home')
const scroller = ref(null)
let observer

function go(id) {
  document.getElementById('t11-' + id)?.scrollIntoView({ behavior: 'smooth' })
}

/* =========================================================
   4. COUNTDOWN + SAVE-TO-CALENDAR (.ics file)
   ========================================================= */
const now = ref(Date.now())
let timer
const left = computed(() => {
  const diff = Math.max(0, new Date(w.value.dateISO).getTime() - now.value)
  return {
    DAYS: Math.floor(diff / 86400000),
    HOURS: Math.floor(diff / 3600000) % 24,
    MINUTES: Math.floor(diff / 60000) % 60,
    SECONDS: Math.floor(diff / 1000) % 60,
  }
})
const dateEn = computed(() => {
  const d = new Date(w.value.dateISO)
  return d.toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })
    + ' at ' + d.toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' })
})
const initials = computed(() => `${w.value.groomEnglish[0]} ${w.value.brideEnglish[0]}`) // monogram letters

function saveToCalendar() {
  const fmt = (d) => d.toISOString().replace(/[-:]|\.\d{3}/g, '')
  const start = new Date(w.value.dateISO)
  const end = new Date(start.getTime() + 4 * 3600e3)
  const ics = ['BEGIN:VCALENDAR', 'VERSION:2.0', 'BEGIN:VEVENT',
    `DTSTART:${fmt(start)}`, `DTEND:${fmt(end)}`,
    `SUMMARY:Wedding of ${w.value.groomEnglish} & ${w.value.brideEnglish}`,
    `LOCATION:${w.value.venue}`, 'END:VEVENT', 'END:VCALENDAR'].join('\n')
  const a = document.createElement('a')
  a.href = URL.createObjectURL(new Blob([ics], { type: 'text/calendar' }))
  a.download = 'wedding.ics'
  a.click()
}

/* =========================================================
   5. GOOGLE MAPS  (embed + "open directions" link)
   ========================================================= */
const q = computed(() => encodeURIComponent(w.value.mapQuery))
const mapEmbed = computed(() => `https://maps.google.com/maps?q=${q.value}&output=embed`)
const mapLink = computed(() => 'https://maps.app.goo.gl/mdYGsY7mwsCZGEy56')


/* =========================================================
   6. GALLERY LIGHTBOX
   ========================================================= */
const lightbox = ref(null)
const galleryObserver = ref(null)
const loadedGallery = ref(new Set())

function setupGalleryLazyLoading() {
  galleryObserver.value?.disconnect()

  if (!scroller.value || !('IntersectionObserver' in window)) {
    loadedGallery.value = new Set(w.value.gallery.map((_, i) => i))
    return
  }

  galleryObserver.value = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return

      const index = Number(entry.target.dataset.galleryIndex)

      loadedGallery.value = new Set([
        ...loadedGallery.value,
        index,
      ])

      galleryObserver.value?.unobserve(entry.target)
    })
  }, {
    root: scroller.value,
    rootMargin: '250px 0px',
    threshold: 0.01,
  })

  document.querySelectorAll('[data-gallery-index]').forEach((element) => {
    galleryObserver.value.observe(element)
  })
}
const qrFailed = ref(false)

onMounted(() => {
  timer = setInterval(() => (now.value = Date.now()), 1000)

  observer = new IntersectionObserver(
    (entries) => entries.forEach((e) => {
      if (e.isIntersecting) {
        active.value = e.target.id.replace('t11-', '')
      }
    }),
    { root: scroller.value, threshold: 0.5 },
  )

  nav.forEach((n) => {
    const el = document.getElementById('t11-' + n.id)
    if (el) observer.observe(el)
  })

  setupGalleryLazyLoading()
})
onBeforeUnmount(() => {
  clearInterval(timer)
  observer?.disconnect()
  galleryObserver.value?.disconnect()
})
/* =========================================================
   7. RSVP  — POST /api/weddings/{slug}/rsvps  (Laravel)
   ========================================================= */
const form = reactive({ guest_name: '', phone: '', attending: true, guests_count: 1, message: '' })
const rsvp = reactive({ loading: false, done: false, error: '' })

async function submitRsvp() {
  if (!form.guest_name.trim()) { rsvp.error = 'សូមបញ្ចូលឈ្មោះរបស់អ្នក'; return }
  rsvp.loading = true; rsvp.error = ''
  try {
    await axios.post(`/api/weddings/${w.value.slug}/rsvps`, form)
    rsvp.done = true
  } catch (e) {
    rsvp.error = e.response?.data?.message || 'មានបញ្ហា សូមព្យាយាមម្តងទៀត'
  } finally {
    rsvp.loading = false
  }
}

/* =========================================================
   8. LIFECYCLE  — start the clock + scroll spy, clean up on leave
   ========================================================= */
onMounted(() => {
  timer = setInterval(() => (now.value = Date.now()), 1000)
  observer = new IntersectionObserver(
    (entries) => entries.forEach((e) => e.isIntersecting && (active.value = e.target.id.replace('t11-', ''))),
    { root: scroller.value, threshold: 0.5 },
  )
  nav.forEach((n) => { const el = document.getElementById('t11-' + n.id); if (el) observer.observe(el) })
})
onBeforeUnmount(() => { clearInterval(timer); observer?.disconnect() })
const pad = (n) => String(n).padStart(2, '0')
</script>

<template>
  <div class="t11">
    <!-- ---------- Shared SVG defs: gold gradient, corner ornament, Angkor Wat silhouette ---------- -->
    <svg width="0" height="0" class="abs">
      <defs>
        <linearGradient id="t11g" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stop-color="#f8df9a" /><stop offset=".5" stop-color="#c8963e" /><stop offset="1" stop-color="#8a5a1c" />
        </linearGradient>
        <symbol id="t11orn" viewBox="0 0 100 100"><!-- gold corner flourish -->
          <path d="M4 96V30C4 14 14 4 30 4h66" fill="none" stroke="url(#t11g)" stroke-width="3" />
          <path d="M14 96V40c0-14 12-26 26-26h56" fill="none" stroke="url(#t11g)" stroke-width="1.5" />
          <path d="M18 18c14-2 24 6 22 18-10-2-14-8-22-18zM18 18c-2 14 6 24 18 22-2-10-8-14-18-22zM46 8c8 4 10 12 4 18-6-6-8-12-4-18zM8 46c4 8 12 10 18 4-6-6-12-8-18-4z" fill="url(#t11g)" />
          <circle cx="18" cy="18" r="5" fill="url(#t11g)" />
        </symbol>
        <symbol id="t11angkor" viewBox="0 0 120 90"><!-- temple watermark -->
          <path fill="currentColor" d="M10 90V70h14V60h8V40l6-10 6 10v20h8V50l8-24 8 24v10h8V40l6-10 6 10v20h8v10h14v20z" />
        </symbol>
      </defs>
    </svg>

    <div class="card paper">
      <!-- ---------- Gold ornate frame (always on top, never blocks taps) ---------- -->
      <div class="frame">
        <svg v-for="c in ['tl', 'tr', 'br', 'bl']" :key="c" :class="['corner', c]"><use href="#t11orn" /></svg>
      </div>
      
    <!-- Hidden background wedding music -->
    <audio
      ref="audioPlayer"
      src="/audio/videoplayback.mp4"
      loop
      preload="auto"
    ></audio>

      <!-- ================= A. OPENING SCREEN ================= -->
      <transition name="fade">
        <div v-if="!opened" class="opening paper">

          <div class="opening-content">

            <!-- Top invitation text -->
            <p class="kh opening-subtitle">
              សូមគោរពអញ្ជើញ
            </p>

            <div class="opening-divider">
              <span></span>
              <span class="opening-star">✦</span>
              <span></span>
            </div>

            <h1 class="kh opening-title">
              សិរីមង្គលអាពាហ៍ពិពាហ៍
            </h1>

            <p class="opening-caption">
              WEDDING CELEBRATION
            </p>

            <!-- Bride and groom names -->
            <div class="opening-names">
              <p class="kh opening-name">{{ w.groom }}</p>
              <p class="opening-amp">&</p>
              <p class="kh opening-name">{{ w.bride }}</p>
            </div>

            <!-- Wedding logo -->
              <img
                class="wedding-logo"
                src="/images/k-n-logo.webp"
                alt="K & N wedding monogram"
              />
            <!-- Wedding date -->
            <p class="opening-date">
              {{ dateEn }}
            </p>

            <!-- Enter button -->
            <button class="btn-gold opening-button" @click="enterInvitation">
              ✧ បើកលិខិតអញ្ជើញ ✧
            </button>

          </div>
        </div>
      </transition>


      <!-- ================= SCROLL AREA ================= -->
      <div ref="scroller" class="scroller">

        <!-- B1. HOME / INVITATION TEXT -->
        <section id="t11-home" class="sec">
          <svg class="angkor"><use href="#t11angkor" /></svg>
          <h2 class="kh gold h1">សិរីមង្គលអាពាហ៍ពិពាហ៍</h2>
          <div class="parents kh">
            <div><p v-for="n in w.groomFamily" :key="n">{{ n }}</p></div>
            <div><p v-for="n in w.brideFamily" :key="n">{{ n }}</p></div>
          </div>
          <hr class="rule" />
          <h2 class="kh gold h1">មានកិត្តិយសសូមគោរពអញ្ជើញ</h2>
          <p class="kh body">{{ w.message }}</p>

          <!-- groom · monogram · bride -->
          <div class="names">
            <div><small class="kh">កូនប្រុសនាម</small><b class="kh">{{ w.groom }}</b><i>{{ w.groomEnglish }}</i></div>
            <img class="wedding-logo small" src="/images/k-n-logo.webp" alt="K & N wedding monogram" />
            <div><small class="kh">កូនស្រីនាម</small><b class="kh">{{ w.bride }}</b><i>{{ w.brideEnglish }}</i></div>
          </div>

          <p class="kh body">{{ w.date }} វេលា{{ w.time }}</p>
          <hr class="rule" />
          <h4 class="serif gold-solid">Wedding Invitation</h4>
          <p class="serif body-en">{{ w.descriptionEn }}</p>
          <p class="serif bold gold-solid">{{ dateEn }}</p>
        </section>

        <!-- B2. SCHEDULE + COUNTDOWN -->
        <section id="t11-schedule" class="sec">
          <svg class="angkor"><use href="#t11angkor" /></svg>
          <p class="label">SAVE THE DATE</p>
          <h2 class="kh gold h1">ចំនួនថ្ងៃរាប់ថយក្រោយ</h2>
          <div class="countdown">
            <div v-for="(v, k) in left" :key="k"><b>{{ pad(v) }}</b><small>{{ k }}</small></div>
          </div>
          <hr class="rule" />
          <p class="serif bold gold-solid">{{ dateEn }}</p>
          <button class="btn-white" @click="saveToCalendar"><CalendarPlus :size="18" /> <b class="kh">កត់ត្រាថ្ងៃចូលរួម</b> <small>Save to Calendar</small></button>

          <p class="kh sub-label">កម្មវិធី</p>
          <h2 class="kh gold h1 big">សិរីមង្គលអាពាហ៍ពិពាហ៍</h2>
          <ul class="timeline">
            <li v-for="e in w.schedule" :key="e.time">
              <span class="dot"><Sparkles :size="20" /></span>
              <div class="kh"><small>{{ e.time }}</small><h4>{{ e.title }}</h4><p>{{ e.desc }}</p></div>
            </li>
          </ul>
        </section>

        <!-- B3. VENUE + MAP -->
        <section id="t11-venue" class="sec">
          <svg class="angkor"><use href="#t11angkor" /></svg>
          <MapPin class="ic" :size="26" />
          <h2 class="kh gold h1">ទីតាំងកម្មវិធី</h2>
          <p class="kh body"><b>{{ w.venue }}</b><br />{{ w.address }}</p>
          <p class="kh clock"><Clock3 :size="15" /> {{ w.time }} · {{ w.phone }}</p>
          <div class="location-guide">
            <h3 class="kh">ផែនទីបង្ហាញផ្លូវ</h3>
            <img
              src="/images/location-guide.webp"
              alt="Wedding venue direction map"
              loading="lazy"
            />
          </div>

          <div class="map">
            <iframe :src="mapEmbed" title="Wedding location" loading="lazy" />
            <a :href="mapLink" target="_blank" rel="noopener">Open in Maps ↗</a>
          </div>
        </section>

        
      <!-- B4. GALLERY -->
      <section id="t11-gallery" class="sec gallery-section">
        <svg class="angkor"><use href="#t11angkor" /></svg>

        <h2 class="kh gold h1">កម្រងរូបភាព</h2>
        <p class="serif body-en">Our beautiful moments</p>

        <div class="grid">
          <button
            v-for="(p, i) in w.gallery"
            :key="`${p}-${i}`"
            :data-gallery-index="i"
            :class="{ wide: i === 0 }"
            type="button"
            @click="lightbox = p"
          >
            <img
              v-if="loadedGallery.has(i)"
              :src="p"
              :alt="`Wedding photo ${i + 1}`"
              loading="lazy"
              decoding="async"
              width="600"
              height="800"
            />
            <span v-else class="image-placeholder"></span>
          </button>
        </div>
      </section>


        <!-- B5. THANK YOU + APOLOGY (combined to remove excessive page gap) -->
        <section id="t11-thanks" class="sec thanks-section">
          <svg class="angkor"><use href="#t11angkor" /></svg>
          <Heart class="ic" :size="26" fill="currentColor" />
          <h2 class="kh gold h1">សេចក្តីថ្លែងអំណរគុណ</h2>
          <p class="kh body">{{ w.thanks }}</p>

          <div class="apology-block">
            <hr class="rule" />
            <Heart class="ic" :size="24" />
            <h2 class="kh gold h1">លិខិតសូមអភ័យទោស</h2>
            <p class="kh body">{{ w.mailapologies }}</p>
          </div>
        </section>

        <!-- B6. WEDDING GIFT (QR)
        <section id="t11-gift" class="sec">
          <div class="gift">
            <p class="serif bold">Wedding Gift</p>
            <h2 class="kh gold h1">ស្កេន QR ដើម្បីផ្ញើចំណងដៃ</h2>
            <div class="qr">
              <img
                v-if="w.gift?.qrUrl && !qrFailed"
                :src="w.gift.qrUrl"
                alt="Wedding gift QR code"
                @error="qrFailed = true"
              />
            </div>
            <p class="serif bold">{{ w.gift.bank }}</p>
            <p class="serif">{{ w.gift.accountName }} · {{ w.gift.accountNo }}</p>
          </div>
        </section> -->

        <!-- B7. RSVP -->
        <section id="t11-rsvp" class="sec last">
          <MailCheck class="ic" :size="28" />
          <h2 class="kh gold h1">ឆ្លើយតបការអញ្ជើញ</h2>
          <p v-if="rsvp.done" class="kh body">សូមអរគុណ! យើងបានទទួលចម្លើយរបស់អ្នក។</p>
          <form v-else class="rsvp" @submit.prevent="submitRsvp">
            <input v-model="form.guest_name" class="field kh" placeholder="ឈ្មោះរបស់អ្នក" aria-label="Your name" />
            <input v-model="form.phone" class="field kh" placeholder="លេខទូរស័ព្ទ" aria-label="Phone" />
            <div class="two">
              <button type="button" :class="['pill kh', { on: form.attending }]" @click="form.attending = true">នឹងចូលរួម</button>
              <button type="button" :class="['pill kh', { on: !form.attending }]" @click="form.attending = false">មិនអាចចូលរួម</button>
            </div>
            <input v-model.number="form.guests_count" type="number" min="1" max="20" class="field kh" placeholder="ចំនួនភ្ញៀវ" aria-label="Guests" />
            <textarea v-model="form.message" rows="3" class="field kh" placeholder="ពាក្យជូនពរ..." aria-label="Message" />
            <p v-if="rsvp.error" class="err">{{ rsvp.error }}</p>
            <button class="btn-gold full" :disabled="rsvp.loading"><Send :size="16" /> {{ rsvp.loading ? '...' : 'ផ្ញើ' }}</button>
          </form>
        </section>
      </div>

      <!-- ================= C. BOTTOM NAV ================= -->
      <nav v-if="opened" class="bnav" aria-label="Sections">
        <button v-for="n in nav" :key="n.id" :class="{ on: active === n.id }" :aria-label="n.id" @click="go(n.id)">
          <component :is="n.icon" :size="20" />
        </button>
      </nav>

      <!-- ================= D. LIGHTBOX ================= -->
      <div v-if="lightbox" class="lightbox" @click="lightbox = null">
        <img :src="lightbox" alt="Wedding photo" />
        <button class="close" aria-label="Close"><X :size="26" /></button>
      </div>
    </div>
  </div>
</template>

<style>
/* ---------- fonts: Khmer serif + elegant Latin serif ---------- */
@import url('https://fonts.googleapis.com/css2?family=Noto+Serif+Khmer:wght@400;600;700&family=Cormorant+Garamond:ital,wght@0,500;0,700;1,500&display=swap');

/* ---------- layout: centered portrait card, full height ---------- */
.t11{position:fixed;inset:0;display:flex;justify-content:center;background:#2a1b0c;font-family:'Cormorant Garamond',serif;color:#8a5a1c}
.t11 .abs{position:absolute}
.t11 .card{position:relative;width:100%;max-width:499px;height:100%;overflow:hidden}
.t11 .paper{background:radial-gradient(ellipse at 50% 0%,#fdf4df,#f3e2ba 55%,#ecd6a4)}
.t11 .kh{font-family:'Noto Serif Khmer',serif}
.t11 .serif{font-family:'Cormorant Garamond',serif}

/* ---------- gold frame + corners ---------- */
.t11 .frame{position:absolute;inset:8px;z-index:30;pointer-events:none;border:6px solid transparent;
  border-image:linear-gradient(135deg,#f8df9a,#c8963e 45%,#8a5a1c 70%,#f1d27d) 1}
.t11 .frame::after{content:'';position:absolute;inset:6px;border:1.5px solid #d6a850}
.t11 .corner{position:absolute;width:96px;height:96px}
.t11 .tl{top:-8px;left:-8px}.t11 .tr{top:-8px;right:-8px;transform:rotate(90deg)}
.t11 .br{bottom:-8px;right:-8px;transform:rotate(180deg)}.t11 .bl{bottom:-8px;left:-8px;transform:rotate(-90deg)}

/* ---------- text styles ---------- */
.t11 .gold{background:linear-gradient(180deg,#c99637,#9a6420);-webkit-background-clip:text;background-clip:text;color:transparent}
.t11 .gold-solid{color:#a06d22}
.t11 .h1{font-size:27px;line-height:1.5;font-weight:600}.t11 .h1.big{font-size:32px}
.t11 .body{font-size:15px;line-height:2.1;margin:14px 0}.t11 .body-en{font-size:17px;line-height:1.7;margin:10px 0}
.t11 .bold{font-weight:700}.t11 .label{font-size:12px;letter-spacing:.3em}
.t11 .sub-label{margin-top:40px;font-size:18px}
.t11 .rule{width:40%;height:1px;border:0;margin:26px auto;background:linear-gradient(90deg,transparent,#cfae6a,transparent)}
.t11 .ic{margin:0 auto;color:#b9822a}
.t11 .angkor{position:absolute;right:20px;top:28px;width:200px;height:150px;color:#c8963e;opacity:.18;pointer-events:none}

/* ---------- sections ---------- */
.t11 .scroller {
  height: 100%;
  overflow-y: auto;
  overflow-x: hidden;
  scroll-snap-type: none;
  scroll-behavior: auto;
  -webkit-overflow-scrolling: touch;
}
.t11 .sec{position:relative;min-height:100%;scroll-snap-align:start;padding:64px 38px 130px;text-align:center}
.t11 .sec.last{padding-bottom:160px}
.t11 .parents{display:grid;grid-template-columns:1fr 1fr;gap:16px;margin-top:16px;font-size:15px}
.t11 .names{display:grid;grid-template-columns:1fr auto 1fr;align-items:center;gap:8px;margin:26px 0}
.t11 .names small{display:block;font-size:12px}.t11 .names b{display:block;font-size:21px;margin:4px 0}.t11 .names i{font-size:17px}

/* ---------- K & N wedding logo ---------- */
.t11 .wedding-logo{display:block;width:min(190px,62vw);height:auto;max-height:245px;object-fit:contain;margin:18px auto;filter:drop-shadow(0 5px 8px #6b3f1233)}
.t11 .wedding-logo.small{width:76px;max-height:100px;margin:0 auto}
/* ---------- monogram (teardrop) ---------- */
.t11 .monogram{display:grid;place-items:center;width:110px;height:130px;margin:22px auto;color:#f8df9a;font-size:30px;letter-spacing:2px;
  border:3px solid #c8963e;border-radius:50% 50% 50% 50%/62% 62% 38% 38%;background:radial-gradient(circle,#6b3f12,#3b1f08);box-shadow:0 0 0 4px #f3e2ba,0 0 0 6px #c8963e}
.t11 .monogram.sm{width:76px;height:92px;font-size:22px;margin:0}

/* ---------- opening screen ---------- */

/* ==========================================
   PREMIUM WEDDING OPENING SCREEN
========================================== */

.t11 .opening {
  position: absolute;
  inset: 0;
  z-index: 20;

  display: flex;
  justify-content: flex-start;
  align-items: center;

  overflow-y: auto;
  overflow-x: hidden;

  padding: 42px 24px 30px;
  text-align: center;

  background:
    linear-gradient(
      180deg,
      rgba(20, 13, 5, 0.28) 0%,
      rgba(20, 13, 5, 0.12) 38%,
      rgba(20, 13, 5, 0.48) 100%
    ),
    url('/images/home1.JPG')
    center center / cover no-repeat;
}

/* Elegant inner gold border */
.t11 .opening::before {
  content: '';
  position: absolute;
  inset: 12px;
  border: 1px solid rgba(248, 223, 154, 0.8);
  box-shadow:
    inset 0 0 0 5px rgba(248, 223, 154, 0.12),
    0 5px 25px rgba(0, 0, 0, 0.2);
  pointer-events: none;
}

/* Main content positioned at the top */
.t11 .opening-content {
  position: relative;
  z-index: 2;

  width: 100%;
  max-width: 390px;
  margin: 0 auto;
  padding: 12px 8px 30px;

  display: flex;
  flex-direction: column;
  align-items: center;
}

/* Small invitation heading */
.t11 .opening-subtitle {
  color: #ffe9b0;
  font-size: 17px;
  font-weight: 600;
  letter-spacing: 1px;
  margin: 0 0 12px;

  text-shadow: 0 2px 8px #000;
}

/* Gold decorative divider */
.t11 .opening-divider {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 12px;
  width: 70%;
  margin: 4px auto 15px;
}

.t11 .opening-divider span:not(.opening-star) {
  height: 1px;
  flex: 1;
  background: linear-gradient(
    90deg,
    transparent,
    #f8df9a,
    transparent
  );
}

.t11 .opening-star {
  color: #ffe3a0;
  font-size: 19px;
}

/* Main Khmer title */
.t11 .opening-title {
  margin: 0;
  max-width: 100%;

  font-size: clamp(23px, 6vw, 30px);
  line-height: 1.65;
  font-weight: 700;

  color: #fff0c5;
  -webkit-text-fill-color: #fff0c5;

  text-shadow:
    0 2px 3px rgba(0, 0, 0, 0.95),
    0 4px 12px rgba(0, 0, 0, 0.7);
}

/* English subtitle */
.t11 .opening-caption {
  color: #f8df9a;
  font-family: 'Cormorant Garamond', serif;
  font-size: 13px;
  letter-spacing: 4px;
  font-weight: 700;
  margin: 8px 0 22px;
  text-shadow: 0 2px 5px #000;
}

/* Names */
.t11 .opening-names {
  width: 100%;
  display: grid;
  grid-template-columns: minmax(0, 1fr) auto minmax(0, 1fr);
  align-items: center;
  justify-content: center;
  gap: 10px;
  margin: 12px auto 18px;
  padding: 0 5px;
}

.t11 .opening-name {
  font-family: 'Noto Serif Khmer', serif;
  font-size: clamp(18px, 5vw, 27px);
  font-weight: 700;
  line-height: 1.8;
  color: #fff5dc;
  margin: 0;
  text-align: center;
  overflow-wrap: anywhere;
  text-shadow:
    0 2px 4px rgba(0, 0, 0, 0.95),
    0 0 12px rgba(0, 0, 0, 0.65);
}


/* Ampersand between names */
.t11 .opening-amp {
  font-family: 'Cormorant Garamond', serif;
  font-size: 27px;
  font-weight: 700;
  font-style: italic;
  color: #f8df9a;
  margin: 0;
  text-align: center;
  text-shadow: 0 2px 5px #000;
}

/* Logo separated from background */
.t11 .opening-logo-wrap {
  display: grid;
  place-items: center;

  width: 145px;
  height: 145px;
  margin: 8px auto 16px;
  padding: 12px;

  border: 1px solid #f8df9a;
  border-radius: 50%;

  background: rgba(35, 22, 9, 0.72);

  box-shadow:
    0 5px 22px rgba(0, 0, 0, 0.4),
    inset 0 0 15px rgba(248, 223, 154, 0.15);
}

.t11 .opening .wedding-logo {
  display: block;
  width: 100%;
  height: 100%;
  object-fit: contain;
  margin: 0;
  filter: drop-shadow(0 3px 5px rgba(0, 0, 0, 0.5));
}

/* Date */
.t11 .opening-date {
  font-family: 'Cormorant Garamond', serif;
  font-size: 17px;
  font-weight: 700;
  color: #fff0bd;
  margin: 4px 0 22px;

  text-shadow:
    0 2px 5px #000,
    0 0 10px rgba(0, 0, 0, 0.7);
}

/* Opening button */
.t11 .opening-button {
  min-width: 220px;
  padding: 13px 25px;

  color: #4a2b0c;
  background: linear-gradient(
    135deg,
    #f8df9a,
    #d5a447,
    #f8df9a
  );

  border: 1px solid #fff0bd;

  box-shadow:
    0 5px 18px rgba(0, 0, 0, 0.35),
    inset 0 1px 2px rgba(255, 255, 255, 0.5);
}

/* Smooth opening transition */
.t11 .fade-leave-active {
  transition: all 0.7s ease;
}

.t11 .fade-leave-to {
  opacity: 0;
  transform: scale(1.04);
}

/* Small screens */
@media (max-width: 380px) {
  .t11 .opening {
    padding: 28px 18px;
  }

  .t11 .opening-logo-wrap {
    width: 120px;
    height: 120px;
  }

  .t11 .opening-caption {
    letter-spacing: 3px;
  }
}

/* Short laptop/mobile screens */
@media (max-height: 700px) {
  .t11 .opening {
    padding-top: 22px;
  }

  .t11 .opening-content {
    padding-bottom: 20px;
  }

  .t11 .opening-logo-wrap {
    width: 100px;
    height: 100px;
    margin: 5px auto 10px;
  }

  .t11 .opening-caption {
    margin-bottom: 12px;
  }

  .t11 .opening-date {
    margin-bottom: 14px;
  }
}
/* Hidden YouTube background music */
.t11 .youtube-background {
  position: absolute;
  width: 1px;
  height: 1px;
  left: -10px;
  bottom: -10px;
  opacity: 0;
  pointer-events: none;
  border: 0;
}

/* Give the monogram its own clear space so it does not visually merge with the photo. */
.t11 .opening-logo-wrap{
  display:grid;place-items:center;margin:10px auto 18px;padding:12px;
  border:1px solid rgba(248,223,154,.82);border-radius:50%;
  background:rgba(31,19,8,.48);box-shadow:0 5px 20px rgba(0,0,0,.32),inset 0 0 14px rgba(248,223,154,.12);
}
.t11 .opening .wedding-logo{
  width:min(145px,38vw);max-height:165px;height:auto;object-fit:contain;
  margin:0;filter:drop-shadow(0 3px 7px rgba(0,0,0,.65));
}
.t11 .opening .name{
  font-size:26px;font-weight:700;color:#fff4d5;margin:2px 0;
  text-shadow:0 2px 4px #211205,0 0 12px rgba(0,0,0,.85);
}
.t11 .opening .amp{
  font-style:italic;margin:2px 0;color:#f8d98d;
  text-shadow:0 2px 5px rgba(0,0,0,.9);font-size:22px;
}
.t11 .opening .en-date{
  margin:14px 0 22px;font-size:18px;font-weight:700;color:#fff0bd;
  text-shadow:0 2px 4px #211205,0 0 12px rgba(0,0,0,.85);
}
.t11 .opening .btn-gold{
  border:1px solid rgba(255,239,190,.8);box-shadow:0 5px 16px rgba(0,0,0,.4);
}
.t11 .fade-leave-active{transition:all .7s}.t11 .fade-leave-to{opacity:0;transform:scale(1.05)}
@media (max-height:700px){
  .t11 .opening{justify-content:flex-start;padding-top:24px;padding-bottom:24px}
  .t11 .opening-logo-wrap{margin:6px auto 10px;padding:8px}
  .t11 .opening .wedding-logo{width:min(110px,30vw);max-height:120px}
  .t11 .opening .en-date{margin:8px 0 14px}
}

/* ---------- countdown + timeline ---------- */
.t11 .countdown{display:grid;grid-template-columns:repeat(4,1fr);margin-top:22px}
.t11 .countdown b{display:block;font-size:40px;font-weight:500;color:#b9893f}.t11 .countdown small{font-size:11px;letter-spacing:.15em}
.t11 .timeline{list-style:none;margin:22px 0 0;padding:0;text-align:left}
.t11 .timeline li{display:flex;gap:16px;padding-bottom:18px;margin-bottom:18px;border-bottom:1px solid #e6d3a8}
.t11 .dot{flex:0 0 48px;height:48px;border-radius:50%;display:grid;place-items:center;background:#b9822a;color:#fff}
.t11 .timeline small{font-weight:700;color:#a06d22;font-size:14px}.t11 .timeline h4{margin:2px 0;font-size:16px;color:#7a4a1e}.t11 .timeline p{margin:0;font-size:12px;color:#8e806b}

/* ---------- map, gallery, gift, rsvp ---------- */
.t11 .clock{display:inline-flex;gap:6px;align-items:center;font-size:13px}
.t11 .map{position:relative;margin-top:18px;border-radius:16px;overflow:hidden;border:1px solid #e6d3a8;box-shadow:0 4px 14px #0002}
.t11 .location-guide{margin:18px auto 22px;max-width:430px;padding:12px;background:#fff;border:1px solid #e6d3a8;border-radius:16px;box-shadow:0 4px 14px #0002}
.t11 .location-guide h3{margin:2px 0 10px;color:#a87932;font-size:16px;text-align:center}
.t11 .location-guide img{display:block;width:100%;height:auto;max-height:680px;object-fit:contain;border-radius:8px}
.t11 .map iframe{width:100%;height:280px;border:0;display:block}
.t11 .map a{position:absolute;left:10px;top:10px;background:#fff;color:#1a6fb5;padding:6px 12px;border-radius:6px;font:600 13px sans-serif;text-decoration:none}
.t11 .gift{background:#fdebc4cc;border-radius:28px;padding:24px;box-shadow:inset 0 2px 8px #0001}
.t11 .qr{display:grid;place-items:center;width:190px;height:190px;margin:18px auto;border-radius:12px;background:#fff;color:#c8963e;overflow:hidden}
.t11 .qr img{width:100%;height:100%;object-fit:contain}
.t11 .qr-fallback{display:flex;flex-direction:column;align-items:center;justify-content:center;gap:10px;color:#c8963e;text-align:center;padding:12px}
.t11 .thanks-section{min-height:auto;padding-bottom:80px}
.t11 .thanks-section .body{margin-bottom:18px}
.t11 .apology-block{margin-top:28px;padding-top:5px}
.t11 .apology-block .rule{width:55%;margin:22px auto}
.t11 .rsvp{display:flex;flex-direction:column;gap:12px;margin-top:20px;text-align:left}
.t11 .field{width:100%;padding:12px 14px;border:1.5px solid #d6b878;border-radius:12px;background:#fffaf0;color:#5a3410;font-size:14px}
.t11 .field:focus{outline:2px solid #c8963e}
.t11 .two{display:grid;grid-template-columns:1fr 1fr;gap:8px}
.t11 .pill{padding:11px;border:1.5px solid #c8963e;border-radius:999px;background:none;color:#8a5a1c;font-weight:700;cursor:pointer}
.t11 .pill.on{background:#b9822a;color:#fff}.t11 .err{color:#a02020;font-size:13px}

/* ---------- Optimized gallery ---------- */

.t11 .gallery-section {
  min-height: 100%;
  content-visibility: visible;
}

.t11 .grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 10px;
  margin-top: 20px;
}

.t11 .grid button {
  display: block;
  width: 100%;
  padding: 0;
  border: none;
  border-radius: 12px;
  overflow: hidden;
  aspect-ratio: 3 / 4;
  background: #ead9b7;
  box-shadow: none;
}

.t11 .grid .wide {
  grid-column: span 2;
  aspect-ratio: 16 / 10;
}

.t11 .grid img {
  display: block;
  width: 100%;
  height: 100%;
  object-fit: cover;
}
/* Gallery performance */
.t11 .gallery-section {
  contain: layout paint style;
}

.t11 .grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 10px;
  margin-top: 20px;
}

.t11 .grid button {
  display: block;
  width: 100%;
  aspect-ratio: 3 / 4;
  padding: 0;
  overflow: hidden;
  border: none;
  border-radius: 12px;
  background: #ead9b7;
  box-shadow: none;
  contain: layout paint;
}

.t11 .grid button.wide {
  grid-column: span 2;
  aspect-ratio: 16 / 10;
}

.t11 .grid img {
  display: block;
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.t11 .image-placeholder {
  display: block;
  width: 100%;
  height: 100%;
  background: linear-gradient(
    110deg,
    #ead9b7 30%,
    #f5e9d2 50%,
    #ead9b7 70%
  );
}
/* ---------- buttons ---------- */
.t11 .btn-gold{display:inline-flex;gap:8px;align-items:center;justify-content:center;border:0;cursor:pointer;padding:12px 24px;border-radius:999px;color:#fff;font:700 15px 'Noto Serif Khmer',serif;background:linear-gradient(180deg,#d9a94b,#9a6420);box-shadow:0 4px 12px #78461459}
.t11 .btn-gold.full{width:100%}.t11 .btn-gold:disabled{opacity:.6}
.t11 .btn-white{display:inline-flex;gap:8px;align-items:center;margin-top:20px;border:0;cursor:pointer;padding:14px 26px;border-radius:999px;background:#fffaf0;color:#a06d22;box-shadow:0 6px 16px #a06e2840}
.t11 .round{position:absolute;right:14px;top:14px;z-index:40;width:44px;height:44px;border:0;border-radius:50%;display:grid;place-items:center;background:#fbf1dae6;color:#a06d22;box-shadow:0 2px 8px #0003;cursor:pointer}

/* ---------- bottom navigation pill ---------- */
.t11 .bnav{position:absolute;left:12px;right:12px;bottom:12px;z-index:40;display:flex;justify-content:space-between;padding:9px 10px;border-radius:999px;background:#fbf1dae6;backdrop-filter:blur(8px);box-shadow:0 6px 20px #0004}
.t11 .bnav button{width:44px;height:44px;border:0;border-radius:50%;background:none;color:#8a5a1c;display:grid;place-items:center;cursor:pointer;transition:all .3s}
.t11 .bnav button.on{transform:scale(1.1);color:#fff;background:linear-gradient(180deg,#b9822a,#6b3f12);box-shadow:0 3px 8px #0004}

/* ---------- lightbox ---------- */
.t11 .lightbox{position:absolute;inset:0;z-index:50;display:grid;place-items:center;padding:16px;background:#000e}
.t11 .lightbox img{max-width:100%;max-height:100%;border-radius:8px}.t11 .lightbox .close{position:absolute;right:14px;top:14px;border:0;background:none;color:#fff;cursor:pointer}

@media (prefers-reduced-motion:reduce){.t11 .scroller{scroll-behavior:auto}.t11 .fade-leave-active{transition:none}}
</style>