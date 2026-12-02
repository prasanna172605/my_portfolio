import { useState, useEffect } from 'react';
import {
  Download, Github, Smartphone, Monitor, Layout, Mic, Shield,
  Sun, Moon, Ban, Radio, DownloadCloud, Users, ArrowLeft, Wifi
} from 'lucide-react';
import { useIsMobile } from '../hooks/useMediaQuery';
import { SEO } from '../components/SEO';
import './SnuggleMusixLanding.css';

const Header = ({ theme, setTheme }: { theme: 'dark' | 'light'; setTheme: (t: 'dark' | 'light') => void }) => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header className={`snuggle-nav ${scrolled ? 'scrolled' : ''}`}>
      <div className="snuggle-nav-inner">
        <div className="snuggle-nav-brand">
          <a href="/" className="snuggle-nav-back" aria-label="Back to Portfolio Homepage">
            <ArrowLeft size={18} />
            <span>Portfolio</span>
          </a>
          <div className="snuggle-nav-logo">
            <img src="/snuggle-logo.png" alt="Snuggle Musix Logo" />
          </div>
          <span className="snuggle-nav-title">Snuggle Musix</span>
        </div>

        <nav className="snuggle-nav-links" aria-label="Snuggle Musix sections">
          <a href="#android" className="snuggle-nav-link">Android</a>
          <a href="#desktop" className="snuggle-nav-link">Desktop</a>
          <a href="#download" className="snuggle-nav-link snuggle-nav-link-cta">Download</a>
        </nav>

        <div className="snuggle-nav-actions">
          <button
            onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
            className="snuggle-icon-btn"
            aria-label="Toggle theme"
          >
            {theme === 'dark' ? <Sun size={17} /> : <Moon size={17} />}
          </button>
          <a
            href="https://github.com/prasanna172605/Snugle-Musix"
            target="_blank"
            rel="noreferrer"
            className="snuggle-icon-btn"
            aria-label="GitHub Repository"
          >
            <Github size={17} />
          </a>
        </div>
      </div>

      <nav className="snuggle-mobile-subnav" aria-label="Mobile navigation">
        <a href="#android" className="snuggle-nav-link">Android</a>
        <a href="#desktop" className="snuggle-nav-link">Desktop</a>
        <a href="#download" className="snuggle-nav-link snuggle-nav-link-cta">Download</a>
      </nav>
    </header>
  );
};

const Hero = () => (
  <section className="snuggle-hero snuggle-container">
    <div className="snuggle-hero-logo">
      <img src="/snuggle-logo.png" alt="Snuggle Musix Logo" />
    </div>
    <span className="snuggle-eyebrow">Snuggle Musix 1.0</span>
    <h1 className="snuggle-display-xl">
      Music that moves you.
      <br />
      <span className="snuggle-gradient-text">Everywhere.</span>
    </h1>
    <p className="snuggle-hero-sub">
      A free, open-source music streaming experience for Android and Windows Desktop—with ad-free playback,
      real-time synced lyrics, 10-band EQ, and seamless Wi-Fi handoff via Snuggle Connect.
    </p>
    <div className="snuggle-hero-ctas">
      <a href="#download" className="snuggle-btn snuggle-btn-primary">
        <Download size={18} /> Download Now
      </a>
      <a href="#desktop" className="snuggle-btn snuggle-btn-secondary">
        <Monitor size={18} /> Explore Desktop
      </a>
    </div>
  </section>
);

