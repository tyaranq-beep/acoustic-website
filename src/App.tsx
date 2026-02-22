/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useRef } from 'react';
import { motion, useScroll, useTransform, useSpring, AnimatePresence } from 'motion/react';
import { 
  Phone, 
  MessageCircle, 
  Mail, 
  Music, 
  Mic2, 
  Volume2, 
  Star, 
  Check, 
  ChevronRight,
  Users,
  Calendar,
  Award
} from 'lucide-react';

// --- Components ---

const ParticleBackground = () => {
  const [particles, setParticles] = useState<{ id: number; x: number; y: number; size: number; duration: number }[]>([]);

  useEffect(() => {
    const newParticles = Array.from({ length: 40 }).map((_, i) => ({
      id: i,
      x: Math.random() * 100,
      y: Math.random() * 100,
      size: Math.random() * 3 + 1,
      duration: Math.random() * 10 + 10,
    }));
    setParticles(newParticles);
  }, []);

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {particles.map((p) => (
        <motion.div
          key={p.id}
          className="absolute rounded-full bg-gold/30 blur-[1px]"
          style={{
            left: `${p.x}%`,
            top: `${p.y}%`,
            width: p.size,
            height: p.size,
          }}
          animate={{
            y: [0, -100, 0],
            opacity: [0, 0.8, 0],
            scale: [1, 1.5, 1],
          }}
          transition={{
            duration: p.duration,
            repeat: Infinity,
            ease: "linear",
          }}
        />
      ))}
    </div>
  );
};

const PricingCard = ({ plan, price, features, delay, recommended = false }: { plan: string, price: string, features: string[], delay: number, recommended?: boolean }) => (
  <motion.div
    initial={{ opacity: 0, y: 30 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ delay, duration: 0.8 }}
    whileHover={{ y: -10 }}
    className={`glass p-8 rounded-2xl flex flex-col h-full relative overflow-hidden ${recommended ? 'border-gold/50 shadow-[0_0_30px_rgba(212,175,55,0.1)]' : ''}`}
  >
    {recommended && (
      <div className="absolute top-0 right-0 bg-gold text-black text-[10px] font-bold px-3 py-1 rounded-bl-lg uppercase tracking-widest">
        Recommended
      </div>
    )}
    <h3 className="text-2xl font-serif mb-2">{plan}</h3>
    <div className="flex items-baseline gap-1 mb-6">
      <span className="text-3xl font-bold text-gold">{price}</span>
      <span className="text-white/50 text-sm">/ event</span>
    </div>
    <ul className="space-y-4 mb-8 flex-grow">
      {features.map((f, i) => (
        <li key={i} className="flex items-start gap-3 text-sm text-white/80">
          <Check className="size-4 text-gold shrink-0 mt-0.5" />
          <span>{f}</span>
        </li>
      ))}
    </ul>
    <button className={`w-full py-3 rounded-full font-semibold transition-all ${recommended ? 'bg-gold text-black hover:bg-white' : 'border border-white/20 hover:bg-white/10'}`}>
      Select Plan
    </button>
  </motion.div>
);

const StatCounter = ({ value, label, icon: Icon }: { value: string, label: string, icon: any }) => (
  <div className="text-center group">
    <div className="inline-flex items-center justify-center size-16 rounded-full bg-white/5 mb-4 group-hover:bg-gold/20 transition-colors">
      <Icon className="size-8 text-gold" />
    </div>
    <div className="text-4xl font-bold mb-1 tracking-tighter">{value}</div>
    <div className="text-white/50 text-sm uppercase tracking-widest">{label}</div>
  </div>
);

const Testimonial = ({ text, author, role }: { text: string, author: string, role: string }) => (
  <div className="glass p-8 rounded-2xl max-w-lg">
    <div className="flex gap-1 mb-4">
      {[...Array(5)].map((_, i) => <Star key={i} className="size-4 fill-gold text-gold" />)}
    </div>
    <p className="text-lg italic font-serif mb-6 text-white/90">"{text}"</p>
    <div>
      <div className="font-bold">{author}</div>
      <div className="text-sm text-white/50">{role}</div>
    </div>
  </div>
);

