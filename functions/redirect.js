
exports.handler = async (event) => {
    const urlMap = {
        'jombaca': 'https://www.facebook.com/share/p/1YuEQD1KDw/',
        'ptdi': 'https://library.uitm.edu.my/news/1842-majlis-iftar-bersama-perpustakaan-tun-dr-ismail',
        'ppd': 'https://library.uitm.edu.my/news/1840-perbincangan-program-khidmat-komuniti-bersama-pejabat-pendidikan-daerah-segamat',
        'ppd2': 'https://library.uitm.edu.my/news/1840-perbincangan-program-khidmat-komuniti-bersama-pejabat-pendidikan-daerah-segamat',
        'libaturus': 'https://library.uitm.edu.my/news/1832-sesi-libat-urus-pengurusan-rekod-arkib-bersama-perpustakaan-tun-dr-ismail',
        'bacalah': 'https://library.uitm.edu.my/budayailmu/?p=2440',
        'ittest': 'https://johor.uitm.edu.my/index.php?option=com_sppagebuilder&view=page&id=167',
        'conventptdi': 'https://library.uitm.edu.my/news/1820-perbincangan-program-khidmat-komuniti-bersama-smk-canossian-convent-segamat',
        'jadualkkb': 'https://docs.google.com/spreadsheets/d/1rOzv-9UFHyPCSE44v-cwYa29ChMto_hO9oOWNUCrP4A/edit?usp=sharing',
        'shortlink': 'https://docs.google.com/spreadsheets/d/19_QK9FE5E8JMfjt-EQA_LdHgqFAd7vkbqMNrQpIdj-E/edit?usp=sharing',
        'ihyaramadanpg': 'https://www.facebook.com/share/p/18y4dCTLeG/',
        'tap12025': 'https://docs.google.com/presentation/d/16vX0y6JCtrKzKy8EkAcrTNlcKcnr2bIi/edit?usp=sharing&ouid=102746423464810943993&rtpof=true&sd=true',
        'swotptdi': 'https://drive.google.com/file/d/1A9q2nUeG-vEkv58fjpiJpSs8mPupsVXb/view?usp=drive_link',
        'slot1': 'https://www.canva.com/design/DAGj8OxwN-0/lsV25UUzRJtb6bxnNv-Wsg/view?utm_content=DAGj8OxwN-0&utm_campaign=designshare&utm_medium=link2&utm_source=uniquelinks&utlId=hd977484f0a',
        'chatgptppd': 'https://docs.google.com/presentation/d/1n5VbrWYV52mFb6QUl8q1BMqI1D2cGNm2WnJUUD9NOwQ/edit?usp=sharing',
        'ilmubestari': 'https://library.uitm.edu.my/services/learning/teaching-library-programme/1874-bengkel-ilmu-bestari-literasi-maklumat-dan-jejak-digital',
        'gambarib': 'https://drive.google.com/drive/folders/1mZMZY33jRUR3s13Umu-c7U36pgRFq9Ai?usp=drive_link',
        'mpp': 'https://www.facebook.com/ptdijohor/posts/pfbid02zpqb85hX4SY1FXFA6cLTWmvSN7rQfScNdUQckpWzGBHx3xT7Q3Zz6b5gKbpvarCml',
        'webmpp': 'https://library.uitm.edu.my/services/learning/teaching-library-programme/1880-kunjungan-hormat-majlis-perwakilan-pelajar-mpp-sesi-2024-2025',
        '1s1b': 'https://www.facebook.com/share/p/1EV78ykiNH/',
        'slidechatgpt': 'https://docs.google.com/presentation/d/1FnmdSO3xlKgAaD7tm8_PKtpLyB6gmOXoOUc1Zek9Eco/edit?usp=sharing',
        'sijilgenerator': 'https://docs.google.com/document/d/1unXGShHk1RfYI9canoCaF93sHV-Nh1FnzG3CjbfAdw4/edit?usp=sharing',
        'ptdireport2025': 'https://www.canva.com/design/DAGgYOt2qB4/ah9u0YPqQkRue6dCEIIRUQ/edit',
        'kursuspemimpinmuda': 'https://library.uitm.edu.my/services/learning/teaching-library-programme/1901-kursus-kepimpinan-pemimpin-muda-sekolah-kebangsaan-temenggong-abdul-rahman',
        'persaraan': 'https://library.uitm.edu.my/services/learning/teaching-library-programme/1902-syawal-dirai-budi-disanjung-majlis-persaraan-hari-raya-ptdi',
        'familyday': 'https://docs.google.com/document/d/1LXko4_fQXT0MfFDtXqhfiu5V3I0RwTOX/edit',
        'sambutanraya': 'https://library.uitm.edu.my/services/learning/teaching-library-programme/1926-penglibatan-warga-perpustakaan-tun-dr-ismail-di-majlis-sambutan-hari-raya-perdana-uitm-johor-2025',
        'jommembaca': 'https://library.uitm.edu.my/services/learning/teaching-library-programme/1927-jom-baca-bersama-10-minit-nikmati-saat-ini-2',
        'harikeluarga': 'https://library.uitm.edu.my/services/learning/teaching-library-programme/1928-program-hari-keluarga-perpustakaan-tun-dr-ismail',
        'myipo': 'https://library.uitm.edu.my/services/learning/teaching-library-programme/1929-inovasi-diperkasa-hak-cipta-dilindungi-ptdi-serah-permohonan-rasmi-ke-myipo',
        'keselamatandankesihatan': 'https://library.uitm.edu.my/services/learning/teaching-library-programme/1930-kkp-jadi-fokus-ptdi-bawa-keselamatan-kesihatan-ke-garis-hadapan',
        'sanggar': 'https://library.uitm.edu.my/news/1958-menjulang-bahasa-membentuk-generasi-madani-perbincangan-awal-program-kem-sanggar-bahasa-daerah-segamat',
        'johormembaca': 'https://library.uitm.edu.my/news/1959-uitm-johor-membaca-siri-2-2025-galak-budaya-ilmu-dan-literasi-digital',
        'mobilelibrary': 'https://library.uitm.edu.my/news/1961-mesyuarat-gerak-kerja-mobile-library-ptdi2u-secara-maya',
        'sejarahawal': 'https://library.uitm.edu.my/news/1962-merintis-sejarah-melalui-lisan-ptdi-mulakan-perbincangan-awal-bersama-tokoh-pesara',
        'isucadangan': 'https://forms.gle/h4A6aNoawrPaRnt97',
        'cadanganbuku': 'https://library.uitm.edu.my/news/1967-sistem-permata-perkasa-pembangunan-koleksi-berasaskan-silibus-di-ptdi',
        'cekcura': 'https://www.facebook.com/ptdijohor/posts/pfbid024c9kyhUDxovEMnR89iD1g1Z4UdEXfD9CyMgKLs9aN5L3aPR4qR9UxWuNoNSvUiSQl',
        'mobilelibrary1': 'https://library.uitm.edu.my/news/1990-perpustakaan-bergerak-ptdi2u-tarik-perhatian-warga-kampus',
        'sejarahlisan': 'https://www.youtube.com/watch?v=KKmj1o9piuY',
        'kehadiransejarah': 'https://library.uitm.edu.my/component/jem/event/530:program-awalan-projek-sejarah-lisan-uitm-cawangan-johor',
        'pemuliharaanarkib': 'https://library.uitm.edu.my/news/2002-pemuliharaan-bahan-ilmu-antara-teori-dan-praktikal',
        'libraryjourney': 'https://library.uitm.edu.my/news/2003-program-journey-to-library-tingkat-kefahaman-kemudahan-perpustakaan-digital',
        'liveyt': 'https://youtube.com/live/5qAp2bbvbOU?feature=share',
        'sejarah': 'https://library.uitm.edu.my/news/2013-uitm-johor-mulakan-langkah-awal-projek-sejarah-lisan-bersama-pesara-kampus',
        'libkeyless': 'https://library.uitm.edu.my/component/jem/event/540:lib-keyless-pengintegrasian-teknologi-iot',
        'kehadiran1staf': 'https://library.uitm.edu.my/component/jem/event/544:program-budaya-ilmu-1-staf-1-buku',
        'jalinanmesra': 'https://library.uitm.edu.my/news/2028-jalinan-ilmu-kukuhkan-hubungan-ptdi-dan-smk-canossian-convent-segamat',
        'stemknowledge': 'https://library.uitm.edu.my/news/2029-fun-with-science-ptdi-jayakan-program-a-day-with-stem-knowledge',
        'q12025': 'https://library.uitm.edu.my/news/2030-ptdi-terlibat-dalam-sesi-pembentangan-prestasi-strategik-perpustakaan-uitm-q1-2025',
        'sihat360': 'https://library.uitm.edu.my/news/2031-program-sejahtera-360-sihat-bersama-warga-ptdi-siri-4-2025-jayakan-gaya-hidup-sihat-di-tempat-kerja',
        'libkey': 'https://library.uitm.edu.my/news/2032-lib-keyless-langkah-ke-arah-pengurusan-akses-pintar-di-ptdi',
        '1staf1buku': 'https://library.uitm.edu.my/news/2033-program-1-staf-1-buku-book-review-galak-budaya-membaca-dan-perkongsian-ilmu-di-ptdi',
        'chatgptxcatuitm': 'https://docs.google.com/presentation/d/15GUXJMLxQUtGYE5q5wu4OjTBGiaGeZ2BhT9FEgM-ork/edit?usp=sharing',
        'chatgptx2': 'https://drive.google.com/drive/folders/1ZNMwE88M7gev285-IMzVITfxz_4XoXvQ?usp=sharing',
        'sahabat': 'https://forms.gle/zS6CRjKPPGdiePz88',
        'tiktokmastery': 'https://library.uitm.edu.my/news/anugerah-hab-e-usahawan-tiktok-mastery-perpustakaan-kini-pemangkin-dunia-niaga-digital',
        'johorbersih': 'https://library.uitm.edu.my/news/program-johor-bersih-2-0-ptdi-teguh-sokong-kebersihan-kampus-dan-kelestarian-alam',
        'petronas': 'https://library.uitm.edu.my/news/minda-keusahawanan-alumni-uitm-cetus-inspirasi-mahasiswa-ke-dunia-korporat',
        'arkib': 'https://library.uitm.edu.my/news/melestarikan-warisan-bengkel-teknik-pengawetan-bahan-arkib-tarik-minat-pelajar-uitm',
        'spell': 'https://library.uitm.edu.my/news/s-p-e-l-l-competition-2025-serlahkan-minda-cekap-perkukuh-penguasaan-bahasa',
        'boulevard': 'https://library.uitm.edu.my/news/ptdi-serlah-inovasi-di-pertandingan-poster-consal-boulevard-2025',
        'smkconvent': 'https://library.uitm.edu.my/news/dari-kelas-ke-kehidupan-ptdi-bimbing-pelajar-smk-canossian-convent-tentukan-hala-tuju-lepas-spm',
        'akpk': 'https://library.uitm.edu.my/news/dompet-sihat-hidup-selamat-akpk-didik-warga-kampus-urus-kewangan-bijak',
        'kpdnk': 'https://library.uitm.edu.my/news/advokasi-kepenggunaan-explorace-sinergi-hebat-kampus-dan-komuniti',
        'program360': 'https://library.uitm.edu.my/news/program-sejahtera-360-perkukuh-gaya-hidup-sihat-warga-ptdi',
        'akar': 'https://library.uitm.edu.my/news/akar-membumi-inovasi-menjulang-ptdi-perkasa-budaya-inovatif-bersama-jken',
        'jejakmaklumat1': 'https://library.uitm.edu.my/news/menjejak-ilmu-menyulam-minda-pembukaan-meriah-jejak-maklumat-daerah-segamat-hari-pertama',
        'jejakmaklumat2': 'https://library.uitm.edu.my/news/menjejak-ilmu-menyulam-minda-pembukaan-meriah-jejak-maklumat-daerah-segamat-hari-kedua',
        'telaahbuku': 'https://library.uitm.edu.my/news/program-telaah-ilmu-1-staf-1-buku-book-review-perkukuh-budaya-membaca-di-ptdi',
        'senyum': 'https://library.uitm.edu.my/news/senyum-perkasa-etika-layanan-pelanggan-ptdi',
        'customerchoice': 'https://library.uitm.edu.my/news/puan-norme-terima-sijil-penghargaan-customer-choice-award-tahun-2025',
        'yasiin': 'https://library.uitm.edu.my/news/satu-hati-satu-doa-ptdi-anjur-bacaan-yaasin-doa-bersama',
        'pemantauan': 'https://library.uitm.edu.my/news/pantau-demi-prihatin-pemantauan-fasiliti-ptdi-2-tingkatkan-kualiti-perkhidmatan',
        'sinergippd': 'https://library.uitm.edu.my/news/menjalin-jaringan-strategik-ptdi-perkukuh-kolaborasi-bersama-ppd-muar-ppd-tangkak-ppd-kluang',
        'apc2024': 'https://library.uitm.edu.my/news/syabas-dan-tahniah-penerima-anugerah-perkhidmatan-cemerlang-2024',
        'ytptdi': 'https://l.facebook.com/l.php?u=https%3A%2F%2Fshorturl.at%2FetTNy%3Ffbclid%3DIwZXh0bgNhZW0CMTAAYnJpZBExUXNsbEdVNXJFbFFkTUUxYwEeNomLT1czfEIb1xLaMqRsVL2xRA6QgPNgjkKPbF2BYOBxunZyKUV-3JehLj8_aem_RRDn3rV8I0uItM7WC5vvDQ&h=AT0ykAHdCiKxeL9mlYFEma7UW82RJZmzYLoJkH413iuilE5T0NA0sbESjIzu8KRL0aK9ooE9yLOeSCvCkLRIbNWDNyznVgqngMpQ6DDMtrU3CIv6oeCy6OELfdFpx1kR_ViUjWO2qySvukwtXX_m8chRpYXj-LF1&__tn__=-UK-R&c[0]=AT0Vh2rIkm5ws4NafJbruMNwNXgctDkVBwaUYpR1iS71B6GMFdyHqKJ6H6rQNrEkvT2ZeDItvNGfalKCHT-Qg1DDkZwo-6SKu4MRz5fODQ__B7W6HgwjjUG5r8ONXFWqJ3ZyJC7offeMaULLw7rGu-eBfwDnGaPmFb6K8rbRspmX03em3OS7xPShpZljABPc5zgeI8nKOCQTeX9abxgieyvN8A',
        'ptdipodcast': 'https://youtu.be/r446KRkqYEg?si=mbtm7eW4032a74-a',
        'sukab': 'https://library.uitm.edu.my/news/kejayaan-staf-ptdi-di-kejohanan-sukab-uitm-cawangan-johor',
        'selamatdatang': 'https://library.uitm.edu.my/news/sembang-santai-bersama-ketua-pustakawan-uitm-perkasa-aspirasi-ptdi-ke-arah-transformasi-digital',
        'tahniah': 'https://library.uitm.edu.my/news/penghargaan-khas-kepada-warga-ptdi-sempena-lawatan-ketua-pustakawan-uitm',
        'azkacorner': 'https://library.uitm.edu.my/news/majlis-penyerahan-mock-cheque-dan-perasmian-etiqa-azka-corner-oleh-etiqa-family-takaful-berhad',
        'kkssmka': 'https://library.uitm.edu.my/news/program-khidmat-komuniti-sekolah-bersama-sekolah-menengah-al-khairiah-segamat',
        'kkssmkaba': 'https://library.uitm.edu.my/news/pengukuhan-ilmu-di-sekolah-program-khidmat-komuniti-ptdi-tekan-teknik-bacaan-pantas-dan-pencarian-maklumat',
        'welcomepnc': 'https://library.uitm.edu.my/news/kunjungan-penolong-naib-canselor-strategi-memeriahkan-perpustakaan-tun-dr-ismail',
        'selamatdatangli': 'https://library.uitm.edu.my/news/selamat-datang-pelajar-latihan-industri-ke-perpustakaan-tun-dr-ismail',
        'batupahat': 'https://library.uitm.edu.my/news/ptdi-dan-ppd-batu-pahat-jalin-kerjasama-strategik-perkasa-literasi-maklumat-sekolah',
        'podcast2': 'https://library.uitm.edu.my/news/ptdi-on-air-episod-2-inovatif-inspiratif-cerita-kik-pembantu-pustakawan-kini-di-youtube',
        'datoonn': 'https://library.uitm.edu.my/news/menelusuri-sejarah-penandaarasan-lawatan-ptdi-ke-galeri-dato-onn',
        'bendahari': 'https://library.uitm.edu.my/news/ptdi-terus-komited-perkukuh-pengurusan-rekod-secara-sistematik',
        'jalurgemilang': 'https://library.uitm.edu.my/news/kibaran-jalur-gemilang-tanda-cinta-ptdi-kepada-malaysia',
        'sejahtera360': 'https://library.uitm.edu.my/news/program-sejahtera-360-sihat-bersama-ptdi',
        'mindarektor': 'https://library.uitm.edu.my/publication/minda-rektor-johor/profesor-madya-dr-saunah-binti-zainon',
        'ep1alumni': 'https://www.youtube.com/watch?v=5ANQr017Rbs',
        'teksemcee': 'https://docs.google.com/document/d/1KLJeNeaNQN8US4QITsL1WoWFhirMpDM2/edit?usp=sharing&ouid=113157731907556890038&rtpof=true&sd=true',
        'jakoafb': 'https://www.facebook.com/events/1077077431266935/?acontext=%7B%22event_action_history%22%3A[%7B%22mechanism%22%3A%22your_upcoming_events_unit%22%2C%22surface%22%3A%22bookmark%22%7D]%2C%22ref_notif_type%22%3Anull%7D',
        'jakoayt': 'https://www.youtube.com/watch?v=vDpsw54XgLA',
        'closingfb': 'https://www.facebook.com/events/1592866918355555',
        'closingyt': 'https://www.youtube.com/watch?v=NGB3rySPmP4',
        'ayamrecord': 'https://drive.google.com/drive/folders/19irw905Bw1l2bbJSWaj0fvTX9gGmZDIg?usp=sharing',
        'gpt26825': 'https://docs.google.com/presentation/d/1_sTbnNhN67XGeVxZosVPpl5bn7CCUb9vrXHVruBGDow/edit?usp=sharing',
        'tentatif': 'https://docs.google.com/document/d/1pmAzMMcKJ66ETnlMR6TGpBY5lz8dYn1cqIHtI_90GJw/edit?usp=sharing',
        'mindarektor33': 'https://library.uitm.edu.my/publication/minda-rektor-johor/profesor-madya-dr-saunah-binti-zainon#galleryf056fcfba7-19',
        'charactertest': 'https://docs.google.com/forms/d/e/1FAIpQLScICFMtR9ReZGMNBf1XSmAfojnfNuIidgxRx1_Q2NEq4aZQJA/viewform?usp=dialog',
        'telaahbukuokt': 'https://library.uitm.edu.my/news/program-telaah-ilmu-1-staf-1-buku-book-review-galak-budaya-membaca-dalam-kalangan-warga-uitm-johor',
        'perkongsianstaf': 'https://library.uitm.edu.my/news/perkongsian-ilmu-penyuluh-profesionalisme-warga-ptdi-raikan-semangat-pembelajaran-berterusan',
        'lseg': 'https://library.uitm.edu.my/news/sesi-konsultasi-lseg-workspace-memperkasa-akses-ilmu-dan-penyelidikan',
        'esport': 'https://library.uitm.edu.my/news/acs-edu-tour-e-sport-roadshow-meriahkan-ptdi-uitm-johor',
        'pengukuhan': 'https://library.uitm.edu.my/news/program-pengukuhan-proses-kerja-dan-pindaan-kualiti-terus-perkukuh-tadbir-perkhidmataan-ptdi',
        'kursusptm': 'https://library.uitm.edu.my/news/warga-ptdi-sertai-program-transformasi-minda-60-2025-ke-arah-perkhidmatan-cemerlang',
        'kursusprokep': 'https://library.uitm.edu.my/news/ptdi-perkukuh-pembentukan-pemimpin-berintegriti-melalui-prokep-pelaksana-puitm-2025',
        'kik': 'https://library.uitm.edu.my/news/kik-akar-uitm-johor-cermerlang-di-anugerah-konvensyen-zon-selatan-2025',
        'audit': 'https://library.uitm.edu.my/news/pelaksanaan-audit-pra-pengawasan-bil-2-2025-memantapkan-kepimpinan-dan-prosedur-kerja-ptdi',
        'huawei': 'https://library.uitm.edu.my/news/penglibatan-warga-ptdi-dalam-program-intelligent-world-2035',
        'johorbersih20': 'https://library.uitm.edu.my/news/ptdi-sertai-program-johor-bersih-2-0-demi-kelestarian-kampus',
        'rawatandiri': 'https://library.uitm.edu.my/news/disebalik-tabir-program-resensi-buku-telaah-buku-islam-dan-rawatan-diri',
        'sepinang': 'https://library.uitm.edu.my/news/program-budaya-ilmu-komuniti-sekolah-pengenalan-bacaan-pantas-literasi-maklumat',
        'ai': 'https://library.uitm.edu.my/news/from-data-to-defence-memperkasa-keselamatan-digital-melalui-ai',
        'kehadirantazkirah': 'https://mykm.uitm.edu.my/attendance/ptar.php?id=4200&code=6a3910fb60527c3',
        'kehadiranjakarta': 'https://mykm.uitm.edu.my/attendance/ptar.php?id=4203&code=93d0f352e8188e',
        'mindarektor34': 'https://library.uitm.edu.my/publication/minda-rektor-johor/profesor-madya-dr-saunah-binti-zainon',
        'mindarektor35': 'https://library.uitm.edu.my/publication/minda-rektor-johor/profesor-madya-dr-saunah-binti-zainon',
        'mindarektor36': 'https://ptdi.netlify.app/mindarektor34',
        'repositoriuitm': 'https://library.uitm.edu.my/uitmmemory/ptj/persatuan/brass-band-institut-teknologi-mara?highlight=WyJicmFzcyJd',
        'mindarektor37': 'https://library.uitm.edu.my/publication/minda-rektor-johor/profesor-madya-dr-saunah-binti-zainon',
        'videomds2026': 'https://drive.google.com/file/d/1m8sfBiS_Z4tQmh4Kv4Br4_05a3NiCdu6/view?usp=sharing',
        'dendajohor': 'https://lookerstudio.google.com/reporting/b81c772d-5ad1-4033-a566-758e9d2f0000',
        'mindarektor38': 'https://library.uitm.edu.my/publication/minda-rektor-johor/profesor-madya-dr-saunah-binti-zainon',
        'logprime': 'https://docs.google.com/spreadsheets/d/1Cw6XIxsBTXqiCliQaW2z_qGQ5Wry0qQ4zV4mLO7XLzY/edit?usp=sharing',
        'logturnitin': 'https://docs.google.com/spreadsheets/d/1K1FW36aV4eOAcGQ0dCXONJwVqSnk6JsiouSm8y7L0lI/edit?usp=sharing',
        'ptdispace': 'https://datastudio.google.com/reporting/f04b945c-a0f3-42c8-a637-c3ee3611f6b4',
        'mindarektor39': 'https://library.uitm.edu.my/publication/minda-rektor-johor/profesor-madya-dr-saunah-binti-zainon',
        'mindarektor40': 'https://library.uitm.edu.my/publication/minda-rektor-johor/profesor-madya-dr-saunah-binti-zainon',
        'rondaanptdi': 'https://docs.google.com/spreadsheets/d/1s7F3J2E6kdmH6F1mrUR3f_cChObmnGyxGSf2_RGffn8/edit?usp=sharing',
        'ubataqil': 'https://forms.gle/nL3YSkec3ezUoKs39',
        'pmmds92026': 'https://mykm.uitm.edu.my/attendance/ptar.php?id=7031&code=971f52f5c3705bf',
        'tazkirahsantai': 'https://www.facebook.com/share/p/19kM82hMCf/',
        'webtazkirahsantai': 'https://library.uitm.edu.my/news/translating-the-essence-of-independence-through-knowledge-discourse-ptdi',
        'silveraward': 'https://www.facebook.com/share/p/1DuhquhGVv/',
        'websilveraward': 'https://library.uitm.edu.my/news/from-segamat-pasir-gudang-to-the-national-stage-ptdi-wins-silver-award-at-the-2026-library-innovation-competition',
        'telaah': 'https://www.facebook.com/share/p/18Vn3An4RM/',
        'webtelaah': 'https://library.uitm.edu.my/news/unveiling-segamats-heritage-and-ancient-myths-ptdi-hosts-special-discourse',
        'patriotik': 'https://www.facebook.com/share/p/1EHqRCmEbo/',
        'webpatriotik': 'https://library.uitm.edu.my/news/echoes-of-patriotism-ptdi-segamat-hosts-2026-patriotic-song-competition-to-strengthen-campus-unity',
        'mds': 'https://www.facebook.com/ptdijohor/posts/pfbid02c9vg7UMxbk5pYURBJEB9vTQwBpys9VdKWE4CkjFzstAoC3j93a9kxchhYgQiebCPl',
        'webmds': 'https://library.uitm.edu.my/news/pinnacle-of-excellence-ptdi-uitm-johor-attains-highest-score-in-march-2026-student-orientation-sessions',
        'mbb': 'https://www.facebook.com/share/p/1CCENVN9Qx/',
        'webmbb': 'https://library.uitm.edu.my/news/cultivating-knowledge-maybank-delegation-pays-strategic-courtesy-visit-to-ptdi-uitm-johor',
        'convent': 'https://www.facebook.com/share/p/1LdizYK8CQ/',
        'webconvent': 'https://library.uitm.edu.my/news/nurturing-future-leaders-ptdi-hosts-student-leadership-course-at-smk-canossian-convent',
        'rektor': 'https://www.facebook.com/share/p/1C1JQhASrF/',
        'webrektor': 'https://library.uitm.edu.my/news/empowering-campus-welfare-uitm-johor-rector-conducts-monitoring-visit-to-ptdi-2',
        'eksa': 'https://www.facebook.com/share/p/1921MamECn/',
        'webeksa': 'https://library.uitm.edu.my/news/charting-excellence-eksa-knowledge-sharing-session-between-ptdi-and-segamat-municipal-council',
        'kikmds': 'https://www.facebook.com/share/p/19d9Zuu3S5/',
        'webkikmds': 'https://library.uitm.edu.my/news/driving-innovation-ptdi-hosts-benchmarking-visit-by-segamat-municipal-councils-kik-pustaka-group',
        'galeri': 'https://www.facebook.com/share/p/1Fw5xfb8yE/',
        'webgaleri': 'https://library.uitm.edu.my/news/a-new-look-for-level-1-ptdi-prepares-dedicated-gallery-spaces-to-elevate-visitor-experience',
        'merdeka': 'https://www.facebook.com/share/p/19pVueeYGc/',
        'webmerdeka': 'https://library.uitm.edu.my/news/ptdi-1-staff-unite-for-independence-month-preparations',
        'prom': 'https://docs.google.com/document/d/1MlMSHwG8RlWR3Z4uJoITCwnZ1CB3yPZ0jzJC9enUOp4/edit?usp=sharing',
        'muar': 'https://drive.google.com/drive/u/1/folders/1sv5ntNIQpT9PKY5TtaG6VaEeo9srxmiV',
        'link': 'https://script.google.com/a/macros/uitm.edu.my/s/AKfycbwasRF1snTu4xnxBpeUFiUcN5_RyqFgTDTsDT0fYy38grpwxcMqdDN6RqnVCuOx9kumJw/exec',
        'laporankkm26': 'https://www.facebook.com/share/p/1EdRoqgMDW/',
        'kkmsekolaharab': 'https://www.facebook.com/share/p/1JhxLoUYwi/',
        'eksmuar': 'https://www.facebook.com/share/p/1C6pHhNWb6/',
        'webeksmuar': 'https://library.uitm.edu.my/news/digital-echoes-pss-empowerment-ptdi-knowledge-exploration-program-with-the-community',
        'hack': 'https://script.google.com/macros/s/AKfycbzAT1HnugXC9uqM0DUgemY20ryQpMNFZQjhNuDsa9qQDT6uxTPOxpw8Z0SLmygn3zuI/exec',
        'apt': 'https://www.facebook.com/share/p/1CEwK94doZ/',
        'webapt': 'https://library.uitm.edu.my/news/ptdi-makes-history-clinches-prestigious-best-library-award-2026',
        'meksa': 'https://www.facebook.com/share/p/19opTHXrQy/',
        'webmeksa': 'https://library.uitm.edu.my/news/empowering-a-conducive-work-culture-tun-dr-ismail-library-holds-eksa-discussion-session',
        'jport': 'https://www.facebook.com/share/p/1FJBJ8V8Uq/',
        'webjport': 'https://library.uitm.edu.my/news/corporate-academic-synergy-courtesy-visit-by-johor-port-berhad-highlights-tun-dr-ismail-library',
        'permata': 'https://docs.google.com/forms/d/e/1FAIpQLSfRQvwdQFL0aQe17aYss1ugNNuY2GSsRFjqGjbt375rI5NhqA/viewform',
        'ir': 'https://ir.uitm.edu.my/',
        'tiktokptdi': 'https://www.tiktok.com/@ptdijohor?lang=en',
        'emaklum': 'https://docs.google.com/forms/d/e/1FAIpQLSdFfQ3eMomGumXEYDl15GJmL95EmriGI8PJH54KUqYCPOnw7g/viewform',
        'emaklumptdi': 'https://docs.google.com/forms/d/e/1FAIpQLSdFfQ3eMomGumXEYDl15GJmL95EmriGI8PJH54KUqYCPOnw7g/viewform',
        'openday': 'https://www.facebook.com/share/p/17gjAJtV8Z/',
        'webopenday': 'https://library.uitm.edu.my/news/semarak-mesra-uitm-johor-branch-segamat-campus-hosts-customer-appreciation-day-2026-at-ptdi-1',
        'kpdn': 'https://www.facebook.com/share/p/1Bpp9ZD1VR/',
        'webkpdn': 'https://library.uitm.edu.my/news/caring-student-initiative-launch-of-ihsan-food-bank-ifb-consumer-advocacy-at-ptdi',
        'auditupp2026': 'https://docs.google.com/presentation/d/1HxUiivkhHMCAtyQH8vHZZVHyIjpR7r2K/edit?usp=sharing&ouid=102746423464810943993&rtpof=true&sd=true',
        'mlv22026': 'https://mykm.uitm.edu.my/attendance/ptar.php?id=7075&code=bb1047d0ff7',
        'pcptdi': 'https://docs.google.com/forms/d/e/1FAIpQLScr4_Wa_6aGeTYmEgy4E_JNq9u5Tiuef02qeGbFIntPhzxjRA/viewform?usp=dialog',
        'esijilkkm': 'https://docs.google.com/forms/d/e/1FAIpQLSfx63csz68zuixpLoOnISppMQ8SPeNJRNEyWi-4j1xPnj1Twg/viewform?usp=publish-editor',
        'lsegworkspace': 'http://meet.google.com/dbx-urgy-gki',
        'live': 'https://script.google.com/a/macros/uitm.edu.my/s/AKfycbzvjyLSBRFDTSvnFL_OY-06AGh3XFjoZ7-5DJTXJrlTPaO-G731aDjZfJM5nNiH9m_ISw/exec',
        'jementah': 'https://segamat.com.my/sejarah-jementah/?fbclid=IwY2xjawV0cJVleHRuA2FlbQIxMABwZG9mAWJyaWQRMXQxT012NUlXSERhR01WcktzcnRjBmFwcF9pZBAyMjIwMzkxNzg4MjAwODkyAAEfBE-N8S5moCghxO5tqfdjvjuREBNMN_Ey1-I1r84Z2-QavQykB1IhKp_MeSM_aem_M8pRm71UI5D7fvZzvhYlLg',
        'jadual': 'https://script.google.com/a/macros/uitm.edu.my/s/AKfycbxkLLf-o-CzVw5LtakHr4D1zKG2BMx3efLKhalbQ2OhwPYbpQlQ2pMKf0_-R1s_T15E/exec',
        'mindarektor41': 'https://library.uitm.edu.my/publication/minda-rektor-johor/profesor-madya-dr-saunah-binti-zainon',
        'pautanptdi': 'https://drive.google.com/file/d/1mzAgzde6qym8whug64xZWL8Ltrk3v_O3/view?usp=sharing',
        'denda': 'https://script.google.com/macros/s/AKfycbwvJl3YvbY9QK_HZZFVk5kZuaqBA3FdOxJEkybC9UdYUYCslWPdiGOAoLkewSPgIk2m/exec',
    };

    const pathParts = event.path.split('/');
    const shortLinkId = pathParts[pathParts.length - 1]; 
    const longUrl = urlMap[shortLinkId];

    if (longUrl) {
        if (shortLinkId === 'denda') {
            const iframePage = `
            <!DOCTYPE html>
            <html lang="ms">
            <head>
                <meta charset="utf-8">
                <meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=1.0">
                <title>Dashboard Pemantauan Overdue Loans — PTDI Johor</title>
                <script async src="https://www.googletagmanager.com/gtag/js?id=G-F2S40LE8QT"></script>
                <script>
                    window.dataLayer = window.dataLayer || [];
                    function gtag(){dataLayer.push(arguments);}
                    gtag('js', new Date());
                    gtag('config', 'G-F2S40LE8QT');
                    gtag('event', 'page_view', {
                        'page_path': '/${shortLinkId}',
                        'page_title': 'Dashboard Denda PTDI',
                        'link_destination': '${longUrl}'
                    });
                </script>
                <style>
                    html, body { margin: 0; padding: 0; width: 100%; height: 100%; overflow: hidden; background: #f1f5f9; }
                    iframe { position: fixed; top: 0; left: 0; width: 100%; height: 100%; border: none; }
                </style>
            </head>
            <body>
                <iframe src="${longUrl}" allow="clipboard-write" allowfullscreen></iframe>
            </body>
            </html>
            `;

            return { statusCode: 200, headers: { 'Content-Type': 'text/html' }, body: iframePage };
        }

        const trackingScript = `
        <!DOCTYPE html>
        <html>
        <head>
            <title>Redirecting...</title>
            <script async src="https://www.googletagmanager.com/gtag/js?id=G-F2S40LE8QT"></script>
            <script>
                window.dataLayer = window.dataLayer || [];
                function gtag(){dataLayer.push(arguments);}
                gtag('js', new Date());
                gtag('config', 'G-F2S40LE8QT');
                gtag('event', 'page_view', {
                    'page_path': '/${shortLinkId}',
                    'page_title': 'Short Link Redirect',
                    'link_destination': '${longUrl}'
                });
                
                setTimeout(() => {
                    window.location.href = '${longUrl}';
                }, 100);
            </script>
        </head>
        <body>
            <p>Redirecting to destination...</p>
        </body>
        </html>
        `;

        return { statusCode: 200, headers: { 'Content-Type': 'text/html' }, body: trackingScript };
    } else {
        return { statusCode: 404, body: 'URL not found.' };
    }
};