const AndroidSection = () => {
  const screenshots = [
    { file: 'Homepage.jpeg', label: 'Home' },
    { file: 'Search and Explore.jpeg', label: 'Search' },
    { file: 'Music Player.jpeg', label: 'Now Playing' },
    { file: 'Synchronized lyrics.jpeg', label: 'Lyrics' },
    { file: 'Song recognition.jpeg', label: 'Recognition' },
    { file: 'Playlist & library.jpeg', label: 'Library' },
  ];

  return (
    <section id="android" className="snuggle-section">
      <div className="snuggle-container snuggle-section-header">
        <span className="snuggle-eyebrow">Snuggle Musix for Android</span>
        <h2 className="snuggle-display-md">Built for the way you listen.</h2>
        <p className="snuggle-body-md">
          Material You dynamic theming, word-synced lyrics, song recognition, offline downloads, and zero ads.
        </p>
      </div>
      <div className="snuggle-scroll-strip-wrapper">
        <div className="snuggle-marquee-group">
          {screenshots.map((s, i) => (
            <div key={`m1-${i}`} className="snuggle-phone-mockup-wrapper">
              <img src={`/screenshots/${s.file}`} alt={`Snuggle Musix Android ${s.label}`} className="snuggle-phone-mockup" loading="lazy" />
              <p className="snuggle-body-sm">{s.label}</p>
            </div>
          ))}
        </div>
        <div className="snuggle-marquee-group" aria-hidden="true">
          {screenshots.map((s, i) => (
            <div key={`m2-${i}`} className="snuggle-phone-mockup-wrapper">
              <img src={`/screenshots/${s.file}`} alt={`Snuggle Musix Android ${s.label}`} className="snuggle-phone-mockup" loading="lazy" />
              <p className="snuggle-body-sm">{s.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const DesktopSection = () => {
  const views = [
    { id: 'now-playing', label: 'Now Playing & Queue', img: '/snuggle-desktop-now-playing.jpg' },
    { id: 'art', label: 'Full-Screen Album Art', img: '/snuggle-desktop-art.jpg' },
    { id: 'lyrics', label: 'Synced Lyrics', img: '/snuggle-desktop-lyrics.jpg' },
  ];
  const [active, setActive] = useState(views[0]);

  return (
    <section id="desktop" className="snuggle-section snuggle-container">
      <div className="snuggle-section-header">
        <span className="snuggle-eyebrow">Snuggle Musix Desktop</span>
        <h2 className="snuggle-display-md">Native speed. Zero Electron.</h2>
        <p className="snuggle-body-md">
          Compiled in Go with hardware-accelerated rendering, 10-band equalizer, local MCP AI control, and instant
          playback handoff with your phone over Wi-Fi.
        </p>
      </div>

      <div className="snuggle-desktop-tabs" role="tablist" aria-label="Desktop app views">
        {views.map((v) => (
          <button
            key={v.id}
            role="tab"
            aria-selected={active.id === v.id}
            className={`snuggle-tab-btn ${active.id === v.id ? 'active' : ''}`}
            onClick={() => setActive(v)}
          >
            {v.label}
          </button>
        ))}
      </div>

      <div className="snuggle-desktop-frame">
        <div className="snuggle-desktop-frame-bar">
          <span className="snuggle-dot" style={{ background: '#ff5f56' }} />
          <span className="snuggle-dot" style={{ background: '#ffbd2e' }} />
          <span className="snuggle-dot" style={{ background: '#27c93f' }} />
        </div>
        <img src={active.img} alt={`Snuggle Musix Desktop — ${active.label}`} />
      </div>
    </section>
  );
};

const Features = () => (
  <section className="snuggle-section snuggle-container">
    <div className="snuggle-section-header">
      <span className="snuggle-eyebrow">Features</span>
      <h2 className="snuggle-display-md">Next-gen audio experience.</h2>
      <p className="snuggle-body-md">Everything you expect from a flagship music app, completely open source.</p>
    </div>

    <div className="snuggle-features-grid">
      <div className="snuggle-feature-card">
        <div className="snuggle-feature-icon"><Wifi size={22} /></div>
        <div>
          <h3 className="snuggle-title-md">Snuggle Connect</h3>
          <p className="snuggle-body-sm">Pair Android and Desktop over Wi-Fi with a 6-digit code for instant playback handoff and playlist sync.</p>
        </div>
      </div>
      <div className="snuggle-feature-card">
        <div className="snuggle-feature-icon"><Mic size={22} /></div>
        <div>
          <h3 className="snuggle-title-md">Synchronized Lyrics</h3>
          <p className="snuggle-body-sm">Real-time word-by-word lyrics with translation, romanization, and click-to-seek on Desktop.</p>
        </div>
      </div>
      <div className="snuggle-feature-card">
        <div className="snuggle-feature-icon"><Layout size={22} /></div>
        <div>
          <h3 className="snuggle-title-md">Material You & Dynamic Themes</h3>
          <p className="snuggle-body-sm">Adapts dynamically to your album artwork across both mobile and desktop.</p>
        </div>
      </div>
      <div className="snuggle-feature-card">
        <div className="snuggle-feature-icon"><Ban size={22} /></div>
        <div>
          <h3 className="snuggle-title-md">Ad-Free Forever</h3>
          <p className="snuggle-body-sm">Uninterrupted listening with zero ads, zero paywalls, and zero tracking.</p>
        </div>
      </div>
      <div className="snuggle-feature-card">
        <div className="snuggle-feature-icon"><Radio size={22} /></div>
        <div>
          <h3 className="snuggle-title-md">High-Fidelity & 10-Band EQ</h3>
          <p className="snuggle-body-sm">Stream in crisp audio quality with loudness normalization and custom EQ presets.</p>
        </div>
      </div>
      <div className="snuggle-feature-card">
        <div className="snuggle-feature-icon"><DownloadCloud size={22} /></div>
        <div>
          <h3 className="snuggle-title-md">Offline Playback</h3>
          <p className="snuggle-body-sm">Download tracks and playlists to listen anywhere without an internet connection.</p>
        </div>
      </div>
      <div className="snuggle-feature-card">
        <div className="snuggle-feature-icon"><Shield size={22} /></div>
        <div>
          <h3 className="snuggle-title-md">Privacy First</h3>
          <p className="snuggle-body-sm">Your listening history, cookies, and downloads stay strictly on your own devices.</p>
        </div>
      </div>
      <div className="snuggle-feature-card">
        <div className="snuggle-feature-icon"><Users size={22} /></div>
        <div>
          <h3 className="snuggle-title-md">Listen Together</h3>
          <p className="snuggle-body-sm">Sync playback with friends in real time wherever they are.</p>
        </div>
      </div>
      <div className="snuggle-feature-card">
        <div className="snuggle-feature-icon"><Monitor size={22} /></div>
        <div>
          <h3 className="snuggle-title-md">Native Desktop Controls</h3>
          <p className="snuggle-body-sm">System tray mini-player, media keys, global shortcuts, and local MCP AI control.</p>
        </div>
      </div>
    </div>
  </section>
);

const DownloadSection = ({
  androidUrl,
  androidVersion,
  desktopUrl,
  desktopVersion,
}: {
  androidUrl: string;
  androidVersion: string;
  desktopUrl: string;
  desktopVersion: string;
}) => (
  <section id="download" className="snuggle-section snuggle-container">
    <div className="snuggle-section-header">
      <span className="snuggle-eyebrow">Download</span>
      <h2 className="snuggle-display-md">Get Snuggle Musix.</h2>
      <p className="snuggle-body-md">Choose your platform and start listening in seconds.</p>
    </div>

    <div className="snuggle-download-grid">
      <div className="snuggle-download-card">
        <div>
          <span className="snuggle-download-badge">
            <Smartphone size={14} /> Android · {androidVersion}
          </span>
          <h3 className="snuggle-title-md" style={{ fontSize: '1.5rem', marginTop: '1rem' }}>
            Snuggle Musix for Android
          </h3>
          <p className="snuggle-body-sm">
            Material 3 music player with song recognition, synced lyrics, offline cache, and Snuggle Connect.
          </p>
        </div>
        <div className="snuggle-download-actions">
          <a href={androidUrl} download target="_top" className="snuggle-btn snuggle-btn-primary">
            <Download size={17} /> Download APK
          </a>
          <a
            href="https://github.com/prasanna172605/Snugle-Musix"
            target="_blank"
            rel="noreferrer"
            className="snuggle-btn snuggle-btn-secondary"
          >
            <Github size={17} /> Source
          </a>
        </div>
      </div>

      <div className="snuggle-download-card">
        <div>
          <span className="snuggle-download-badge">
            <Monitor size={14} /> Windows · {desktopVersion}
          </span>
          <h3 className="snuggle-title-md" style={{ fontSize: '1.5rem', marginTop: '1rem' }}>
            Snuggle Musix for Desktop
          </h3>
          <p className="snuggle-body-sm">
            Native Go desktop client with 10-band EQ, tray mini-player, full-screen 3D art &amp; lyrics, and Snuggle Connect.
          </p>
        </div>
        <div className="snuggle-download-actions">
          <a href={desktopUrl} download target="_top" className="snuggle-btn snuggle-btn-primary">
            <Download size={17} /> Download Windows (.exe)
          </a>
          <a
            href="https://github.com/prasanna172605/Snuggle-musix-desktop"
            target="_blank"
            rel="noreferrer"
            className="snuggle-btn snuggle-btn-secondary"
          >
            <Github size={17} /> Source
          </a>
        </div>
      </div>
    </div>
  </section>
);

const CustomFooter = () => {
  const isMobile = useIsMobile();
  return (
    <footer className="snuggle-footer">
      <div className="snuggle-container snuggle-footer-inner" style={{ flexDirection: isMobile ? 'column' : 'row' }}>
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem', marginBottom: '0.75rem' }}>
            <div className="snuggle-nav-logo">
              <img src="/snuggle-logo.png" alt="Snuggle Musix" />
            </div>
            <span style={{ fontWeight: 700, fontSize: '1.1rem' }}>Snuggle Musix</span>
          </div>
          <p className="snuggle-body-sm" style={{ maxWidth: '300px' }}>
            Developed by Abberant (Prasanna). Free &amp; open-source music streaming for Android and Desktop.
          </p>
        </div>

        <div className="snuggle-footer-cols">
          <div className="snuggle-footer-col">
            <span style={{ fontWeight: 600, fontSize: '0.9rem' }}>Android</span>
            <a href="https://github.com/prasanna172605/Snugle-Musix" target="_blank" rel="noreferrer">GitHub</a>
            <a href="https://github.com/prasanna172605/Snugle-Musix/releases" target="_blank" rel="noreferrer">Releases</a>
          </div>
          <div className="snuggle-footer-col">
            <span style={{ fontWeight: 600, fontSize: '0.9rem' }}>Desktop</span>
            <a href="https://github.com/prasanna172605/Snuggle-musix-desktop" target="_blank" rel="noreferrer">GitHub</a>
            <a href="https://github.com/prasanna172605/Snuggle-musix-desktop/releases" target="_blank" rel="noreferrer">Releases</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export function SnuggleMusixLanding() {
  const [theme, setTheme] = useState<'dark' | 'light'>('dark');
  const [androidVersion, setAndroidVersion] = useState<string>('Latest');
  const [androidUrl, setAndroidUrl] = useState<string>('https://github.com/prasanna172605/Snugle-Musix/releases/latest');
  const [desktopVersion, setDesktopVersion] = useState<string>('v1.0.0');
  const [desktopUrl, setDesktopUrl] = useState<string>('https://github.com/prasanna172605/Snuggle-musix-desktop/releases/latest');

  useEffect(() => {
    fetch('https://api.github.com/repos/prasanna172605/Snugle-Musix/releases/latest')
      .then((res) => res.json())
      .then((data) => {
        if (data?.tag_name) {
          setAndroidVersion(data.tag_name);
          const apk = data.assets?.find((a: any) => a.name?.endsWith('.apk'));
          if (apk?.browser_download_url) setAndroidUrl(apk.browser_download_url);
          else if (data.html_url) setAndroidUrl(data.html_url);
        }
      })
      .catch(() => {});

    fetch('https://api.github.com/repos/prasanna172605/Snuggle-musix-desktop/releases/latest')
      .then((res) => res.json())
      .then((data) => {
        if (data?.tag_name) {
          setDesktopVersion(data.tag_name);
          const exe = data.assets?.find((a: any) => a.name?.endsWith('-setup.exe') || a.name?.endsWith('.exe'));
          if (exe?.browser_download_url) setDesktopUrl(exe.browser_download_url);
          else if (data.html_url) setDesktopUrl(data.html_url);
        }
      })
      .catch(() => {});
  }, []);

  const structuredData = {
    '@context': 'https://schema.org',
    '@type': ['SoftwareApplication', 'MobileApplication'],
    name: 'Snuggle Musix',
    description: 'Free, open-source music player for Android and Windows Desktop with Material You design, synced lyrics, and Snuggle Connect.',
    operatingSystem: 'Android, Windows',
    applicationCategory: 'MultimediaApplication',
    downloadUrl: androidUrl,
    softwareVersion: androidVersion,
    image: 'https://prasanna0705.netlify.app/snuggle-logo.png',
    url: 'https://prasanna0705.netlify.app/Snuggle-Musix',
    author: { '@type': 'Person', name: 'Prasanna Iyappan' },
    offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
  };

  return (
    <div className={`snuggle-root ${theme === 'light' ? 'light-mode' : ''}`}>
      <SEO
        title="Snuggle Musix – Free Open-Source Music Player for Android & Desktop"
        description="Snuggle Musix is a free, open-source music player for Android and Windows Desktop with Material You design, synchronized lyrics, 10-band EQ, and Snuggle Connect."
        canonicalUrl="https://prasanna0705.netlify.app/Snuggle-Musix"
        structuredData={structuredData}
      />
      <Header theme={theme} setTheme={setTheme} />
      <Hero />
      <AndroidSection />
      <DesktopSection />
      <Features />
      <DownloadSection
        androidUrl={androidUrl}
        androidVersion={androidVersion}
        desktopUrl={desktopUrl}
        desktopVersion={desktopVersion}
      />
      <CustomFooter />
    </div>
  );
}

export default SnuggleMusixLanding;