export default function App() {
  const { scrollYProgress } = useScroll();
  const scale = useTransform(scrollYProgress, [0, 0.2], [1, 1.1]);
  const opacity = useTransform(scrollYProgress, [0, 0.1], [1, 0]);

  return (
    <div className="relative min-h-screen selection:bg-gold selection:text-black">
      {/* --- Hero Section --- */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        {/* Background Gradient & Image */}
        <motion.div 
          style={{ scale }}
          className="absolute inset-0 z-0"
        >
          <div className="absolute inset-0 bg-gradient-to-b from-navy-dark via-black to-black z-10 opacity-80" />
          <img 
            src="https://images.unsplash.com/photo-1470225620780-dba8ba36b745?auto=format&fit=crop&q=80&w=2000" 
            alt="Concert Stage" 
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
          {/* Spotlight Effect */}
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[150%] h-full bg-[radial-gradient(circle_at_50%_0%,rgba(212,175,55,0.15)_0%,transparent_70%)] z-20" />
        </motion.div>

        <ParticleBackground />

        <div className="container mx-auto px-6 relative z-30 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: "easeOut" }}
          >
            <span className="inline-block text-gold font-mono text-sm tracking-[0.3em] uppercase mb-4">
              Premium Audio Engineering
            </span>
            <h1 className="text-6xl md:text-8xl font-serif font-bold mb-6 tracking-tight leading-none">
              Your Sound, <br />
              <span className="text-gold italic">Our Passion.</span>
            </h1>
            <p className="max-w-2xl mx-auto text-lg text-white/60 mb-12 font-light">
              最先端の機材と熟練のエンジニアが、あなたのイベントを最高の音響空間へと変貌させます。
            </p>
          </motion.div>

          {/* Floating Pricing Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
            <PricingCard 
              plan="Basic Set A" 
              price="¥50,000" 
              features={["小規模会議・セミナー向き", "スピーカー2基", "ワイヤレスマイク2本", "設営・撤去費込"]}
              delay={0.5}
            />
            <PricingCard 
              plan="Standard Set B" 
              price="¥120,000" 
              features={["中規模ライブ・パーティー向き", "スピーカー4基 + サブウーファー", "ミキサー・オペレーター1名", "照明基本セット付"]}
              delay={0.7}
              recommended={true}
            />
            <PricingCard 
              plan="Professional Set C" 
              price="¥250,000〜" 
              features={["大規模コンサート・フェス向き", "ラインアレイシステム", "フルバンド対応機材", "エンジニアチーム派遣"]}
              delay={0.9}
            />
          </div>
        </div>

        {/* Scroll Indicator */}
        <motion.div 
          style={{ opacity }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
        >
          <span className="text-[10px] uppercase tracking-[0.4em] text-white/30">Scroll</span>
          <div className="w-px h-12 bg-gradient-to-b from-gold to-transparent" />
        </motion.div>
      </section>

      {/* --- Story Section --- */}
      <section className="py-24 bg-black relative overflow-hidden">
        <div className="container mx-auto px-6">
          <div className="flex flex-col md:flex-row items-center gap-16">
            <motion.div 
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="w-full md:w-1/2 relative"
            >
              <div className="aspect-[4/5] rounded-2xl overflow-hidden border border-white/10">
                <img 
                  src="https://images.unsplash.com/photo-1598488035139-bdbb2231ce04?auto=format&fit=crop&q=80&w=1000" 
                  alt="Representative" 
                  className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-700"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="absolute -bottom-6 -right-6 glass p-6 rounded-xl">
                <div className="text-gold font-serif text-xl italic">"音が変われば、世界が変わる"</div>
                <div className="text-sm mt-2 text-white/50">代表取締役 / チーフエンジニア</div>
                <div className="font-bold">佐藤 健一</div>
              </div>
            </motion.div>
            
            <motion.div 
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="w-full md:w-1/2"
            >
              <h2 className="text-4xl font-serif mb-8">音に命を吹き込む、<br />私たちのストーリー。</h2>
              <div className="space-y-6 text-white/70 leading-relaxed">
                <p>
                  20年前、小さなライブハウスの片隅から私たちの挑戦は始まりました。
                  「アーティストの想いを、一粒の音も逃さず届けたい」という純粋な情熱が、
                  現在のSonicArtの礎となっています。
                </p>
                <p>
                  機材は進化し続けますが、最後に音を決めるのは「耳」と「心」です。
                  私たちは、単なる音響会社ではなく、あなたのビジョンを音で具現化する
                  クリエイティブパートナーでありたいと考えています。
                </p>
              </div>
              
              <div className="grid grid-cols-3 gap-8 mt-16">
                <StatCounter value="10,000+" label="Events" icon={Calendar} />
                <StatCounter value="500+" label="Partners" icon={Users} />
                <StatCounter value="15" label="Awards" icon={Award} />
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* --- Parallax Testimonials --- */}
      <section className="py-24 bg-zinc-950 relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-full opacity-5 pointer-events-none">
          <div className="absolute top-1/4 left-10 text-[20vw] font-serif font-bold text-white select-none">VOICE</div>
          <div className="absolute bottom-1/4 right-10 text-[20vw] font-serif font-bold text-white select-none">SOUND</div>
        </div>

        <div className="container mx-auto px-6 relative z-10">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-serif mb-4">お客様の声</h2>
            <p className="text-white/50">信頼と実績が物語る、SonicArtのクオリティ</p>
          </div>

          <div className="flex flex-wrap justify-center gap-8">
            <motion.div
              initial={{ y: 50, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.8 }}
            >
              <Testimonial 
                text="野外フェスでの音響をお願いしましたが、風の影響を全く感じさせないクリアなサウンドに驚きました。来年も必ずお願いします。"
                author="イベントプロデューサー A様"
                role="音楽フェスティバル運営"
              />
            </motion.div>
            <motion.div
              initial={{ y: 100, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              <Testimonial 
                text="企業の周年記念パーティーで利用。マイクのハウリングが一切なく、BGMの音量バランスも完璧で、役員からも高評価でした。"
                author="総務部 マネージャー B様"
                role="大手製造メーカー"
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* --- Footer CTA --- */}
      <footer className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 w-[90%] max-w-2xl">
        <div className="glass p-2 rounded-full flex gap-2 shadow-2xl border-white/20">
          <a href="https://line.me" className="flex-1 flex items-center justify-center gap-2 py-3 rounded-full bg-[#06C755] text-white font-bold hover:brightness-110 transition-all">
            <MessageCircle className="size-5" />
            <span className="hidden sm:inline">LINEで相談</span>
            <span className="sm:hidden">LINE</span>
          </a>
          <a href="tel:000-0000-0000" className="flex-1 flex items-center justify-center gap-2 py-3 rounded-full bg-gold text-black font-bold hover:brightness-110 transition-all">
            <Phone className="size-5" />
            <span className="hidden sm:inline">電話でお問い合わせ</span>
            <span className="sm:hidden">電話</span>
          </a>
          <a href="#form" className="flex-1 flex items-center justify-center gap-2 py-3 rounded-full bg-white text-black font-bold hover:bg-white/90 transition-all">
            <Mail className="size-5" />
            <span className="hidden sm:inline">フォームから予約</span>
            <span className="sm:hidden">予約</span>
          </a>
        </div>
      </footer>

      {/* --- Bottom Spacing for Fixed Footer --- */}
      <div className="h-32 bg-zinc-950" />
    </div>
  );
}
