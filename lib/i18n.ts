export type Language = "id" | "en";

export function pickLocalized(
  idText: string | null | undefined,
  enText: string | null | undefined,
  lang: Language
): string {
  if (lang === "en" && enText && enText.trim().length > 0) {
    return enText;
  }
  return idText ?? "";
}

export function formatLocalizedDate(
  dateStr: string,
  lang: Language,
  monthStyle: "short" | "long" = "long"
): string {
  const date = new Date(dateStr);
  if (Number.isNaN(date.getTime())) return dateStr;
  return date.toLocaleDateString(lang === "en" ? "en-US" : "id-ID", {
    year: "numeric",
    month: monthStyle,
  });
}

export const DICTIONARY = {
  id: {
    nav: {
      home: "Home",
      projects: "Projects",
      about: "About",
      contact: "Contact",
      available: "Available",
      hireMe: "Hire Me",
      menu: "Menu",
      openMenu: "Buka menu utama",
      toggleToLight: "Ubah ke mode terang",
      toggleToDark: "Ubah ke mode gelap",
      switchLanguage: "Ganti bahasa",
    },
    footer: {
      rightsReserved: "Hak cipta dilindungi.",
    },
    home: {
      greeting: "Halo, saya",
      viewProjects: "Lihat Proyek",
      downloadCv: "Unduh CV",
      profileSummaryTag: "Profil & Ringkasan",
      profileSummaryTitle: "Jejaring, Spesialisasi & Statistik",
      statsProjects: "Proyek",
      statsSkills: "Keahlian",
      statsExperiences: "Pengalaman",
      statsCertifications: "Sertifikasi",
      techStackTag: "Tech Stack & Keahlian",
      techStackTitle: "Perangkat & Teknologi",
      skillsCountSuffix: "Skills",
      noSkills: "Belum ada data keahlian yang ditambahkan.",
      techStackFooter:
        "Kombinasi keahlian pengembangan web, keamanan, dan perangkat modern.",
      featuredTag: "Karya Pilihan",
      featuredTitle: "Proyek Unggulan",
      viewAllProjects: "Lihat Semua Proyek",
      noProjects: "Belum ada proyek yang dipublikasikan.",
      noPreview: "No Preview",
      detailLink: "Detail",
      trackRecordTag: "Rekam Jejak",
      expAndCertTitle: "Pengalaman & Sertifikasi",
      moreLink: "Selengkapnya",
      recentExperiences: "Pengalaman Terbaru",
      noExperiences: "Belum ada riwayat pengalaman.",
      present: "Sekarang",
      certAndAwards: "Sertifikasi & Penghargaan",
      noAchievements: "Belum ada sertifikasi yang ditambahkan.",
      credentialLink: "Kredensial",
      defaultRole: "Senior Fullstack Developer",
      defaultHeadline: "Merancang Produk Digital Cepat, Aman & Modern",
      defaultDescription:
        "Membangun aplikasi web performa tinggi yang skalabel, aman, dan indah secara visual dengan arsitektur modern Headless CMS, API yang terstruktur, serta pengalaman antarmuka yang responsif.",
      defaultOpenToWork: "Open to Work",
    },
    quickContact: {
      badge: "Quick Contact",
      title: "Kirim Pesan Cepat",
      contactLink: "Kontak",
      nameLabel: "Nama Lengkap",
      namePlaceholder: "Nama lengkap",
      emailLabel: "Alamat Email",
      emailPlaceholder: "nama@email.com",
      messageLabel: "Pesan",
      messagePlaceholder: "Tulis pesan, ide proyek, atau tawaran kolaborasi...",
      submitting: "Mengirim...",
      submit: "Kirim Pesan",
      errNameMin: "Nama lengkap minimal 2 karakter.",
      errEmailInvalid: "Format alamat email tidak valid.",
      errMessageMin: "Pesan minimal 5 karakter.",
      errFailed: "Gagal mengirim pesan. Silakan coba lagi.",
      errGeneric: "Terjadi kesalahan saat mengirim pesan.",
      successDefault:
        "Pesan terkirim! Terima kasih telah menghubungi saya.",
    },
    projectsPage: {
      title: "Katalog Karya & Proyek",
      subtitle:
        "Koleksi aplikasi, desain, dan dokumentasi teknis yang telah saya kerjakan.",
      allCategory: "Semua",
      empty: "Tidak ada proyek ditemukan dalam kategori ini.",
      detailLink: "Detail Proyek",
    },
    projectDetail: {
      backToProjects: "Kembali ke Proyek",
      featured: "Featured",
      githubRepo: "GitHub Repository",
      liveDemo: "Demo Langsung",
    },
    aboutPage: {
      title: "Tentang Saya",
      subtitle:
        "Sebagai Fullstack Developer, saya menyukai tantangan teknis dalam mengintegrasikan berbagai macam arsitektur modern untuk menghadirkan user experience yang efisien, handal, dan cepat.",
      experiencesTitle: "Riwayat & Pengalaman",
      noExperiences: "Belum ada riwayat pengalaman.",
      present: "Sekarang",
      skillsTitle: "Keahlian & Tools",
      achievementsTitle: "Penghargaan & Sertifikasi",
      noAchievements:
        "Belum ada penghargaan atau sertifikasi yang ditambahkan.",
      viewCertificatePdf: "Lihat Sertifikat (PDF)",
      viewCertificate: "Lihat Sertifikat",
      viewCredential: "Lihat Kredensial",
      certificateAltPrefix: "Sertifikat",
    },
    contactPage: {
      title: "Hubungi Saya",
      subtitle:
        "Punya pertanyaan, tawaran kolaborasi, atau proyek menarik? Kirimkan pesan melalui formulir di bawah ini atau terhubung melalui tautan sosial media.",
      nameLabel: "Nama Lengkap",
      namePlaceholder: "Masukkan nama Anda",
      emailLabel: "Alamat Email",
      emailPlaceholder: "nama@email.com",
      messageLabel: "Pesan",
      messagePlaceholder:
        "Ceritakan tentang proyek atau hal yang ingin didiskusikan...",
      submitting: "Mengirim...",
      submit: "Kirim Pesan",
      otherLinksTitle: "Tautan Lainnya",
      otherLinksDesc:
        "Anda juga dapat terhubung langsung melalui profil profesional saya:",
      errFailed: "Gagal mengirim pesan. Silakan coba lagi.",
      errGeneric: "Terjadi kesalahan saat mengirim pesan.",
      successDefault:
        "Pesan berhasil dikirim! Terima kasih telah menghubungi saya.",
    },
  },
  en: {
    nav: {
      home: "Home",
      projects: "Projects",
      about: "About",
      contact: "Contact",
      available: "Available",
      hireMe: "Hire Me",
      menu: "Menu",
      openMenu: "Open main menu",
      toggleToLight: "Switch to light mode",
      toggleToDark: "Switch to dark mode",
      switchLanguage: "Switch language",
    },
    footer: {
      rightsReserved: "All rights reserved.",
    },
    home: {
      greeting: "Hi, I'm",
      viewProjects: "View Projects",
      downloadCv: "Download CV",
      profileSummaryTag: "Profile & Summary",
      profileSummaryTitle: "Network, Specializations & Stats",
      statsProjects: "Projects",
      statsSkills: "Skills",
      statsExperiences: "Experiences",
      statsCertifications: "Certifications",
      techStackTag: "Tech Stack & Skills",
      techStackTitle: "Tools & Technologies",
      skillsCountSuffix: "Skills",
      noSkills: "No skills have been added yet.",
      techStackFooter:
        "A combination of web development, security, and modern tooling skills.",
      featuredTag: "Selected Works",
      featuredTitle: "Featured Projects",
      viewAllProjects: "View All Projects",
      noProjects: "No projects published yet.",
      noPreview: "No Preview",
      detailLink: "Details",
      trackRecordTag: "Track Record",
      expAndCertTitle: "Experience & Certifications",
      moreLink: "View All",
      recentExperiences: "Recent Experiences",
      noExperiences: "No experience history yet.",
      present: "Present",
      certAndAwards: "Certifications & Awards",
      noAchievements: "No certifications added yet.",
      credentialLink: "Credential",
      defaultRole: "Senior Fullstack Developer",
      defaultHeadline: "Designing Fast, Secure & Modern Digital Products",
      defaultDescription:
        "Building scalable, secure, and visually refined high-performance web applications with modern Headless CMS architecture, structured APIs, and responsive user interfaces.",
      defaultOpenToWork: "Open to Work",
    },
    quickContact: {
      badge: "Quick Contact",
      title: "Send a Quick Message",
      contactLink: "Contact",
      nameLabel: "Full Name",
      namePlaceholder: "Full name",
      emailLabel: "Email Address",
      emailPlaceholder: "name@email.com",
      messageLabel: "Message",
      messagePlaceholder:
        "Write a message, project idea, or collaboration offer...",
      submitting: "Sending...",
      submit: "Send Message",
      errNameMin: "Full name must be at least 2 characters.",
      errEmailInvalid: "Invalid email address format.",
      errMessageMin: "Message must be at least 5 characters.",
      errFailed: "Failed to send message. Please try again.",
      errGeneric: "An error occurred while sending the message.",
      successDefault: "Message sent! Thank you for reaching out.",
    },
    projectsPage: {
      title: "Works & Projects Catalog",
      subtitle:
        "A collection of applications, designs, and technical documentation I have built.",
      allCategory: "All",
      empty: "No projects found in this category.",
      detailLink: "Project Details",
    },
    projectDetail: {
      backToProjects: "Back to Projects",
      featured: "Featured",
      githubRepo: "GitHub Repository",
      liveDemo: "Live Demo",
    },
    aboutPage: {
      title: "About Me",
      subtitle:
        "As a Fullstack Developer, I enjoy technical challenges in integrating modern architectures to deliver efficient, reliable, and fast user experiences.",
      experiencesTitle: "History & Experience",
      noExperiences: "No experience history yet.",
      present: "Present",
      skillsTitle: "Skills & Tools",
      achievementsTitle: "Awards & Certifications",
      noAchievements: "No awards or certifications added yet.",
      viewCertificatePdf: "View Certificate (PDF)",
      viewCertificate: "View Certificate",
      viewCredential: "View Credential",
      certificateAltPrefix: "Certificate",
    },
    contactPage: {
      title: "Contact Me",
      subtitle:
        "Have a question, collaboration offer, or exciting project? Send a message using the form below or connect via social media.",
      nameLabel: "Full Name",
      namePlaceholder: "Enter your name",
      emailLabel: "Email Address",
      emailPlaceholder: "name@email.com",
      messageLabel: "Message",
      messagePlaceholder:
        "Tell me about your project or what you'd like to discuss...",
      submitting: "Sending...",
      submit: "Send Message",
      otherLinksTitle: "Other Links",
      otherLinksDesc:
        "You can also connect directly through my professional profiles:",
      errFailed: "Failed to send message. Please try again.",
      errGeneric: "An error occurred while sending the message.",
      successDefault: "Message sent successfully! Thank you for reaching out.",
    },
  },
} as const;

export type TranslationDictionary = (typeof DICTIONARY)[Language];
