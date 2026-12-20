/** Kamus bahasa Indonesia. Première traduction complète : chaque chaîne est à relire par une personne dont c'est la langue. */
import type { Dico } from './index';

export const id: Dico = {
  // ── Commun ──
  'commun.facultatif': 'opsional', // à relire
  'commun.auChoix': 'Pilih sesuai keinginan', // à relire
  'commun.nePasRemplir': 'Jangan diisi', // à relire
  'commun.demo.html': '<b>Mode demonstrasi.</b> Data ini hanya contoh, tidak ada yang ditulis ke basis data.', // à relire
  'commun.demo.email': 'Dalam mode demonstrasi, tidak ada email yang dikirim. Berikut tautan yang seharusnya ada di dalam pesan:', // à relire

  // ── Erreurs de formulaire ──
  'erreur.champs': 'Nama depan, nama belakang, atau email yang valid belum diisi.', // à relire
  'erreur.rgpd': 'Centang persetujuan agar profil Anda dapat dibuat.', // à relire
  'erreur.titre': 'Penawaran perlu judul agar dapat disimpan.', // à relire
  'erreur.serveur': 'Ada kendala teknis di pihak kami. Coba lagi sebentar lagi.', // à relire
  'erreur.format': 'Permintaan tidak dapat dibaca. Coba lagi.', // à relire
  'erreur.offre': 'Penawaran ini tidak terhubung dengan profil Anda.', // à relire
  'erreur.trop': 'Terlalu banyak permintaan dalam waktu singkat. Coba lagi dalam satu jam.', // à relire

  // ── Formulaire fiche ──
  'fiche.sec.identite': 'Siapa saya', // à relire
  'fiche.prenom': 'Nama depan', // à relire
  'fiche.nom': 'Nama belakang', // à relire
  'fiche.email': 'Email', // à relire
  'fiche.email.aide': 'Satu orang, satu profil: email Anda cukup untuk membuatnya. Tautan pribadi Anda akan dikirim ke alamat itu.', // à relire
  'fiche.email.fixe': 'Email profil Anda tidak dapat diubah di sini: tulis kepada kami untuk menggantinya.', // à relire
  'fiche.metier': 'Profesi, kegiatan', // à relire
  'fiche.metier.ex': 'mis. videografer, coach, pengembang perangkat lunak…', // à relire
  'fiche.langues': 'Bahasa kerja', // à relire
  'fiche.lieux': 'Tempat saya bekerja', // à relire
  'fiche.sec.facon': 'Cara kerja saya', // à relire
  'fiche.facon.aide': 'Beberapa orang bisa menawarkan hal yang mirip: cara kerja Anda membantu orang memilih.', // à relire
  'fiche.raison': 'Tujuan saya', // à relire
  'fiche.raison.aide': 'satu kalimat', // à relire
  'fiche.raison.ex': 'mis. Merekam apa yang hidup dalam sebuah komunitas, tanpa membekukannya.', // à relire
  'fiche.ingredients': 'Bahan-bahan saya', // à relire
  'fiche.ingredients.aide': 'Satu per baris. Hal yang menjadi ciri cara kerja Anda: lebih ke “bagaimana” daripada “apa”.', // à relire
  'fiche.ingredients.ex': 'mis. Berangkat dari lapangan\nKelompok paling banyak 12 orang', // à relire
  'fiche.postures': 'Peran', // à relire
  'fiche.postures.aide': 'cara-cara Anda mendampingi', // à relire
  'fiche.references': 'Referensi utama', // à relire
  'fiche.references.ex': 'klien, lapangan, atau proyek yang berkesan', // à relire
  'fiche.sec.trouve': 'Agar mudah ditemukan', // à relire
  'fiche.trouve.aide': 'Opsional. Penanda ini dipakai untuk filter di halaman “Teman-teman”.', // à relire
  'fiche.reseaux': 'Jaringan', // à relire
  'fiche.causes': 'Kepedulian', // à relire
  'fiche.causes.aide': 'hal-hal yang menggerakkan Anda', // à relire
  'fiche.categories': 'Keahlian', // à relire
  'fiche.categories.aide': 'rinciannya terbuka sesuai pilihan Anda', // à relire
  'fiche.sous': '{categorie}: sebutkan lebih rinci', // à relire
  'fiche.pratiques': 'Praktik dan alat', // à relire
  'fiche.portes': 'Pintu masuk', // à relire
  'fiche.portes.aide': 'situs mitra tempat Anda bersedia ditampilkan', // à relire
  'fiche.sec.affichage': 'Yang saya tampilkan', // à relire
  'fiche.intention': 'Saya sudah berbagi niat saya di {canal} (cukup pernyataan saja).', // à relire
  'fiche.visible': 'Saya setuju profil saya tampil di Le Vivier, di halaman “Teman-teman” dan “Penawaran dan layanan”.', // à relire
  'fiche.emailVisible': 'Email saya boleh ditampilkan sebagai cara menghubungi saya.', // à relire
  'fiche.rgpd': 'Saya setuju informasi saya disimpan untuk membuat profil saya dan menerbitkan penawaran saya. Saya dapat mengubah atau menariknya kapan saja dengan tautan pribadi saya.', // à relire
  'fiche.creer': 'Buat profil saya', // à relire
  'fiche.enregistrer': 'Simpan profil saya', // à relire

  // ── /commencer ──
  'commencer.titre': 'Mulai', // à relire
  'commencer.desc': 'Buat profil Anda di Le Vivier du 47 dalam dua menit, tanpa akun dan tanpa kata sandi.', // à relire
  'commencer.surtitre': 'Le Vivier du 47 · mulai', // à relire
  'commencer.intro': 'Profil Anda dulu, dua menit dan tanpa akun: email Anda sudah cukup. Anda akan menerima tautan pribadi untuk kembali ke profil. Setelah itu, penawaran Anda, lima menit untuk setiap penawaran: semuanya langsung tampil, persis seperti yang Anda tulis.', // à relire
  'commencer.intention.html': '<b>Sebelum mulai: berbagi niat.</b> Umumkan apa yang akan Anda pasang di <a href="{url}" rel="noopener">{canal}</a>. Begitulah cara kami biasa memutuskan bersama: setiap orang boleh bertanya, mengusulkan perbaikan, atau menyampaikan keberatan. <a href="{invite}" rel="noopener">Belum ada di Slack? Mari bergabung</a>.', // à relire
  'commencer.deja.html': 'Sudah punya profil? <a href="{url}">Minta tautan pribadi Anda</a>.', // à relire

  // ── /modifier ──
  'modifier.titre': 'Menemukan kembali profil saya', // à relire
  'modifier.desc': 'Terima lewat email tautan pribadi yang membuka profil dan penawaran Anda.', // à relire
  'modifier.surtitre': 'Le Vivier du 47 · tautan pribadi saya', // à relire
  'modifier.intro': 'Sudah punya profil? Tulis email Anda: kami kirimkan kembali tautan pribadi Anda. Tautan itu membuka profil dan penawaran Anda, untuk melengkapi, menambah, atau menariknya.', // à relire
  'modifier.email': 'Email Anda', // à relire
  'modifier.bouton': 'Kirim tautan saya', // à relire
  'modifier.envoye': 'Jika ada profil dengan alamat ini, sebuah tautan baru saja dikirim. Periksa juga folder spam.', // à relire
  'modifier.connue': 'Sudah ada profil dengan alamat ini: kami baru saja mengirimkan tautan pribadi Anda.', // à relire
  'modifier.nouveau': 'Tautan baru sudah dikirim. Tautan lama tidak berlaku lagi.', // à relire
  'modifier.pasDeFiche.html': 'Belum punya profil? <a href="{url}">Mulai di sini</a>, hanya perlu dua menit.', // à relire

  // ── /ma-fiche ──
  'maFiche.titre': 'Profil saya', // à relire
  'maFiche.desc': 'Profil dan penawaran Anda di Le Vivier du 47.', // à relire
  'maFiche.surtitre': 'Le Vivier du 47 · profil saya', // à relire
  'maFiche.bonjour': 'Halo {prenom}', // à relire
  'maFiche.intro': 'Halaman ini milik Anda: halaman ini terbuka dengan tautan pribadi Anda. Simpan tautan itu untuk Anda sendiri.', // à relire
  'maFiche.invalide.titre': 'Tautan ini sudah tidak berlaku', // à relire
  'maFiche.invalide.txt': 'Mungkin tautan ini sudah diganti dengan yang lebih baru. Tulis email Anda: kami kirimkan tautan yang benar.', // à relire
  'maFiche.ok.enregistre': 'Profil Anda sudah disimpan.', // à relire
  'maFiche.ok.retire': 'Profil dan penawaran Anda tidak lagi ditampilkan. Semuanya masih tersimpan di basis data: tulis kepada kami untuk menghapusnya sepenuhnya, atau kembalilah untuk menayangkannya lagi dengan tautan yang sama.', // à relire
  'maFiche.ok.remis': 'Profil Anda tampil kembali. Tayangkan lagi penawaran Anda satu per satu, di bawah ini.', // à relire
  'maFiche.ok.offre': 'Penawaran Anda sudah tayang.', // à relire
  'maFiche.ok.offreMaj': 'Penawaran Anda sudah disimpan.', // à relire
  'maFiche.ok.offreRetiree': 'Penawaran ini tidak lagi ditampilkan.', // à relire
  'maFiche.ok.offreRemise': 'Penawaran ini tayang kembali.', // à relire
  'maFiche.etat.masquee': 'Profil Anda saat ini tidak ditampilkan.', // à relire
  'maFiche.remettre': 'Tayangkan lagi profil saya', // à relire
  'maFiche.offres.titre': 'Penawaran saya', // à relire
  'maFiche.offres.vide': 'Belum ada penawaran.', // à relire
  'maFiche.offres.ajouter': 'Tambah penawaran', // à relire
  'maFiche.offres.autre': 'Tambah penawaran lain', // à relire
  'maFiche.offres.voirFiche': 'Lihat profil saya', // à relire
  'maFiche.offres.voirOffre': 'Lihat penawaran', // à relire
  'maFiche.offre.enLigne': 'tayang', // à relire
  'maFiche.offre.retiree': 'ditarik', // à relire
  'maFiche.offre.modifier': 'Ubah', // à relire
  'maFiche.offre.retirer': 'Tarik', // à relire
  'maFiche.offre.remettre': 'Tayangkan lagi', // à relire
  'maFiche.fiche.titre': 'Profil saya', // à relire
  'maFiche.lien.titre': 'Tautan pribadi saya', // à relire
  'maFiche.lien.txt': 'Tautan ini tidak kedaluwarsa. Jika Anda merasa tautan ini sudah tersebar, minta yang baru: tautan lama langsung berhenti berfungsi.', // à relire
  'maFiche.lien.bouton': 'Minta tautan baru', // à relire
  'maFiche.retrait.titre': 'Tarik profil saya dari Le Vivier', // à relire
  'maFiche.retrait.txt': 'Profil dan semua penawaran Anda berhenti ditampilkan. Tidak ada yang dihapus: Anda bisa kembali kapan saja.', // à relire
  'maFiche.retrait.bouton': 'Tarik profil saya dari Le Vivier', // à relire

  // ── Formulaire offre ──
  'offre.nouvelle.titre': 'Tambah penawaran', // à relire
  'offre.modifier.titre': 'Ubah penawaran saya', // à relire
  'offre.desc': 'Pasang penawaran di Le Vivier du 47: penawaran langsung tampil, persis seperti yang Anda tulis.', // à relire
  'offre.surtitre': 'Le Vivier du 47 · penawaran saya', // à relire
  'offre.intro': 'Lima menit: judul saja cukup untuk mulai. Penawaran Anda langsung tampil, persis seperti yang Anda tulis, dan Anda bisa mengubahnya kapan saja.', // à relire
  'offre.bienvenue': 'Profil Anda sudah dibuat. Tambahkan penawaran pertama, atau kembali lagi nanti: tautannya ada di kotak masuk email Anda.', // à relire
  'offre.titre': 'Judul penawaran', // à relire
  'offre.titre.ex': 'mis. Jalan kaki menyusuri waktu purba', // à relire
  'offre.sousTitre': 'Subjudul', // à relire
  'offre.sousTitre.aide': 'niat, arah', // à relire
  'offre.description': 'Deskripsi', // à relire
  'offre.description.ex': 'Kebutuhan yang Anda jawab, apa yang dialami orangnya, apa yang ia peroleh.', // à relire
  'offre.postures': 'Peran dalam penawaran ini', // à relire
  'offre.postures.aide': 'membuka rincian yang diperlukan', // à relire
  'offre.coaching': 'Jenis coaching', // à relire
  'offre.soin': 'Kelompok perawatan', // à relire
  'offre.modalites': 'Cara penyampaian', // à relire
  'offre.publics': 'Untuk siapa', // à relire
  'offre.publics.aide': 'satu atau beberapa kelompok', // à relire
  'offre.formats': 'Format kegiatan', // à relire
  'offre.tarification': 'Jenis tarif', // à relire
  'offre.tarification.aide': 'Jumlahnya dibicarakan langsung dengan orang yang bersangkutan.', // à relire
  'offre.langue': 'Bahasa penawaran', // à relire
  'offre.langue.aide': 'bahasa yang dipakai untuk menulis penawaran ini', // à relire
  'offre.structure': 'Organisasi yang membawa penawaran', // à relire
  'offre.structure.aide': 'jika penawaran dibawa oleh sebuah organisasi, bukan atas nama Anda sendiri', // à relire
  'offre.visuel': 'Gambar penawaran', // à relire
  'offre.visuel.aide': 'alamat gambar yang ada di internet (https://…)', // à relire
  'offre.publier': 'Terbitkan penawaran saya', // à relire
  'offre.enregistrer': 'Simpan penawaran saya', // à relire
  'offre.retour': 'Kembali ke profil saya', // à relire

  // ── E-mails ──
  'email.signature': 'Le Vivier du 47 · penawaran dan layanan teman-teman 47', // à relire
  'email.bonjour': 'Halo {prenom},', // à relire
  'email.lien.objet': 'Tautan Anda untuk Le Vivier du 47', // à relire
  'email.lien.corps1': 'Berikut tautan pribadi Anda untuk membuka kembali profil dan penawaran Anda di Le Vivier du 47:', // à relire
  'email.lien.corps2': 'Simpan pesan ini: tautan yang sama dipakai setiap kali. Jika Anda tidak memintanya, abaikan saja, tidak ada yang berubah.', // à relire
  'email.bienvenue.objet': 'Profil Anda sudah ada di Le Vivier du 47', // à relire
  'email.bienvenue.corps1': 'Profil Anda sudah dibuat. Untuk melengkapinya, menambah penawaran, atau menariknya, gunakan tautan pribadi ini:', // à relire
  'email.bienvenue.corps2': 'Simpan pesan ini: inilah kunci Anda. Penawaran yang dipasang langsung tampil, persis seperti yang Anda tulis.', // à relire
  // ── Photo (formulaire fiche) ──
  'fiche.photo': 'Foto', // à relire
  'fiche.photo.aide': 'Sebaiknya potret berbentuk persegi. JPEG, PNG, atau WebP, paling besar 3 MB.', // à relire
  'fiche.photo.trop': 'Gambar ini lebih dari 3 MB. Pilih gambar yang lebih ringan.', // à relire
  'fiche.photo.retirer': 'Hapus foto saya', // à relire
  'erreur.photo': 'Profil Anda sudah disimpan, tetapi fotonya belum bisa disimpan: JPEG, PNG, atau WebP, paling besar 3 MB.', // à relire
  'maFiche.voirPublique': 'Lihat profil saya seperti yang ditampilkan', // à relire

  // ── En-tête et pied de page ──
  'site.desc': 'Le Vivier du 47 menghimpun penawaran dan layanan teman-teman 47, yang ditulis oleh orangnya sendiri.', // à relire
  'site.baseline': 'penawaran dan layanan teman-teman 47', // à relire
  'nav.contenu': 'Langsung ke konten', // à relire
  'nav.accueil': 'beranda', // à relire
  'nav.label': 'Navigasi utama', // à relire
  'nav.amis': 'Teman-teman', // à relire
  'nav.offres': 'Penawaran dan layanan', // à relire
  'nav.intentions': 'Niat', // à relire
  'nav.portes': 'Menampilkan penawaran', // à relire
  'nav.maFiche': 'Profil saya', // à relire
  'nav.deposer': 'Pasang penawaran saya', // à relire
  'nav.menu': 'Menu', // à relire
  'pied.phrase': 'Penawaran dan layanan teman-teman 47, yang ditulis oleh orangnya sendiri.', // à relire
  'pied.explorer': 'Jelajahi', // à relire
  'pied.commencer': 'Mulai', // à relire
  'pied.commun': 'Milik bersama', // à relire
  'pied.intentions': 'Berbagi niat', // à relire
  'pied.reprendre': 'Menampilkan penawaran', // à relire
  'pied.coulisses': 'Di balik layar', // à relire
  'pied.portes': 'Pintu masuk', // à relire
  'pied.enProjet': 'Direncanakan', // à relire
  'pied.autour': 'Seputar', // à relire
  'pied.donnees': 'Data disimpan di Airtable', // à relire
  'pied.credit': 'Desain dan pembuatan: Ludofablab · Mitra: ADNV', // à relire

  // ── Contact ──
  'contact.ecrire': 'Tulis kepada {prenom}', // à relire
  'contact.slack': 'Hubungi lewat Slack', // à relire
  'contact.canal': 'Kanal {canal}', // à relire

  // ── Cartes ──
  'carte.voirFiche': 'Lihat profil', // à relire
  'carte.voirFicheDe': 'Lihat profil {nom}', // à relire
  'carte.voirOffre': 'Lihat penawaran', // à relire
  'carte.voirOffreDe': 'Lihat penawaran: {titre}', // à relire
  'carte.offres.une': '1 penawaran', // à relire
  'carte.offres.plusieurs': '{n} penawaran', // à relire
  'carte.par': 'oleh', // à relire
  'carte.pourQui': 'Untuk siapa', // à relire
  'carte.format': 'Format', // à relire
  'carte.tarification': 'Tarif', // à relire
  'carte.langue': 'Bahasa', // à relire

  // ── Listes et filtres ──
  'liste.demo.html': '<b>Mode demonstrasi.</b> Isi ini hanya contoh.', // à relire
  'liste.sur': 'dari {total}', // à relire
  'liste.toutAfficher': 'Tampilkan semua', // à relire
  'filtre.titre': 'Filter', // à relire
  'filtre.effacer': 'Hapus semua', // à relire
  'filtre.chercher': 'Cari', // à relire
  'filtre.appliquer': 'Terapkan filter', // à relire
  'filtre.competences': 'Keahlian', // à relire
  'filtre.postures': 'Peran', // à relire
  'filtre.causes': 'Kepedulian', // à relire
  'filtre.langue': 'Bahasa', // à relire
  'filtre.ou': 'Di mana', // à relire
  'filtre.pourQui': 'Untuk siapa', // à relire
  'filtre.format': 'Format', // à relire
  'filtre.label.fiches': 'Filter profil', // à relire
  'filtre.label.offres': 'Filter penawaran', // à relire

  // ── /amis ──
  'amis.titre': 'Teman-teman', // à relire
  'amis.desc': 'Teman-teman 47: keahlian mereka, kepedulian mereka, cara mereka mendampingi.', // à relire
  'amis.surtitre': 'Le Vivier du 47 · teman-teman', // à relire
  'amis.h1': 'Teman-teman 47', // à relire
  'amis.intro': 'Kita masuk ke Le Vivier lewat orang-orangnya. Setiap profil ditulis dan diperbarui oleh orangnya sendiri, dan hanya tampil di sini dengan persetujuannya.', // à relire
  'amis.chercher.ex': 'Nama, profesi, keahlian…', // à relire
  'amis.compte.une.html': '<b>{n}</b> profil', // à relire
  'amis.compte.plusieurs.html': '<b>{n}</b> profil', // à relire
  'amis.vide': 'Tidak ada profil yang cocok. Longgarkan filter atau cari kata lain.', // à relire

  // ── /offres ──
  'offres.titre': 'Penawaran dan layanan', // à relire
  'offres.desc': 'Penawaran dan layanan teman-teman 47, persis seperti saat dipasang.', // à relire
  'offres.surtitre': 'Le Vivier du 47', // à relire
  'offres.h1': 'Penawaran dan layanan', // à relire
  'offres.intro': 'Semua penawaran yang dipasang dapat dilihat, menurut urutan abjad. Setiap penawaran menyebutkan jenis tarifnya; jumlahnya dibicarakan langsung antarorang.', // à relire
  'offres.chercher.ex': 'Kata kunci, nama depan, nama belakang…', // à relire
  'offres.compte.une.html': '<b>{n}</b> penawaran', // à relire
  'offres.compte.plusieurs.html': '<b>{n}</b> penawaran', // à relire
  'offres.vide': 'Tidak ada penawaran yang cocok. Longgarkan filter atau cari kata lain.', // à relire

  // ── Page d'une personne ──
  'pAmi.surtitre': 'Le Vivier du 47 · teman-teman', // à relire
  'pAmi.desc': '{nom}, di Le Vivier du 47.', // à relire
  'pAmi.ingredients': 'Bahan-bahan saya', // à relire
  'pAmi.langues': 'Bahasa', // à relire
  'pAmi.lieux': 'Tempat saya bekerja', // à relire
  'pAmi.portes': 'Pintu masuk', // à relire
  'pAmi.offres': 'Penawaran {prenom}', // à relire
  'pAmi.detail': 'Lebih rinci', // à relire
  'pAmi.postures': 'Peran', // à relire
  'pAmi.competences': 'Keahlian', // à relire
  'pAmi.pratiques': 'Praktik dan alat', // à relire
  'pAmi.causes': 'Kepedulian', // à relire
  'pAmi.reseaux': 'Jaringan', // à relire
  'pAmi.references': 'Referensi', // à relire
  'pAmi.contact': 'Kontak', // à relire
  'pAmi.maj': 'Profil diperbarui pada {date}', // à relire
  'pAmi.retour': '← Semua teman', // à relire
  'pAmi.introuvable.titre': 'Profil ini tidak ditampilkan', // à relire
  'pAmi.introuvable.txt': 'Mungkin orangnya sudah menarik profilnya, atau alamatnya berubah.', // à relire

  // ── Page d'une offre ──
  'pOffre.surtitre': 'Le Vivier du 47 · sebuah penawaran', // à relire
  'pOffre.desc': '{titre}, penawaran dari {nom} di Le Vivier du 47.', // à relire
  'pOffre.structure': 'Penawaran dibawa oleh {structure}', // à relire
  'pOffre.description': 'Seperti apa penawaran ini', // à relire
  'pOffre.contact': 'Kontak', // à relire
  'pOffre.voirFiche': 'Lihat profil {prenom}', // à relire
  'pOffre.imageAlt': 'Gambar penawaran “{titre}”', // à relire
  'pOffre.retour': '← Semua penawaran', // à relire
  'pOffre.introuvable.titre': 'Penawaran ini tidak ditampilkan', // à relire
  'pOffre.introuvable.txt': 'Mungkin orangnya sudah menariknya, atau alamatnya berubah.', // à relire

  // ── Page d'une porte d'entrée ──
  'porte.surtitre': 'Le Vivier du 47 · sebuah pintu masuk', // à relire
  'porte.desc': '{nom}, salah satu pintu masuk Le Vivier du 47.', // à relire
  'porte.porteur': 'Dibawa oleh {porteur}', // à relire
  'porte.statut.actif': 'Aktif', // à relire
  'porte.statut.projet': 'Direncanakan', // à relire
  'porte.site': 'Lihat situsnya ↗', // à relire
  'porte.page': 'Lihat pintu ini', // à relire
  'porte.fiches': 'Orang-orangnya', // à relire
  'porte.offres': 'Penawaran mereka', // à relire
  'porte.vide': 'Belum ada yang memilih pintu masuk ini.', // à relire
  'porte.choisir': 'Setiap orang memilih pintu masuknya di profilnya sendiri.', // à relire
  'porte.flux': 'Umpan data pintu ini:', // à relire
  'porte.retour': '← Semua pintu masuk', // à relire
  'porte.introuvable.titre': 'Pintu masuk ini tidak ditampilkan', // à relire
  'porte.introuvable.txt': 'Mungkin pintu ini sudah ditutup, atau alamatnya berubah.', // à relire

  // ── Accueil ──
  'accueil.surtitre': 'Le Vivier du 47 · alat kerja di antara kita', // à relire
  'accueil.h1.html': 'Le Vivier<br /><span class="hl">du 47</span>', // à relire
  'accueil.lead.html': 'Le Vivier menghimpun penawaran dan layanan teman-teman 47, untuk <b>saling mengenal lebih baik</b> dan membuat proyek bersama.', // à relire
  'accueil.txt1': 'Setiap orang memasang penawarannya atas namanya sendiri, dan memperbaruinya kapan pun ia mau.', // à relire
  'accueil.txt2': 'Setiap orang dapat melihatnya untuk menemukan keahlian, mengajak bekerja sama, atau menyusun penawaran bersama.', // à relire
  'accueil.cta.amis': 'Berkenalan dengan teman-teman', // à relire
  'accueil.cta.offres': 'Lihat penawaran →', // à relire
  'accueil.mode.surtitre': 'Cara pakai', // à relire
  'accueil.mode.h2': 'Dua cara memakai Le Vivier', // à relire
  'accueil.partager.h3': '🫧 Anda punya penawaran untuk dibagikan', // à relire
  'accueil.partager.1.html': '<b>① Mulai</b>: <a href="{commencer}">profil Anda dalam 2 menit, tanpa akun</a>.', // à relire
  'accueil.partager.2.html': '<b>② Pasang penawaran Anda</b>, 5 menit untuk setiap penawaran. Penawaran langsung tayang, persis seperti yang Anda tulis.', // à relire
  'accueil.partager.3.html': '<b>③ Kembali kapan saja</b>: <a href="{modifier}">tautan pribadi Anda</a> membuka profil Anda.', // à relire
  'accueil.partager.gain.html': '<b>Manfaatnya bagi Anda:</b> teman-teman 47 yang lain mengetahui apa yang Anda kuasai dan dapat mengajak Anda dalam proyek. Salah satu dari mereka, atau sebuah kolektif, juga dapat mengusulkan untuk menampilkan penawaran Anda di situsnya: hal itu selalu diputuskan bersama Anda.', // à relire
  'accueil.chercher.h3': '🌊 Anda mencari keahlian atau sedang menyusun proyek', // à relire
  'accueil.chercher.1.html': '<b>① Jelajahi</b> <a href="{amis}">profil teman-teman</a> (filter menurut keahlian, peran, kepedulian) atau <a href="{offres}">penawaran dan layanan</a>.', // à relire
  'accueil.chercher.2.html': '<b>② Hubungi langsung</b>: setiap profil mencantumkan cara menghubunginya. Anda menulis langsung kepada orangnya.', // à relire
  'accueil.chercher.3.html': '<b>③ Susun proyek bersama</b>: kumpulkan penawaran yang saling melengkapi dan tawarkan bersama, dibawa oleh organisasi salah satu dari Anda. Anda juga dapat menampilkan penawaran tertentu di situs Anda sendiri berkat <a href="{portes}">umpan data</a>: bagikan dulu niat Anda di <a href="{slack}" rel="noopener">{canal}</a>, lalu sepakati dengan orang-orang yang bersangkutan.', // à relire
  'accueil.chercher.gain.html': '<b>Manfaatnya bagi Anda:</b> akses cepat ke keahlian teman-teman 47, yang ditulis oleh orangnya sendiri.', // à relire
  'accueil.pilier1.h2': 'Setiap orang bebas menerbitkan', // à relire
  'accueil.pilier1.html': 'Penawaran yang dipasang langsung tampil. Jika perlu, moderasi dilakukan setelah terbit, dan setiap orang dapat menarik profilnya kapan pun ia mau. <a href="{intentions}">Tata kelola kami →</a>', // à relire
  'accueil.pilier2.h2': 'Penawaran yang mirip, sudut pandang yang berbeda', // à relire
  'accueil.pilier2.html': 'Beberapa orang bisa menawarkan hal yang mirip. Setiap profil menampilkan tujuan dan cara kerja khas orangnya, sehingga lebih mudah memilih. <a href="{amis}">Berkenalan dengan mereka →</a>', // à relire
  'accueil.pilier3.h2': 'Menampilkan penawaran di situs sendiri', // à relire
  'accueil.pilier3.html': 'Le Vivier menghimpun penawaran tanpa memeringkatnya. Sebuah umpan data memungkinkan siapa pun yang mau untuk menampilkan penawaran tertentu di situsnya sendiri. Setiap penayangan dimulai dengan berbagi niat dan dilakukan dengan persetujuan orang-orang yang bersangkutan. <a href="{portes}">Caranya →</a>', // à relire
  'accueil.slack.h2': 'Belum ada di Slack kami?', // à relire
  'accueil.slack.txt': 'Berbagi niat dilakukan di kanal {canal}. Jika Anda belum ada di sana, mari bergabung di sini.', // à relire
  'accueil.slack.bouton': 'Bergabung di Slack ↗', // à relire
  // ── Langues du site ──
  'langue.label': 'Bahasa situs', // à relire

  // ── Encart Officience (affiché en en, vi et id) ──
  'officience.surtitre': 'Teman-teman Officience', // à relire
  'officience.titre': 'Selamat datang, teman-teman Officience.', // à relire
  'officience.txt': 'Versi Le Vivier ini ditujukan bagi teman-teman Officience di Vietnam dan Indonesia, yang bekerja bersama Duc Ha Duong dan Ludo Odier. Di sini Anda dapat memasang penawaran Anda, dan penawaran Officience, dalam bahasa Anda, serta mengenal penawaran teman-teman 47 di Paris.', // à relire
  'officience.commencer': 'Mulai', // à relire
  'officience.offres': 'Lihat penawaran', // à relire

  // ── Page introuvable ──
  'p404.titre': 'Halaman tidak ditemukan', // à relire
  'p404.desc': 'Halaman ini tidak ada, atau sudah tidak ada.', // à relire
  'p404.txt': 'Halaman yang Anda cari sudah dipindahkan atau tidak ada.', // à relire
  'p404.accueil': 'Kembali ke beranda', // à relire
  'p404.offres': 'Lihat penawaran →', // à relire

  // ── /intentions ──
  'intentions.titre': 'Tata kelola', // à relire
  'intentions.desc': 'Berbagi niat: cara memasang penawaran di Le Vivier, cara menampilkannya di situs lain, cara menarik diri.', // à relire
  'intentions.surtitre': 'Tata kelola · berbagi niat', // à relire
  'intentions.h1': 'Berbagi niat', // à relire
  'intentions.lead.html': 'Di Le Vivier, setiap orang bebas menerbitkan. Hal yang menyangkut kelompok melewati <b>berbagi niat</b>, di kanal <a href="{slack}" rel="noopener">{canal}</a>. Begitulah cara kami biasa memutuskan bersama: setiap orang boleh bertanya, mengusulkan perbaikan, atau menyampaikan keberatan.', // à relire
  'intentions.deposer.h2': 'Memasang penawaran', // à relire
  'intentions.deposer.txt': 'Penawaran Anda langsung tampil di Le Vivier, persis seperti yang Anda tulis. Anda dapat mengumumkan kedatangan Anda di kanal: teman-teman 47 yang lain akan tahu bahwa Anda sudah hadir.', // à relire
  'intentions.reprendre.h2': 'Menampilkan penawaran di situs sendiri', // à relire
  'intentions.reprendre.html': 'Sebuah kolektif, organisasi, atau seseorang yang ingin menampilkan penawaran tertentu di situsnya sendiri membagikan niatnya di kanal, lalu menyepakatinya dengan <b>orang-orang yang bersangkutan</b>. <a href="{portes}">Caranya →</a>', // à relire
  'intentions.retirer.h2': 'Menarik diri', // à relire
  'intentions.retirer.html': 'Kendali tetap di tangan Anda: <a href="{modifier}">tautan pribadi Anda</a> membuka profil dan penawaran Anda, untuk mengubah atau menariknya kapan saja.', // à relire
  'intentions.bouton': 'Bagikan niat saya di {canal}', // à relire
  'intentions.rejoindre': 'Belum ada di Slack? Mari bergabung ↗', // à relire
  'intentions.registre.h2': 'Niat yang sudah dibagikan', // à relire
  'intentions.registre.txt': 'Daftar niat yang menyangkut Le Vivier.', // à relire
  'intentions.fil': 'utas Slack ↗', // à relire

  // ── /portes ──
  'portes.titre': 'Menampilkan penawaran', // à relire
  'portes.desc': 'Pintu-pintu masuk Le Vivier: cara menampilkan penawaran tertentu di situs sendiri, dengan persetujuan orangnya.', // à relire
  'portes.surtitre': 'Le Vivier du 47 · pintu masuk', // à relire
  'portes.h1': 'Menampilkan penawaran di situs sendiri', // à relire
  'portes.intro': 'Le Vivier menghimpun penawaran tanpa memeringkatnya. Sebuah kolektif, organisasi, atau seseorang dapat menampilkan penawaran tertentu di situsnya sendiri, dengan pilihan dan cara penyajiannya sendiri. Setiap situs itu menjadi pintu masuk menuju Le Vivier.', // à relire
  'portes.exemple': 'Misalnya, sebuah kolektif yang ingin bekerja dengan tiga orang membagikan niatnya untuk menampilkan penawaran mereka di situsnya, lalu menyepakatinya dengan mereka.', // à relire
  'portes.regle.html': '<b>Setiap penayangan diputuskan bersama orangnya.</b> Penayangan dimulai dengan <a href="{intentions}">berbagi niat</a> di {canal}, lalu dilakukan dengan persetujuan setiap orang yang penawarannya ditampilkan.', // à relire
  'portes.liste.h2': 'Pintu masuk', // à relire
  'portes.voirSite': 'lihat situsnya ↗', // à relire
  'portes.flux.h2': 'Umpan data', // à relire
  'portes.flux.intro': 'Le Vivier menyediakan umpan JSON yang hanya dapat dibaca, dan dapat dipakai tanpa akses Airtable maupun kunci. Isinya adalah apa yang dipilih orang untuk ditampilkan: profil dan penawaran yang terlihat, serta email hanya jika orangnya setuju. Umpan ini dapat dibaca oleh siapa pun yang mengetahui alamatnya: persetujuan orang-orangnya bertumpu pada langkah-langkah yang dijelaskan di atas.', // à relire
  'portes.flux.offres': 'Penawaran yang terlihat. Kolom:', // à relire
  'portes.flux.amis': 'Profil yang terlihat. Kolom:', // à relire
  'portes.flux.porte': 'Pada kedua alamat, hanya menyisakan orang-orang yang terhubung dengan sebuah pintu masuk, beserta penawaran mereka. Contoh:', // à relire
  'portes.flux.notes.html': '<code>langue</code> dan <code>langues</code> berupa kode (<code>fr</code>, <code>en</code>, <code>vi</code>, <code>id</code>). <code>amiId</code> menghubungkan penawaran dengan profil; nama lama <code>membreId</code> masih disediakan selama satu versi, lalu akan dihapus. Alamat lama <code>/api/membres.json</code> dialihkan ke <code>/api/amis.json</code>, yang daftarnya kini bernama <code>amis</code>.', // à relire
  'portes.flux.cache': 'Cache singkat (60 detik): penawaran baru tampil tanpa perlu penerapan ulang situs. Dengan memakai umpan ini, Anda berkomitmen pada langkah-langkah berikut: niat dibagikan, persetujuan orang-orangnya, penarikan segera setelah diminta.', // à relire

  // ── Les coulisses (lot 6) : titres et e-mail ; le reste de la page est en français ──
  'coulisses.titre': 'Di balik layar', // à relire
  'coulisses.desc': 'Bagaimana Le Vivier du 47 berjalan: siapa yang merawatnya, apa isinya, siapa yang membacanya, sampai di mana terjemahannya.', // à relire
  'coulisses.surtitre': 'Le Vivier du 47 · Di balik layar', // à relire
  'coulisses.enFrancais': 'Halaman ini ditulis dalam bahasa Prancis.', // à relire
  'coulisses.chiffres.h2': 'Angka-angka', // à relire
  'coulisses.qui.h2': 'Siapa yang merawatnya', // à relire
  'coulisses.portes.h2': 'Pintu masuk', // à relire
  'coulisses.traductions.h2': 'Terjemahan', // à relire
  'coulisses.journal.h2': 'Apa yang berubah', // à relire
  'coulisses.sante.h2': 'Kondisi alat ini', // à relire
  'email.relecture.objet': 'Memeriksa terjemahan Le Vivier du 47', // à relire
  'email.relecture.corps1': 'Terima kasih sudah bersedia memeriksa terjemahan Le Vivier du 47. Berikut dokumen yang perlu diperiksa:', // à relire
  'email.relecture.corps2': 'Jika dokumen belum bisa dibuka, kami akan segera memberi akses untuk alamat e-mail ini.', // à relire
  'email.relecture.sansDoc': 'Terima kasih sudah bersedia memeriksa terjemahan Le Vivier du 47. Kami akan segera mengirim dokumen yang perlu diperiksa ke alamat e-mail ini.', // à relire
};
